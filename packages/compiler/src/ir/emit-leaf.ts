import type { CodegenContext } from '../codegen-shared.js'
import {
  applyAttrEffect,
  applyAttribute,
  applyClass,
  applyModel,
  applyStyleVar,
  applyText,
} from './emit-apply.js'
import { desugarMeshAddresses, meshPortExpr } from './source.js'
import type { BindingSource, LeafBindingOp, MixedTextPart } from './types.js'

function cellExpr(source: BindingSource): string | null {
  if (source.kind === 'signal' || source.kind === 'prop') return source.name
  if (source.kind === 'mesh') return meshPortExpr(source)
  return null
}

function noteMeshRuntime(ctx: CodegenContext, source: BindingSource): void {
  if (source.kind === 'mesh' && source.address) {
    if (source.bag === 'route') ctx.useRuntime('getRouteParam')
    else if (source.bag === 'search') ctx.useRuntime('getRouteSearch')
    else ctx.useRuntime('getBag')
  }
  if (source.kind === 'expr') {
    if (source.code.includes('getBag(')) ctx.useRuntime('getBag')
    if (source.code.includes('getRouteParam(')) ctx.useRuntime('getRouteParam')
    if (source.code.includes('getRouteSearch(')) ctx.useRuntime('getRouteSearch')
  }
}

/**
 * One-shot DOM write only for plain data reads (e.g. `row.name`).
 * `rewriteExprForEffect` leaves call forms unchanged (`count() * 2`), so equality alone is unsafe.
 */
function isOneShotDomExpr(raw: string, rewritten: string): boolean {
  if (rewritten !== raw) return false
  if (/\w\s*\(/.test(raw)) return false
  return true
}

/** Emit a leaf binding op onto an element or text node. */
export function emitLeafOp(
  ctx: CodegenContext,
  target: string,
  op: LeafBindingOp,
): void {
  switch (op.op) {
    case 'staticAttr':
      if (op.name === 'class') {
        ctx.line(`${target}.className = ${JSON.stringify(op.value)}`)
      } else {
        ctx.line(
          `${target}.setAttribute(${JSON.stringify(op.name)}, ${JSON.stringify(op.value)})`,
        )
      }
      return

    case 'setClassName': {
      const rewritten = ctx.rewriteExprForEffect(op.code)
      ctx.pushCleanup(
        `effect(() => { const _v = (${rewritten}); ${target}.className = String(typeof _v === 'function' ? _v() : _v) }).dispose`,
      )
      return
    }

    case 'event': {
      const { code, usesGetBag, usesGetRouteParam, usesGetRouteSearch } = desugarMeshAddresses(op.handler)
      if (usesGetBag) ctx.useRuntime('getBag')
      if (usesGetRouteParam) ctx.useRuntime('getRouteParam')
      if (usesGetRouteSearch) ctx.useRuntime('getRouteSearch')
      const handler = ctx.nextId('handler')
      ctx.line(`const ${handler} = ${code}`)
      ctx.line(`${ctx.cleanupVar}.push((() => {`)
      ctx.indent()
      ctx.line(`${target}.addEventListener(${JSON.stringify(op.name)}, ${handler})`)
      ctx.line(
        `return () => ${target}.removeEventListener(${JSON.stringify(op.name)}, ${handler})`,
      )
      ctx.dedent()
      ctx.line('})())')
      return
    }

    case 'text':
      emitTextOp(ctx, target, op)
      return

    case 'attr':
      emitAttrOp(ctx, target, op)
      return

    case 'classToggle':
      emitClassOp(ctx, target, op)
      return

    case 'styleVar':
      emitStyleOp(ctx, target, op)
      return

    case 'model':
      emitModelOp(ctx, target, op)
      return
  }
}

function emitTextOp(
  ctx: CodegenContext,
  textNode: string,
  op: Extract<LeafBindingOp, { op: 'text' }>,
): void {
  if (op.mixed) {
    for (const p of op.parts) {
      if (p.type !== 'static') noteMeshRuntime(ctx, p.source)
    }
    const template = op.parts.map((p) => mixedPartToTemplate(ctx, p)).join('')
    ctx.pushCleanup(`effect(() => { ${textNode}.data = \`${template}\` }).dispose`)
    return
  }

  const { source, mode } = op
  noteMeshRuntime(ctx, source)
  if ((mode === 'cpw' || mode === 'bindText') && (source.kind === 'signal' || source.kind === 'mesh')) {
    applyText(ctx, textNode, cellExpr(source)!, mode === 'cpw' ? 'cpw' : 'bind')
    return
  }
  if (mode === 'bindPropText' && (source.kind === 'signal' || source.kind === 'prop')) {
    ctx.pushCleanup(`bindPropText(${textNode}, ${source.name})`)
    if (source.kind === 'signal') {
      ctx.pushDevtoolsBind(source.name, textNode, 'text', undefined, source.name)
    }
    return
  }
  const raw =
    source.kind === 'expr'
      ? source.code
      : source.kind === 'static'
        ? JSON.stringify(source.value)
        : cellExpr(source) ?? 'undefined'
  const rewritten = ctx.rewriteExprForEffect(raw)
  // Plain field reads → one-shot (avoids OwnerNode + DevTools emit per static #for field).
  if (isOneShotDomExpr(raw, rewritten)) {
    ctx.line(
      `${textNode}.data = String((() => { const _v = (${raw}); return typeof _v === 'function' ? _v() : _v })())`,
    )
    return
  }
  ctx.pushCleanup(
    `effect(() => { const _v = (${rewritten}); ${textNode}.data = String(typeof _v === 'function' ? _v() : _v) }).dispose`,
  )
}

function mixedPartToTemplate(ctx: CodegenContext, p: MixedTextPart): string {
  if (p.type === 'static') return p.value
  const { source } = p
  if (source.kind === 'prop') {
    return `\${typeof ${source.name} === 'function' ? ${source.name}() : ${source.name} ?? ''}`
  }
  if (source.kind === 'mesh') {
    return `\${${meshPortExpr(source)}()}`
  }
  if (source.kind === 'signal') {
    if (source.local) return `\${${source.name}()}`
    return `\${typeof ${source.name} === 'function' ? ${source.name}() : ${source.name} ?? ''}`
  }
  return `\${(() => { const _v = (${ctx.rewriteExprForEffect(p.raw)}); return typeof _v === 'function' ? _v() : _v })()}`
}

function emitAttrOp(
  ctx: CodegenContext,
  el: string,
  op: Extract<LeafBindingOp, { op: 'attr' }>,
): void {
  const { source, mode, name } = op
  noteMeshRuntime(ctx, source)

  if (mode === 'once' && source.kind === 'prop') {
    ctx.line(`${el}.setAttribute(${JSON.stringify(name)}, String(${source.name}))`)
    return
  }

  if (
    (mode === 'bindAttribute' || mode === 'cpw') &&
    (source.kind === 'signal' || source.kind === 'prop' || source.kind === 'mesh')
  ) {
    applyAttribute(ctx, el, name, cellExpr(source)!, mode === 'cpw' ? 'cpw' : 'bind')
    return
  }

  if (source.kind === 'expr' && source.arrow) {
    applyAttrEffect(ctx, el, name, source.code, true)
    return
  }

  const raw =
    source.kind === 'expr'
      ? source.code
      : source.kind === 'static'
        ? JSON.stringify(source.value)
        : cellExpr(source) ?? 'undefined'
  const rewritten = ctx.rewriteExprForEffect(raw)
  applyAttrEffect(ctx, el, name, rewritten, false, isOneShotDomExpr(raw, rewritten))
}

function emitClassOp(
  ctx: CodegenContext,
  el: string,
  op: Extract<LeafBindingOp, { op: 'classToggle' }>,
): void {
  const { source, mode, className } = op
  noteMeshRuntime(ctx, source)
  if (
    (mode === 'cpw' || mode === 'bindClass') &&
    (source.kind === 'signal' || source.kind === 'mesh')
  ) {
    applyClass(ctx, el, className, cellExpr(source)!, mode === 'cpw' ? 'cpw' : 'bind')
    return
  }
  if (source.kind === 'expr' && source.arrow) {
    ctx.pushCleanup(
      `effect(() => { ${el}.classList.toggle(${JSON.stringify(className)}, !!(${source.code})()) }).dispose`,
    )
    return
  }
  const raw =
    source.kind === 'expr'
      ? source.code
      : source.kind === 'static'
        ? JSON.stringify(source.value)
        : cellExpr(source) ?? 'undefined'
  const rewritten = ctx.rewriteExprForEffect(raw)
  if (isOneShotDomExpr(raw, rewritten)) {
    ctx.line(`${el}.classList.toggle(${JSON.stringify(className)}, !!(${raw}))`)
    return
  }
  ctx.pushCleanup(
    `effect(() => { ${el}.classList.toggle(${JSON.stringify(className)}, !!(${rewritten})) }).dispose`,
  )
}

function emitStyleOp(
  ctx: CodegenContext,
  el: string,
  op: Extract<LeafBindingOp, { op: 'styleVar' }>,
): void {
  const { source, mode, cssVar } = op
  noteMeshRuntime(ctx, source)
  if (
    (mode === 'cpw' || mode === 'bindStyleVar') &&
    (source.kind === 'signal' || source.kind === 'mesh')
  ) {
    applyStyleVar(ctx, el, cssVar, cellExpr(source)!, mode === 'cpw' ? 'cpw' : 'bind')
    return
  }
  if (source.kind === 'expr' && source.arrow) {
    ctx.pushCleanup(
      `effect(() => { ${el}.style.setProperty(${JSON.stringify(cssVar)}, String((${source.code})())) }).dispose`,
    )
    return
  }
  const raw =
    source.kind === 'expr'
      ? source.code
      : source.kind === 'static'
        ? JSON.stringify(source.value)
        : cellExpr(source) ?? 'undefined'
  const rewritten = ctx.rewriteExprForEffect(raw)
  if (isOneShotDomExpr(raw, rewritten)) {
    ctx.line(`${el}.style.setProperty(${JSON.stringify(cssVar)}, String(${raw}))`)
    return
  }
  ctx.pushCleanup(
    `effect(() => { ${el}.style.setProperty(${JSON.stringify(cssVar)}, String(${rewritten})) }).dispose`,
  )
}

function emitModelOp(
  ctx: CodegenContext,
  el: string,
  op: Extract<LeafBindingOp, { op: 'model' }>,
): void {
  const { source, mode, prop } = op
  noteMeshRuntime(ctx, source)
  if (
    mode === 'bindModel' &&
    (source.kind === 'signal' || source.kind === 'prop' || source.kind === 'mesh')
  ) {
    applyModel(ctx, el, prop, cellExpr(source)!)
    return
  }
  const raw =
    source.kind === 'expr'
      ? source.code
      : source.kind === 'static'
        ? JSON.stringify(source.value)
        : cellExpr(source) ?? 'undefined'
  const rewritten = ctx.rewriteExprForEffect(raw)
  if (isOneShotDomExpr(raw, rewritten)) {
    ctx.line(`${el}[${JSON.stringify(prop)}] = (${raw})`)
    return
  }
  ctx.pushCleanup(
    `effect(() => { ${el}[${JSON.stringify(prop)}] = (${rewritten}) }).dispose`,
  )
}
