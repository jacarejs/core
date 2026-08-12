import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createServer } from 'vite'
import { createJacareViteConfig } from '@jacare/vite-plugin'

export type BakeRoute = {
  path: string
  entry: string
  props?: Record<string, unknown>
}

export type BakeConfig = {
  routes: BakeRoute[]
  outDir?: string
  shell?: string
}

export function bakeFilePath(outDir: string, routePath: string): string {
  const trimmed = routePath.trim()
  const normalized =
    trimmed === '/' || trimmed === ''
      ? ''
      : trimmed.replace(/^\//, '').replace(/\/$/, '')
  if (!normalized) return join(outDir, 'index.html')
  return join(outDir, ...normalized.split('/'), 'index.html')
}

function wrapShell(shellHtml: string, bodyHtml: string): string {
  if (/<div([^>]*\bid=["']app["'][^>]*)>\s*<\/div>/i.test(shellHtml)) {
    return shellHtml.replace(
      /<div([^>]*\bid=["']app["'][^>]*)>\s*<\/div>/i,
      `<div$1>${bodyHtml}</div>`,
    )
  }
  if (shellHtml.includes('<!--jacare-bake-->')) {
    return shellHtml.replace('<!--jacare-bake-->', bodyHtml)
  }
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Jacaré</title>
  </head>
  <body>
    <div id="app">${bodyHtml}</div>
  </body>
</html>
`
}

async function loadBakeConfig(cwd: string): Promise<BakeConfig> {
  const configPath = join(cwd, 'jacare.config.js')
  if (!existsSync(configPath)) {
    throw new Error('jacare bake requires jacare.config.js with a bake.routes list')
  }
  const mod = await import(pathToFileURL(configPath).href)
  const config = mod.default ?? mod
  const bake = config.bake as BakeConfig | undefined
  if (!bake?.routes?.length) {
    throw new Error(
      'jacare.config.js must export bake.routes — e.g. [{ path: "/", entry: "src/pages/home.jcr" }]',
    )
  }
  return bake
}

function ensureBakeGlobals(routePath: string): void {
  const path = routePath.startsWith('/') ? routePath : `/${routePath}`
  const location = {
    pathname: path,
    search: '',
    hash: '',
    origin: 'http://local',
    href: `http://local${path}`,
  }
  const history = {
    pushState() {},
    replaceState() {},
  }
  if (typeof globalThis.window === 'undefined') {
    ;(globalThis as { window: unknown }).window = {
      location,
      history,
      addEventListener() {},
      removeEventListener() {},
    }
  } else {
    Object.assign(globalThis.window.location, location)
  }
}

export async function runBake(cwd = process.cwd()): Promise<number> {
  const bake = await loadBakeConfig(cwd)
  const outDir = resolve(cwd, bake.outDir ?? 'dist')
  const shellPath = resolve(cwd, bake.shell ?? 'index.html')
  const shellHtml = existsSync(shellPath)
    ? readFileSync(shellPath, 'utf-8')
    : '<div id="app"></div>'

  const baseConfig = createJacareViteConfig({})
  const server = await createServer({
    ...baseConfig,
    root: cwd,
    server: { middlewareMode: true },
    appType: 'custom',
    configFile: false,
  })

  try {
    mkdirSync(outDir, { recursive: true })
    for (const route of bake.routes) {
      ensureBakeGlobals(route.path)
      const entry = resolve(cwd, route.entry)
      if (!existsSync(entry)) {
        throw new Error(`Bake entry not found: ${route.entry}`)
      }
      const mod = (await server.ssrLoadModule(entry)) as Record<string, unknown>
      const fromDefault =
        mod['default'] && typeof mod['default'] === 'object'
          ? (mod['default'] as Record<string, unknown>)
          : null
      const render = mod['render'] ?? fromDefault?.['render']
      if (typeof render !== 'function') {
        throw new Error(`Bake entry ${route.entry} has no render() export`)
      }
      const result = (render as (props?: Record<string, unknown>) => unknown)(route.props ?? {})
      const html =
        typeof result === 'string'
          ? result
          : String((result as { html?: unknown } | null)?.html ?? '')
      const file = bakeFilePath(outDir, route.path)
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, wrapShell(shellHtml, html), 'utf-8')
      console.log(`  baked ${route.path} → ${file}`)
    }
    console.log(`Bake complete → ${outDir}`)
    return 0
  } finally {
    await server.close()
  }
}
