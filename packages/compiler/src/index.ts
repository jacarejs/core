export { compile } from './compile.js'
export {
  hasJacareTsPragma,
  prepareModuleScript,
  siblingJcrTsPath,
  stripJacareTsPragma,
  stripTypeScript,
} from './typescript.js'
export { JacareCompileError, formatCompileError } from './errors.js'
export { parseModule, findViewTemplates, hasViewSource } from './parse-module.js'
export { flattenViewLiteral } from './flatten-literal.js'
export { flattenViewBlock, findViewBlocks } from './flatten-view-block.js'
export { parseTemplate } from './parse-template.js'
export { parseStyle, isReactiveStyle } from './parse-style.js'
export type {
  StyleAST,
  StyleNode,
  StyleIfNode,
  StyleCaseNode,
  StyleForNode,
} from './parse-style.js'
export {
  generate,
  detectProps,
  resolveMountProps,
  detectSignals,
  detectImportedNames,
  RUNTIME_IMPORT_ORDER,
  PLAYGROUND_USER_RUNTIME,
  playgroundRuntimeBindings,
  orderRuntimeImports,
} from './codegen.js'
export {
  parseContractBody,
  emptyContract,
  contractPropNames,
  contractLinkNames,
  hasContractSurface,
  parseLinkFrom,
  linkAddress,
} from './parse-contract.js'
export { scanPublishedBags, scanBagPublishSites, mergePublishedBags } from './scan-bags.js'
export type { PublishedBags, BagPublishSite } from './scan-bags.js'
export {
  findMeshAddressAt,
  meshAddressResolveExpr,
  offsetToLineCharacter,
  MESH_ADDRESS_IN_TEXT_RE,
} from './mesh-address.js'
export type { MeshAddressHit } from './mesh-address.js'
export {
  scanNavScreenPatterns,
  scanStaticGoLinks,
  matchScreenPattern,
  normalizeRoutePath,
} from './scan-routes.js'
export {
  collectComponents,
  collectProvidedProps,
  formatContractIssue,
  validateContractUsage,
} from './validate-contract.js'
export type { ContractUsageIssue, ProvidedProp } from './validate-contract.js'
export { scopeCss, scopeIdFromFilename } from './scope-css.js'
export { lowerBindingSource, bindingSignalName, isLocalSignalSource, isDirectCellSource, meshPortExpr, desugarMeshAddresses, matchMeshAddress } from './ir/source.js'
export { lowerElementBindings, lowerTextParts } from './ir/lower-leaf.js'
export { markCpwOps, markCpwText, optimizeIfPlan, mergeStaticTextParts } from './ir/optimize.js'
export { lowerIf, lowerCase, lowerEach } from './ir/lower-flow.js'
export { lowerComponent, emitComponentPropEntry } from './ir/lower-component.js'
export { collectMeshPorts } from './ir/mesh-ports.js'
export type { MeshPortUsage } from './ir/mesh-ports.js'
export { inspectTemplateBindings } from './ir/inspect.js'
export { lowerMountAst, lowerMountForest } from './ir/mount-plan.js'
export {
  lintRedundantArrows,
  lintDynamicUrlAttrs,
  lintTemplateStyle,
  unwrapNullaryArrow,
  capturesLocal,
  collectIdents,
} from './lint-template-expr.js'
export type { BindingSiteInfo } from './ir/inspect.js'
export type { MountPlan } from './ir/mount-plan.js'
export type { TemplateStyleWarning } from './lint-template-expr.js'
export type {
  BindingSource,
  LowerSourceContext,
  LowerSourceOptions,
  LowerLeafContext,
  LeafBindingOp,
  ClientMode,
  LoweredText,
} from './ir/types.js'
export type {
  FlowPlan,
  IfFlowPlan,
  CaseFlowPlan,
  ListFlowPlan,
} from './ir/lower-flow.js'
export type {
  ComponentPlan,
  ComponentPropBinding,
  ComponentPropMode,
} from './ir/lower-component.js'
export type {
  CompileOptions,
  CompileResult,
  TemplateAST,
  TemplateAttr,
  TemplateComponentNode,
  TemplateEachNode,
  TemplateElementNode,
  TemplateIfNode,
  TemplateCaseNode,
  TemplateSlotNode,
  TemplateNode,
  TemplateTextNode,
  TextPart,
} from './types.js'
export type {
  TemplateContract,
  ContractPropDef,
  ContractTypeName,
  ContractLinkDef,
  ContractLinkMode,
} from './parse-contract.js'
