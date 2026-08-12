# Jacaré API Reference

<p align="center">
  <img src="../packages/cli/assets/jacare-logo.png" width="120" alt="Jacaré logo" />
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@jacare/core"><img src="https://img.shields.io/npm/v/@jacare/core.svg?label=%40jacare%2Fcore&color=189030" alt="npm" /></a>
  <a href="https://github.com/jacarejs/core/actions/workflows/ci.yml"><img src="https://github.com/jacarejs/core/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://jacarejs.github.io/core/lab/"><img src="https://img.shields.io/badge/demo-Lab-78c018.svg" alt="Lab" /></a>
  <a href="https://jacarejs.github.io/ui/"><img src="https://img.shields.io/badge/docs-Jacaré%20UI-78c018.svg" alt="Jacaré UI" /></a>
  <a href="https://github.com/jacarejs/core/blob/main/LICENSE"><img src="https://img.shields.io/github/license/jacarejs/core.svg?color=189030" alt="MIT" /></a>
</p>

Complete API guide for building applications with Jacaré. Each section explains **what** the API does, **when** to use it, and includes a **minimal working example**.

For syntax details see [syntax.md](syntax.md). For the **full language reference** (reserved words, every bind, `<view>` / `<style>` / `<contract>`, CLI create/dev/build) see [language-reference.md](language-reference.md). Architecture rationale: [phases/](phases/).

---

## Tutorial — Jacaré Lab

> **Featured interactive tutorial.** Prefer learning by running demos? Open **[Jacaré Lab](https://jacarejs.github.io/core/lab/)** — one lesson per API topic, each with a live example and a **View code** modal.  
> Want a live shareable editor? Open **[Jacaré Studio](https://jacarejs.github.io/core/studio/)** — type `.jcr`, compile in the browser, share a link (`yarn studio:dev` → http://localhost:3005).  
> Building product UI? Use **[Jacaré UI](https://jacarejs.github.io/ui/)** (`@jacare/ui`) — accessible, themeable components powered by signals.

| | |
|---|---|
| **Live** | [https://jacarejs.github.io/core/lab/](https://jacarejs.github.io/core/lab/) |
| **Studio** | [https://jacarejs.github.io/core/studio/](https://jacarejs.github.io/core/studio/) · [`examples/jacare-studio`](../examples/jacare-studio) |
| **Jacaré UI** | [https://jacarejs.github.io/ui/](https://jacarejs.github.io/ui/) · [`@jacare/ui`](https://www.npmjs.com/package/@jacare/ui) · [github.com/jacarejs/ui](https://github.com/jacarejs/ui) |
| **Local** | `yarn lab:dev` → http://localhost:3003 |
| **Source** | [`examples/jacare-lab`](../examples/jacare-lab) |
| **Matches this doc** | Reactivity → tooling (§3–§19), including contracts, forms, nav, cookbook, and [language reference](language-reference.md) |

[![Open Jacaré Lab](https://img.shields.io/badge/Open%20Jacaré%20Lab-interactive%20tutorial-78c018?style=for-the-badge)](https://jacarejs.github.io/core/lab/)
[![Open Jacaré Studio](https://img.shields.io/badge/Open%20Jacaré%20Studio-live%20playground-78c018?style=for-the-badge)](https://jacarejs.github.io/core/studio/)
[![Open Jacaré UI](https://img.shields.io/badge/Open%20Jacaré%20UI-component%20library-78c018?style=for-the-badge)](https://jacarejs.github.io/ui/)

**Language deep-dive:** [language-reference.md](language-reference.md) · Lab [`/language`](https://jacarejs.github.io/core/lab/#/language) (reserved words, all binds, view/style/contract, CLI).

---

## Table of contents

1. [Tutorial — Jacaré Lab](#tutorial--jacaré-lab)
2. [Quick start](#1-quick-start)
3. [Module format (.jcr)](#2-module-format-jcr)
4. [Reserved words](#2b-reserved-words)
5. [Reactivity](#3-reactivity)
6. [Pulse bags (shared state)](#3b-pulse-bags-shared-state)
7. [Templates](#4-templates)
8. [DOM bindings](#5-dom-bindings)
9. [Events (`on-*` / `@*`)](#6-events-on---)
10. [Control flow — `#if`](#7-control-flow--if)
11. [Control flow — `#case`](#7b-control-flow--case)
12. [Dev debug — `<debug>`](#7c-dev-debug-debug)
13. [Control flow — `#for`](#8-control-flow--for)
14. [Components, props, and slots](#9-components-and-slots)
15. [Scoped CSS](#10-scoped-css)
16. [Navigation](#11-navigation)
17. [Forms](#12-forms)
18. [Lifecycle and scope](#13-lifecycle-and-scope)
19. [Cookbook (if + for + events + props + lifecycle)](#13b-cookbook--if--for--events--props--lifecycle)
20. [SSR and hydration](#14-ssr-and-hydration)
21. [Island mount kit](#14b-island-mount-kit)
22. [DevTools](#15-devtools)
23. [Compiler API](#16-compiler-api)
24. [CLI](#17-cli)
25. [Vite plugin](#18-vite-plugin)
26. [Testing](#19-testing)
27. [Import catalog (everything you can import)](#20-import-catalog--everything-you-can-import)

Jump to: [Tutorial](#tutorial--jacaré-lab) · [Reserved words](#2b-reserved-words) · [Bindings](#5-dom-bindings) · [Pulse bags](#3b-pulse-bags-shared-state) · [Events](#6-events-on---) · [`#if`](#7-control-flow--if) · [`#case`](#7b-control-flow--case) · [`#for`](#8-control-flow--for) · [Islands](#14b-island-mount-kit) · [Import catalog](#20-import-catalog--everything-you-can-import) · [CLI](#17-cli) · [Language reference](language-reference.md) · [Packages on npm](#packages-on-npm)

---

## 1. Quick start

### Step 1 — Scaffold a project

```bash
npm install -g @jacare/cli
jacare new my-app
cd my-app && npm install && jacare dev
```

Or with `create-jacare`:

```bash
npm create jacare@latest my-app
cd my-app && npm install && npm run dev
```

Or from the monorepo:

```bash
yarn jacare new demo
cd demo && yarn dev
```

### Step 2 — Create `src/app.jcr`

```javascript
import { signal } from '@jacare/core'

const count = signal(0)

function increment() {
  count.update((n) => n + 1)
}

export <view>
  <div class="counter">
    <p>${count}</p>
    <button on-click=${increment}>+1</button>
  </div>
</view>
```

### Step 3 — Boot in `src/boot.js`

```javascript
import mount from './app.jcr'

const root = document.getElementById('app')
const dispose = mount(root)

if (import.meta.hot) {
  import.meta.hot.dispose(() => dispose?.())
}
```

### Step 4 — HTML shell (`index.html`)

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My App</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/boot.js"></script>
  </body>
</html>
```

The Vite plugin compiles `.jcr` files on import. No virtual DOM — only the nodes bound to signals re-run when data changes.

---

## 2. Module format (.jcr)

A `.jcr` file is a **JavaScript module** with optional script logic and one or more exported blocks.

### Recommended layout

```javascript
// 1. Imports
import { signal, computed } from '@jacare/core'
import Card from './Card.jcr'

// 2. State and logic
const title = signal('Hello')
const subtitle = computed(() => `Updated: ${title()}`)

function onSave() {
  title.set('Saved')
}

// 3. View (required)
export <view>
  <Card :title=${title} :subtitle=${subtitle}>
    <button on-click=${onSave}>Save</button>
  </Card>
</view>

// 4. Scoped styles (optional, last)
export <style>
.card { padding: 1rem; }
</style>
```

### Supported view syntax

| Form | Example |
|------|---------|
| **Block (recommended)** | `export <view>...</view>` |
| Block with default | `export default <view>...</view>` |
| Tagged template | `export default view\`...\`` |
| Return block | `return <view>...</view>` (factory modules) |

### Supported style syntax

| Form | Example |
|------|---------|
| **Block (recommended)** | `export <style>...</style>` |
| With preprocessor lang | `export <style lang="scss">...</style>` |
| Tagged template | `style\`...\`` after the view |

`lang` is parsed and exposed as `styleLang` in compile output. SCSS/Less are passed through as CSS until a preprocessor is wired in.

### Compiled output

Every `.jcr` file compiles to three exports:

| Export | Purpose |
|--------|---------|
| `mount(target, props?)` | Client render; returns dispose function |
| `render(props?)` | Server HTML + binding state |
| `resume(target, state, props?)` | Hydrate client from SSR state |
| `default` | Alias for `mount` |

---

## 2b. Reserved words

Jacaré modules are JavaScript. The tokens below are reserved by the **compiler** or **runtime** in the positions shown. Full tables, edge cases, and decision charts: **[language-reference.md](language-reference.md)** · Lab lesson **`/language`**.

### Module blocks

| Token | Role |
|-------|------|
| `export <view>…</view>` | Markup (required form) |
| `export <style>…</style>` | Scoped CSS (optional, last) |
| `export <contract>…</contract>` | Props / pulses / slots / emits / links |

### Directives (own line, inside view or style)

| Canonical | Alias |
|-----------|-------|
| `#if` / `#elif` / `#else` / `#end` | `@if` / `@elseif` / `@else` / `@end` |
| `#case` / `#when` / `#else` / `#end` | — |
| `#for … as … (key)` / `#end` | `@each …` / `@end` |

### Attribute prefixes

| Prefix | Meaning |
|--------|---------|
| `on-*` / `@*` | DOM events |
| `bind-*` | Attr / two-way model / model prop |
| `:*` | One-way attr or component prop |
| `class-*` / `class:*` | Toggle class |
| `style---*` / `style:*` | CSS custom property `--*` |

### Special tags / attrs / sugar

| Token | Role |
|-------|------|
| `<slot>` / `slot="name"` | Content projection |
| `<debug>` | Dev JSON inspector (stripped in prod) |
| `jacare-frame` / `jacare-go` / `jacare-here` | Navigation shell + links |
| `jacare-when={expr}` | One-liner conditional — same IR as `#if…#end` |
| `data-jacare-focus` | Focus target after `nav.go(path, { focus: true })` |
| `${@bag/key}` | Pulse Mesh address |
| `${@route/key}` | Active nav path param (`getRouteParam`) |
| `${@search/key}` | Active nav search (`getRouteSearch`) |
| Contract fields `props` · `pulses` · `slots` · `emits` · `forwards` · `links` | Only valid `<contract>` keys |

---

## 3. Reactivity

Jacaré uses **fine-grained reactivity**: signals track dependencies at read time; effects re-run only when tracked signals change. No virtual DOM diff.

### Canonical API

| API | Alias | Role |
|-----|-------|------|
| `signal(initial)` | `pulse` | Mutable reactive cell |
| `computed(fn)` | `derive` | Derived read-only value (`dispose()` for dynamic lifetimes) |
| `effect(fn)` | `watch` | Side effect on dependency change |
| `untrack(fn)` | `runUntracked` | Run without tracking |
| `batch(fn)` | — | Coalesce writes (sync flush) |
| `enablePatience()` | — | Opt-in microtask coalesce + internal lanes |
| `flushSync()` | — | Drain pending updates now |
| `disablePatience()` | — | Restore sync schedule |
| `isPatienceEnabled()` | — | Whether Patience is on |
| `runAsLane(lane, fn)` | — | Runtime/tooling only — mark write origin (`input` / `default` / `idle`) |
| `ReactiveCycleError` | — | Thrown on nested update cycles |

### Step 1 — Create a signal

```javascript
import { signal } from '@jacare/core'

const count = signal(0)

count()           // read → 0
count.set(5)      // write
count.update(n => n + 1)
count.peek        // read without subscribing (non-reactive)
```

### Step 2 — Derive values

```javascript
import { signal, computed } from '@jacare/core'

const price = signal(10)
const qty = signal(2)

const total = computed(() => price() * qty())

total() // 20 — recomputes when price or qty changes
```

### Step 3 — Side effects

```javascript
import { signal, effect } from '@jacare/core'

const name = signal('')

const dispose = effect(() => {
  document.title = `Hello, ${name()}`
})

// later: dispose() to stop
```

### Step 4 — Batch updates

```javascript
import { signal, batch } from '@jacare/core'

const a = signal(0)
const b = signal(0)

batch(() => {
  a.set(1)
  b.set(2)
}) // effects run once after both writes
```

### Step 4b — Patience (opt-in)

Default schedule is **synchronous**. For bursty writers without `batch`, turn on Patience once:

```javascript
import { signal, effect, enablePatience, flushSync, disablePatience, isPatienceEnabled } from '@jacare/core'

enablePatience()
isPatienceEnabled() // true

const count = signal(0)
effect(() => {
  document.title = String(count())
})

count.set(1)
count.set(2)
count.set(3)
flushSync() // title is "3" now (or wait one microtask)

disablePatience() // back to sync
```

Prefer `batch` / `ripple` for explicit groups. Patience is a safety net, not the default.

With Patience on, the runtime uses **internal lanes** (no author priority API):

| Lane | Origin (examples) | Timing |
|------|-------------------|--------|
| `input` | `bindModel` DOM → signal writes | microtask, flushed first |
| `default` | normal `set` / derives | microtask |
| `idle` | `runAsLane('idle', …)` (tooling) | `requestIdleCallback` / timeout |

`runAsLane` is for the runtime (and rare tooling) — apps should not pick lanes. `flushSync()` drains every lane immediately.

### Step 5 — Untrack reads

```javascript
import { effect, untrack } from '@jacare/core'

effect(() => {
  const tracked = someSignal()
  const ignored = untrack(() => otherSignal()) // not a dependency
})
```

### Step 6 — Writing inside an effect

Updates are delivered **synchronously**: a write notifies its subscribers before `set` returns. Writing to a signal from inside an effect is allowed, and it settles as long as the cascade ends:

```javascript
const count = signal(0)

effect(() => {
  if (count() < 3) count.set(count() + 1) // settles at 3
})
```

Two effects that read and write each other never settle. Instead of blowing the JavaScript stack, Jacaré stops the cascade after 200 nested update levels and throws a `ReactiveCycleError`:

```javascript
const a = signal(0)
const b = signal(0)

effect(() => { a(); b.set(b() + 1) })
effect(() => { b(); a.set(a() + 1) })

a.set(1)
// ReactiveCycleError: Jacaré: reactive cycle detected — updates kept cascading
// past 200 nested levels.
```

Three ways to break a loop:

| Fix | Use when |
|-----|----------|
| `count.peek` | The effect needs the current value but should not depend on it |
| `count.update(n => n + 1)` | You were reading only to compute the next value |
| `untrack(() => other())` | A whole read block should stay out of the dependency set |

```javascript
import { signal, effect, untrack, ReactiveCycleError } from '@jacare/core'

const total = signal(0)
const log = signal([])

effect(() => {
  total()
  log.set([...untrack(() => log()), total()]) // reads log without subscribing
})
```

The error is a normal exception: it propagates out of the write that started the cascade (`a.set(1)`, an event handler, a `batch`), the reactive graph stays usable, and unrelated effects keep running. Catch it with `instanceof ReactiveCycleError` when you need to report the cycle instead of crashing the handler.

---

## 3b. Pulse bags (shared state)

Jacaré’s **own** shared-state model. The pulse / `DependencyCell` graph already existed; **Pulse Mesh** makes those cells addressable (`@cart/total`), and **Pulse Bag** is the DX that publishes a named group with `createBag`. Any `.jcr` plugs in via import, contract `links`, or address sugar — same cell, O(1) update.

| | |
|--|--|
| **Pulse Mesh** | Addressable fabric of the same cells Jacaré already uses |
| **Pulse Bag** | `createBag('cart', factory)` — name and publish a group of ports |
| **Mesh Port** | Compile wires `cart.count` / `@cart/count` to `bindText` / CPW on that cell |
| **Why light** | Thin registry + lazy factory; hot path matches a local pulse; unused bag modules tree-shake |

### Architecture

```
     createBag('cart', …)          ← publish the group
            │
            ▼
   ┌──── PULSE MESH ────┐
   │ @cart/count         │◄── Catalog.jcr   (import or @)
   │ @cart/total         │◄── MiniCart.jcr  (contract links)
   │ @cart/add()         │◄── Header.jcr    (${@cart/count})
   └─────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                     PULSE MESH                          │
│  @cart/items  @cart/total  @session/user  @prefs/locale │
│              DependencyCell graph (Jacaré core)         │
└─────────────────────────────────────────────────────────┘
        ▲                ▲                 ▲
   Catalog.jcr      MiniCart.jcr      Checkout.jcr
   import | links | @bag/key  —  same cell, no Provider
```

Live walkthrough: **Lab → Pulse bags** ([Mesh 30s](https://jacarejs.github.io/core/lab/#/bag) + architecture panel + demos).

### What Mesh is / is not

| Mesh is | Mesh is not |
|---------|-------------|
| Named `DependencyCell`s with stable `@id/key` addresses | A second reactivity system beside pulses |
| A module + compile wiring (`createBag` → Mesh Port) | A provider / context tree around the UI |
| Mutations via `ripple()` (one flush wave) | A dispatcher / action layer |
| Shared UI state in memory (+ optional `snap` / `hydrate`) | A database or a replacement for local props |

### Anti-patterns

| Avoid | Do instead |
|-------|------------|
| `useCart()` / store hooks | `import { cart } from '../bags/cart.js'` or `${@cart/count}` |
| Mutating bag fields like plain objects | `pulse` / `derive` + `ripple(() => …)` |
| Props-drilling shared chrome state | Bag import, `@bag/key`, or contract `links` |
| Replacing every prop with a bag | Keep local props; bags are for **shared** ports |

| API | Role |
|-----|------|
| `createBag(id, factory)` | Register a bag; factory runs on first **property** access |
| `ripple(fn)` | Coalesce writes into one notification wave (same engine as `batch`) |
| `getBag(id)` | Look up a registered bag (does **not** run the factory by itself) |
| `bag.snap()` / `bag.hydrate(data)` | Persist / restore writable pulses |
| `bag.reset()` | Restore writable pulses to factory defaults (same cell identity) |
| `getMeshSnapshot()` / `subscribeMesh` | DevTools Mesh view (`@id/key`, last ripple) |

### Define a bag

```javascript
import { createBag, pulse, derive, ripple } from '@jacare/core'

export const cart = createBag('cart', () => {
  const items = pulse([])
  const count = derive(() => items().reduce((n, line) => n + line.qty, 0))
  const total = derive(() =>
    items().reduce((sum, line) => sum + line.price * line.qty, 0),
  )

  function add(product) {
    ripple(() => {
      items.update((list) => {
        const i = list.findIndex((line) => line.id === product.id)
        if (i === -1) return [...list, { ...product, qty: 1 }]
        return list.map((line, idx) =>
          idx === i ? { ...line, qty: line.qty + 1 } : line,
        )
      })
    })
  }

  function remove(id) {
    ripple(() => {
      items.update((list) => list.filter((line) => line.id !== id))
    })
  }

  return { items, count, total, add, remove }
})
```

Published cells are named `@cart/items`, `@cart/count`, `@cart/total` for DevTools.

### Three ways to read a port

| | When | Syntax |
|--|------|--------|
| **A · Import** | App owns the bag | `import { cart }` → `${cart.count}` |
| **B · Address** | Shared chrome, few files | `${@cart/count}` (no import in the view) |
| **C · Contract links** | Reusable UI package | `links: { count: { from: 'cart.count' } }` |

#### A — Import

```javascript
import { cart } from '../bags/cart.js'

export <view>
  <span class="badge">${cart.count()}</span>
  <button type="button" on-click=${() => cart.add(product)}>Add</button>

  #for cart.items() as line (line.id)
    <div>
      ${line.name} × ${line.qty}
      <button type="button" on-click=${() => cart.remove(line.id)}>Remove</button>
    </div>
  #end
</view>
```

Prefer bare `${cart.count()}` when there is no loop local to capture. The compiler treats imported bag members as **Mesh Ports**: `${cart.count()}` / `${cart.count}` emit `bindText(node, cart.count)` (or CPW peek/subscribe in production) — the cell is captured once at mount.

#### B — Address sugar (`@bag/key`)

When the bag id is known, skip the import and write the mesh address directly:

```javascript
export <view>
  <span class="badge">${@cart/count}</span>
  <button type="button" on-click=${@cart/add(product)}>+</button>
</view>
```

Compiles to `getBag('cart')?.count` / `getBag('cart')?.add(product)` — the same Mesh Port hot path as an import. The bag module must still be loaded somewhere so `createBag` has registered the id.

#### C — Contract links (reusable leaves)

Library components can declare Mesh ports without importing a concrete bag:

```javascript
export <contract>
  links: {
    count: { from: 'cart.count', mode: 'read' }
    add: { from: 'cart.add', mode: 'write' }
  }
</contract>

export <view>
  <span class="badge">${count}</span>
  <button type="button" on-click=${() => add(product)}>+</button>
</view>
```

| Mode | Meaning |
|------|---------|
| `read` | Bind / derive only (default; string shorthand `'cart.count'` is read) |
| `write` | Intent function (`add`) |
| `mirror` | Two-way if the published key is a writable pulse |

Compile injects `const count = getBag('cart')?.count`. The app must still register the bag somewhere (`import '../bags/cart.js'` or use it on a page). `jacare check` fails if a contract `links` target is not published by any `createBag`.

### Lazy publish + mesh port slice hints

`createBag` only puts the bag id in the registry. The factory runs on the first property read (`cart.count`, `getBag('cart')?.count`, …). Routes that never import a bag module never load it — standard ESM tree-shaking.

Compiled `.jcr` modules that touch Mesh Ports emit a slice hint:

```js
/* jacare-mesh-ports: cart.add,cart.count */
```

Contract `links` appear as real mesh addresses (`@lab-cart/count`). With `inspect: true` on the Vite plugin, the same list is written under `.jacare/mesh-ports/`.

Live demos: **Lab → Pulse bags** (Mesh 30s, four-level component tree, contract links, lazy publish, and `@bag/key` sugar) and **Todo → Shop**.

---

## 4. Templates

Templates are compile-time. The compiler emits static `createElement` calls and binding hooks.

### Text interpolation

```javascript
export <view>
  <p>${greeting}</p>
</view>
```

- If `greeting` is a **signal** → `bindText` in dev, CPW inline in production
- If `greeting` is a **component prop** → `bindPropText(node, greeting)` (handles signals and plain strings)
- Mixed template → `effect(() => { node.data = \`Hello ${name()}\` })`

### Reactive CSS variables

```javascript
import { computed, signal } from '@jacare/core'

const progress = signal(25)
const pct = computed(() => progress() + '%')

export <view>
  <div class="track">
    <div class="fill" style---pct=${pct} />
  </div>
</view>

export <style>
.fill { width: var(--pct); }
</style>
```

`style---pct` and `style:pct` are equivalent. The compiler sets `--pct` on the element. In production, CPW emits `el.style.setProperty('--pct', …)` without importing `bindStyleVar`.

### Events

See full guide: [§6 Events](#6-events-on---).

### Static vs reactive attributes

```javascript
export <view>
  <a bind-href=${url}>Link</a>
  <img :src=${avatar} alt="Avatar" />
  <input type="text" placeholder="Name" />
</view>
```

`bind-href` / `:href` on a signal → `bindAttribute`. Static `title="Hello"` on components → string prop.

**URL attrs are unsafe by default.** `:href=${userInput}` / `:src=${…}` / `:action=${…}` write the string straight to the DOM — a `javascript:` value is XSS. Sanitize with `safeUrl` (or your own allowlist) before binding user-controlled data:

```javascript
import { safeUrl } from '@jacare/core'

export <view>
  <a :href=${safeUrl(profileUrl)}>Profile</a>
</view>
```

`jacare check` soft-warns on dynamic `href` / `src` / `action` / `formaction` / `poster` when the expression is not already wrapped in `safeUrl(...)`.

---

## 5. DOM bindings

Runtime helpers imported only when the compiler needs them. **Complete catalog with every syntax form, conditionals, contracts, and decision tables:** [language-reference.md §3](language-reference.md#3-all-bindings-complete-catalog) · Lab **`/bindings`** and **`/language`**.

### Template syntax → runtime

| Template | Typical compile target | When to use |
|----------|------------------------|-------------|
| `${signal}` / `${pulse}` | `bindText` / CPW | Reactive text |
| `${prop}` | `bindPropText` | Component prop (signal or string) |
| `${@bag/key}` | Mesh Port (`getBag` + bind) | Shared bag without local import |
| `${@route/key}` | Route param (`getRouteParam`) | Active nav path param |
| `${@search/key}` | Search param (`getRouteSearch`) | Active `?key=` |
| `bind-href=${url}` / `:href=${url}` | `bindAttribute` | One-way DOM attribute |
| `:disabled=${busy}` | Attr bind (falsy removes attr) | Boolean attributes |
| `bind-value=${draft}` | `bindModel(…, 'value')` | Two-way text / number / select |
| `bind-checked=${on}` | `bindModel(…, 'checked')` | Two-way checkbox / radio |
| `class-done=${flag}` / `class:done=${flag}` | `bindClass` | Toggle a class name |
| `style---pct=${pct}` / `style:pct=${pct}` | `bindStyleVar` / CPW | CSS variable `--pct` |
| `:title=${t}` on `<Card>` | Prop pass | One-way component prop |
| `bind-value=${email}` on `<Field>` | Model prop | Two-way (`model: true` in contract) |

### Runtime helpers

| Helper | Use |
|--------|-----|
| `bindText(node, signal)` | Reactive text from signal (dev; prod uses CPW when possible) |
| `bindPropText(node, prop)` | Component prop (signal or string) |
| `bindAttribute(el, name, signal)` | Reactive attribute |
| `safeUrl(value)` | Sanitize `href` / `src` / `action` (blocks `javascript:` / bad `data:`) |
| `bindModel(el, name, signal)` | Two-way `value` / `checked` |
| `bindClass(el, className, signal)` | Toggle class |
| `bindStyleVar(el, name, signal)` | Reactive CSS custom property (`--name`) |
| `bindDebug(host, read, options?)` | Dev-only JSON inspector ([§7c](#7c-dev-debug-debug)) |
| `branch(anchor, fn)` | `#if` / `#elif` / `#else` and `#case` / `#when` / `#else` |
| `reconcileKeyedList(anchor, source, key, render)` | `#for` keyed lists |
| `mountSlot(anchor, children, name?)` | Slot projection |
| `ensureScopedStyle(scopeId, css)` | Inject scoped stylesheet |

### Bindings + conditionals (worked example)

```javascript
import { signal, computed } from '@jacare/core'

const loading = signal(true)
const draft = signal('')
const items = signal([
  { id: 'a', label: 'Alpha', done: false },
  { id: 'b', label: 'Beta', done: true },
])
const selected = signal('a')
const progress = signal(40)
const pct = computed(() => progress() + '%')

export <view>
#if loading()
  <p class="muted">Loading…</p>
#else
  <input bind-value=${draft} placeholder="Filter" />

  <ul>
    #for items() as item (item.id)
      <li
        class-done=${item.done}
        class-active=${() => selected() === item.id}
        on-click=${() => selected.set(item.id)}
      >
        ${item.label}
      </li>
    #end
  </ul>

  <div class="bar" style---pct=${pct}></div>
  <input type="range" min="0" max="100" bind-value=${progress} />
#end
</view>

export <style>
.bar { width: var(--pct); height: 6px; background: #189030; }
.list-item.active { outline: 2px solid #189030; }
.list-item.done { opacity: 0.55; text-decoration: line-through; }
</style>
```

### Compile-Time Pulse Wiring (CPW)

Production builds (`vite build`) enable CPW automatically via the Vite plugin. For static signal bindings, the compiler inlines:

```javascript
let _v = count.peek
node.data = String(_v)
_cleanups.push(count.subscribe(() => { /* update if changed */ }))
```

**Covered by CPW:** `${signal}`, `bind-*` (one-way), `class-*`, `style---*`.

**Still runtime:** `bindModel`, mixed text, arrow expressions, component props, control flow.

```javascript
// vite.config.js
import { jacare } from '@jacare/vite-plugin'

export default {
  plugins: [
    jacare({
      cpw: 'auto',    // default — true in production client builds
      inspect: true,  // write .jacare/compiled/*.js
    }),
  ],
}
```

### Two-way binding

```javascript
import { signal } from '@jacare/core'

const text = signal('')

export <view>
  <input bind-value=${text} />
  <input type="checkbox" bind-checked=${enabled} />
</view>
```

`bind-value` and `bind-checked` on signals compile to `bindModel` — no manual `on-input` needed.

### Class binding

```javascript
export <view>
  <li class-done=${item.done} class-active=${selected}>${item.label}</li>
</view>
```

### CSS variable binding

```javascript
const width = signal(50)
const pct = computed(() => width() + '%')

export <view>
  <div class="bar" style---pct=${pct} />
</view>
```

---

## 6. Events (`on-*` / `@*`)

Event handlers wire DOM listeners at mount and remove them on dispose. Prefer named functions for readability.

### Syntax

| Canonical | Alias | DOM |
|-----------|-------|-----|
| `on-click=${fn}` | `@click=${fn}` | `click` |
| `on-input=${fn}` | `@input=${fn}` | `input` |
| `on-submit=${fn}` | `@submit=${fn}` | `submit` |
| `on-change=${fn}` | `@change=${fn}` | `change` |
| `on-blur=${fn}` | `@blur=${fn}` | `blur` |
| `on-keydown=${fn}` | `@keydown=${fn}` | `keydown` |

Any DOM event name works: `on-<event>` or `@<event>`. The compiler emits `addEventListener` + cleanup.

### Basic click

```javascript
function save() {
  /* … */
}

export <view>
  <button on-click=${save}>Save</button>
  <button @click=${cancel}>Cancel</button>
</view>
```

### Inline arrow (captures locals)

```javascript
export <view>
  <button on-click=${() => addToCart(product.id)}>Add</button>
  <button on-click=${() => changeQty(line.productId, 1)}>+</button>
</view>
```

### Form submit

```javascript
function onSubmit(event) {
  event.preventDefault()
  form.handleSubmit(save)(event)
}

export <view>
  <form on-submit=${onSubmit}>
    <input bind-value=${form.fields.email} />
    <button type="submit">Send</button>
  </form>
</view>
```

Or with `createForm`:

```javascript
<form on-submit=${form.handleSubmit(save)}>
```

### Keyboard

```javascript
export <view>
  <input
    bind-value=${query}
    on-keydown=${(e) => { if (e.key === 'Enter') search() }}
  />
</view>
```

### Pointer / mouse

```javascript
export <view>
  <div
    class="pad"
    on-pointerdown=${onDown}
    on-pointerup=${onUp}
    on-pointermove=${onMove}
  />
  <img :src=${url} on-load=${onImageReady} on-error=${onImageError} alt="" />
</view>
```

### Prevent default / stop propagation

```javascript
function onCardClick(event) {
  event.stopPropagation()
  openDetails()
}

function onLinkClick(event) {
  event.preventDefault()
  nav.go('/settings')
}

export <view>
  <article on-click=${onCardClick}>…</article>
  <a href="/settings" on-click=${onLinkClick}>Settings</a>
</view>
```

### Rules

- Handler expression must evaluate to a **function**.
- Do not put side effects in the attribute expression itself — only in the function body.
- Listeners are removed when `mount()` dispose runs (HMR / nav unmount).
- For two-way inputs prefer `bind-value` / `bind-checked` instead of manual `on-input`.
- Component-to-parent notifications today: pass a **callback prop** (`:onPress=${fn}`). DOM events use `on-*` / `@*`.

### What the compiler emits (concept)

```javascript
const handler = save
el.addEventListener('click', handler)
_cleanups.push(() => el.removeEventListener('click', handler))
```

---

## 7. Control flow — `#if`

Conditionals mount **one** branch at a time. Inactive branches are not in the DOM.

### Syntax

```
#if <condition>
  …
#elif <condition>
  …
#else
  …
#end
```

Aliases: `@if`, `@elseif`, `@else`, `@end`.

| Part | Required | Notes |
|------|----------|-------|
| `#if expr` | yes | Truthy → mount this block |
| `#elif expr` | no | Zero or more |
| `#else` | no | Fallback |
| `#end` | yes | Closes the block |

### Signal / computed conditions

Call signals in the condition when you need a boolean read:

```javascript
const loading = signal(true)
const error = signal(null)
const isEmpty = computed(() => items().length === 0)

export <view>
#if loading()
  <p>Loading…</p>
#elif error()
  <p>${error()}</p>
#elif isEmpty()
  <p>No items</p>
#else
  <Content />
#end
</view>
```

Bare signal refs may work when the compiler rewrites them inside effects; **prefer `name()`** in `#if` for local pulses. **Contract `pulses`** are also rewritten (bare `#if open` / `${open}` → call the pulse prop). Plain `props` stay non-calling.

### Attribute one-liner — `jacare-when`

Same branch IR as a single-arm `#if…#end`. The attribute is stripped from the DOM:

```html
<p jacare-when={error()} role="alert">${error}</p>
```

Equivalent to:

```
#if error()
  <p role="alert">${error}</p>
#end
```

Keep multi-branch `#if` / `#elif` / `#else` for anything beyond a single guard.

### Nested `#if`

```javascript
#if user()
  #if user().admin
    <AdminPanel />
  #else
    <UserPanel />
  #end
#else
  <Login />
#end
```

### With siblings (order preserved)

```javascript
#if itemCount() > 0
  <p class="demo-label">${itemCount} items in cart</p>
  <ul class="list">…</ul>
  <button on-click=${clearCart}>Clear</button>
#end
```

All children of the active branch mount in **source order**.

The runtime keeps an insertion cursor after the comment anchor: each `mount()` call inserts the next node after the previous one (`createOrderedMount` in `@jacare/core`). Fragments are expanded in child order.

### Runtime

Compiles to `branch(anchor, (mount) => { if (…) mount(node); … })` from `@jacare/core`. Switching branch disposes the previous nodes and mounts the new ones.

### When to use

- Loading / error / empty / ready screens
- Auth gates
- Optional UI blocks

Avoid giant nested trees — split into components when a branch grows.

---

## 7b. Control flow — `#case`

Match **one expression** against several values. Prefer `#case` over a long `#elif` chain when every condition is `scrutinee === value`.

### Syntax

```
#case <expr>
  #when <value>
    …
  #when <value>
    …
  #else
    …
#end
```

| Part | Required | Notes |
|------|----------|-------|
| `#case expr` | yes | Evaluated once per update |
| `#when value` | yes (at least one) | Compared with `Object.is` |
| `#else` | no | Fallback when no `#when` matches |
| `#end` | yes | Closes the block |

### Example

```javascript
const role = signal('member')

export <view>
#case role()
  #when 'admin'
    <p>Admin panel unlocked.</p>
  #when 'guest'
    <p>Guest preview only.</p>
  #else
    <p>Member workspace.</p>
#end
</view>
```

### Derived match key

When the decision needs ranges or complex logic, compute a discrete key in script, then match literals in the template:

```javascript
function gradeKey() {
  const n = Number(score())
  if (n >= 90) return 'A'
  if (n >= 80) return 'B'
  if (n >= 70) return 'C'
  if (n >= 60) return 'D'
  return 'F'
}

export <view>
#case gradeKey()
  #when 'A'
    <span class="badge">Grade A</span>
  #when 'B'
    <span class="badge">Grade B</span>
  #else
    <span class="badge">Grade F</span>
#end
</view>
```

### Runtime

Same helper as `#if`: `branch()`. The compiler emits:

```javascript
const _cv = (role())
if (Object.is(_cv, ('admin'))) { … }
else if (Object.is(_cv, ('guest'))) { … }
else { … }
```

Inactive arms are not in the DOM.

### Lab

Interactive demos: Jacaré Lab route `/case`.

### `#case` vs `#if`

| Use `#case` when… | Use `#if` when… |
|-------------------|-----------------|
| Same expression vs several literals | Open boolean conditions |
| Status / role / tab machines | `loading()`, `count() > 0`, nested auth |
| You want the scrutinee evaluated once | Each branch has a different predicate |

---

## 7c. Dev debug (`<debug>`)

Pretty-print reactive state as JSON during development. Unlike `${obj}` in normal text nodes (which goes through `escapeHtml`), `<debug>` writes raw JSON to a `<pre>` via `textContent` — quotes stay readable.

### Syntax

```javascript
<debug>${cart}</debug>
<debug copy label="cart">${cart}</debug>
<debug>${{ score, mood, removed }}</debug>
```

| Part | Notes |
|------|-------|
| Body | Exactly one `${expr}` |
| `label="…"` | Optional caption in the debug header |
| `copy` | Boolean flag — shows a **Copy JSON** button |

### Props / state (Lab: Components)

```javascript
const score = pulse(0)
const mood = pulse('curious')
const removed = pulse(0)

export <view>
  <Counter :label=${'Score'} :count=${score} on-inc=${onScoreInc} />
  <debug copy label="props">${{ score, mood, removed }}</debug>
</view>
```

Bare pulse names inside object literals are auto-unwrapped (`score` → `score()`).

### Event-driven state (Lab: Events)

```javascript
const clicks = pulse(0)
const fruits = pulse([{ id: 'a', label: 'Apple', picks: 0 }])

export <view>
  <button on-click=${handleClick}>Click</button>
  <debug copy label="events">${{ clicks, fruits }}</debug>
</view>
```

Updates reactively as handlers mutate pulses.

### Production strip

The Vite plugin passes `debug: !isProduction` to `compile()`. With `debug: false`, `<debug>` nodes emit **no DOM** and no `bindDebug` import.

```javascript
compile(source, { debug: false, mode: 'client' })
```

SSR `render()` skips debug output entirely.

### Runtime helper

```javascript
import { bindDebug } from '@jacare/core'

bindDebug(host, () => cart(), { label: 'cart', copy: true })
```

Returns a dispose function (registered on the mount cleanup stack by the compiler).

---

## 8. Control flow — `#for`

Keyed lists reconcile by **key**, not index. Rows are created, moved, or removed incrementally.

### Syntax

```
#for <source> as <item> (<key>)
  …
#end
```

Aliases: `@each` … `@end`.

| Part | Example | Notes |
|------|---------|-------|
| source | `items()` / `catalog` | Array or signal-returning array |
| item | `item` / `line` | Binding per row |
| key | `(item.id)` | **Required for stable identity** |
| index | `as item, i (item.id)` | Optional second binding |

### Basic list

```javascript
const items = signal([
  { id: 'a', label: 'Alpha' },
  { id: 'b', label: 'Beta' },
])

export <view>
<ul>
  #for items() as item (item.id)
    <li>${item.label}</li>
  #end
</ul>
</view>
```

### With index

```javascript
#for items() as item, index (item.id)
  <li>${index + 1}. ${item.label}</li>
#end
```

### Static array (module constant)

```javascript
const catalog = [/* … */]

#for catalog as product (product.id)
  <li>${product.name}</li>
#end
```

### Row actions (events inside `#for`)

```javascript
#for lines() as line (line.productId)
  <li class="cart-line">
    <strong>${line.product.name}</strong>
    <button on-click=${() => changeQty(line.productId, -1)}>−</button>
    <span>${line.qty}</span>
    <button on-click=${() => changeQty(line.productId, 1)}>+</button>
    <button on-click=${() => removeFromCart(line.productId)}>Remove</button>
  </li>
#end
```

### Immutable updates (required for refresh)

```javascript
// good — new array / new row objects
cart.update((items) => items.map((x) =>
  x.productId === id ? { …x, qty: x.qty + 1 } : x,
))

// bad — mutate in place; row may not refresh
items()[0].qty++
```

When the key stays the same but the item **identity** changes, Jacaré remounts that row’s bindings.

### Keys

| Key choice | Result |
|------------|--------|
| Stable id `(item.id)` | Move/update without remount siblings |
| Index `(index)` only | Reorder recreates rows — avoid for dynamic lists |
| Missing key | Falls back to index — warn in reviews |

### Runtime

Compiles to `reconcileKeyedList({ parent, anchor, items, getKey, render })`.

When `#for` is nested under `#if` (mount target), the compiler passes `anchor.parentNode` instead of the root `mount` parameter. On each reconcile, the runtime also prefers the live `anchor.parentNode` so the list stays attached after the initial fragment is moved into the host.

Multi-node rows (compiler may mount a `DocumentFragment` per item) keep **source order** inside each row and across the list. The runtime detects fragments with `nodeType === 11` (reliable across DOM implementations), expands them into child nodes, and inserts each row as an ordered group.

### Multi-child row (fragment)

```javascript
#for lines() as line (line.productId)
  <li class="cart-line">
    <div class="cart-line-info">
      <strong>${line.product.name}</strong>
      <span>${line.unitLabel} each</span>
    </div>
    <div class="demo-row">
      <button on-click=${() => changeQty(line.productId, -1)}>−</button>
      <span>${line.qty}</span>
      <button on-click=${() => changeQty(line.productId, 1)}>+</button>
    </div>
  </li>
#end
```

DOM order per row matches the template top-to-bottom; reordering items by key moves the whole row together.

### `#for` + `#if`

```javascript
#if lines().length
  <ul>
    #for lines() as line (line.productId)
      <li>${line.product.name}</li>
    #end
  </ul>
#else
  <p>Cart is empty</p>
#end
```

`#for` may also be a **direct child** of `#if` / `#else` (no wrapper element). The compiler resolves the list parent from the list comment anchor (`anchor.parentNode`) instead of assuming the root `mount` target — so nested control flow does not throw at runtime.

Prefer a stable `<ul>` outside `#if` when only the emptiness message toggles — fewer remounts:

```javascript
<p>${itemCount} items</p>
#if isEmpty()
  <p>Cart is empty</p>
#end
<ul>
  #for lines() as line (line.productId)
    <li>…</li>
  #end
</ul>
```

---

## 9. Components and slots

Components are `.jcr` modules used as PascalCase tags.

### Step 1 — Child component (`Badge.jcr`)

```javascript
export <view>
<span class="badge">${text}</span>
</view>

export <style>
.badge {
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  font-weight: 700;
}
</style>
```

`text` is inferred as a mount prop from `${text}` in the template.

### Step 2 — Parent usage

```javascript
import Badge from './Badge.jcr'
import { signal } from '@jacare/core'

const mood = signal('focused')

export <view>
  <Badge :text=${mood} />
</view>
```

### Step 3 — Slots

Child (`Card.jcr`):

```javascript
export <view>
<div class="card">
  <h3>${title}</h3>
  <slot />
</div>
</view>
```

Parent:

```javascript
export <view>
<Card :title=${'Hello'}>
  <p>Projected content</p>
</Card>
</view>
```

Children compile to a slot render function passed as `children` prop.

### Template contracts (`export <contract>`)

Declare the component surface once; the compiler emits `emit()` and `jacare check` validates parents against children — **no runtime PropTypes**.

```javascript
// Counter.jcr
export <contract>
  props: { label: 'string' }
  pulses: { count: 'number' }
  slots: ['default', 'actions']
  emits: ['inc']
</contract>

export <view>
  <p>${label}: ${count}</p>
  <slot name="actions" />
  <button on-click=${() => emit('inc')}>+</button>
</view>
```

```javascript
// parent
<Counter :label=${'Score'} :count=${score} on-inc=${() => score.update((n) => n + 1)}>
  <button slot="actions">Reset</button>
</Counter>
```

| Field | Meaning |
|-------|---------|
| `props` | Accepted props (`'string'` or `{ type, required, default, model }`) |
| `pulses` | Props expected to be pulses/signals — bare names unwrap in `#if` / effects |
| `slots` | Slot names (`default` → `children`) |
| `emits` | Events the child may `emit('name')` — parent listens with `on-name` |
| `forwards` | Parsed for future emit bridging (not validated yet) |
| `links` | Mesh aliases `{ alias: { from: 'bag.key', mode: 'read'\|'write'\|'mirror' } }` — no bag import required |

`compile()` returns `contract` + `props`. Rich defaults become `props["open"] ?? false` in `mount`.

**Model props (two-way):** declare `model: true`. Parents must use `bind-name={signal}` (not `:name`). Inside the child, `bind-value=${value}` compiles to `bindModel`; one-way props in text compile to `bindPropText`.

```javascript
// Field.jcr
export <contract>
  props: {
    label: { type: 'string', required: true }
    open: { type: 'boolean', default: false }
    value: { type: 'string', model: true }
  }
</contract>

export <view>
  <label>${label}</label>
  <input bind-value=${value} />
</view>
```

```javascript
// parent — build / jacare check fails if label is missing or value uses :value
<Field :label=${'Email'} bind-value=${email} />
```

### Prop rules

- `:propName=${expr}` — one-way prop (expression / signal)
- `bind-propName=${signal}` — two-way **model** prop (must match `model: true` in contract)
- `title="Hello"` — static string prop (soft type-checked when a contract is present)
- Identifiers in the template not declared in script → mount props (merged with contract)
- Imports and `signal` / `computed` declarations are never props
- With a contract, unknown props / missing required / missing pulses / wrong bind vs `:` fail `jacare check` and Vite transform

### Props — all common cases

#### Static string

```javascript
<Card title="Profile" subtitle="Edit your account" />
```

#### Signal / computed (one-way)

```javascript
const title = signal('Hello')
const upper = computed(() => title().toUpperCase())

<Badge :text=${title} />
<Badge :text=${upper} />
```

#### Callback props (parent → child “events”)

Jacaré components receive functions as props. Prefer a **template contract** `emits` + `emit('name')` + parent `on-name` when you want compile-time checking; bare callback props (`:onPress=${fn}`) still work.

```javascript
// IconButton.jcr
export <view>
  <button class="icon-btn" on-click=${onPress} type="button">
    ${label}
  </button>
</view>
```

```javascript
// parent
import IconButton from './IconButton.jcr'

function removeLine() {
  removeFromCart(line.productId)
}

export <view>
  <IconButton :label=${'Remove'} :onPress=${removeLine} />
  <IconButton
    :label=${'Add'}
    :onPress=${() => addToCart(product.id)}
  />
</view>
```

#### Boolean / disabled

```javascript
const isEmpty = computed(() => itemCount() === 0)

<button class="btn" on-click=${clearCart} :disabled=${isEmpty}>
  Clear cart
</button>
```

`:disabled=${isEmpty}` binds reactively (removes the attribute when falsy).

#### Nested components (parent → child → grandchild)

```javascript
// Page.jcr
<ProductCard
  :product=${product}
  :onAdd=${() => cart.add(product.id)}
>
  <Badge slot="tag" :text=${product.tag} />
</ProductCard>

// ProductCard.jcr — props + default/named slot + callback prop
export <view>
  <article class="card">
    <header>
      <slot name="tag" />
      <h3>${product.name}</h3>
    </header>
    <p>${product.priceLabel}</p>
    <button on-click=${onAdd}>Add</button>
  </article>
</view>
```

> Named slots: declare `<slot name="tag" />` in the child. Passing `slot="tag"` from the parent is the intended API; default `<slot />` is fully wired today.

---

## 10. Scoped CSS

Styles in `export <style>` are scoped with `data-jacare-s` on the mount root.

```javascript
export <view>
<div class="card">
  <p class="title">${title}</p>
</div>
</view>

export <style>
.card { padding: 1rem; border: 1px solid #ccc; }
.title { font-weight: bold; }
</style>
```

Compiles to:

```css
[data-jacare-s="abc123"] .card { ... }
[data-jacare-s="abc123"] .title { ... }
```

Opt out for shared selectors:

```css
:global(.shared) { color: red; }
```

### Reactive control flow in `export <style>`

The same `#if` / `#for` / `#case` directives work inside the style block. When any pulse they read changes, Jacaré rebuilds the CSS string, re-scopes it, and updates a per-mount `<style>` tag.

```javascript
const theme = signal('day')

export <view>
  <div class="card">Hello</div>
</view>

export <style>
.card {
  padding: 1rem;

  #if theme() === 'night'
    background: #0b1a14;
    color: #e8f8dc;
  #else
    background: #f8fffb;
    color: #0b1a14;
  #end
}
</style>
```

`#case` matches one value (same `Object.is` semantics as in the view):

```css
#case tone()
  #when 'ok'
.badge { background: #dcfce7; }
  #when 'warn'
.badge { background: #fef3c7; }
  #else
.badge { background: #f3f4f6; }
#end
```

`#for` + `${}` generate rules from lists (static arrays or pulses):

```css
#for accents() as accent (accent.id)
.chip-${accent.id} {
  border-color: ${accent.color};
}
#end
```

| Mode | Runtime |
|------|---------|
| Static style (no directives / `${}`) | `ensureScopedStyle` — one shared sheet per file |
| Reactive style | `bindStyleSheet` — per-mount sheet + `effect` |

Lab demos: `/css` (if / case / for panels).

Preprocessor attribute (parsed, not yet compiled):

```javascript
export <style lang="scss">
$color: #003030;
.title { color: $color; }
</style>
```

---

## 11. Navigation

`createNav` is a layout + screen router: the shell stays mounted, screens swap inside `[jacare-frame]`, and URL changes update a reactive `nav.where` signal. There is no virtual DOM router and no separate `link()` helper — in-app links use the `jacare-go` attribute.

**The URL activates the screen.** After `nav.attach(root)`, the current address is the source of truth: refresh, bookmark, share, and open-in-new-tab all remount the matching screen — you do not call a separate “set page” API. Keep a real `href` next to `jacare-go` so progressive enhancement and shared links work.

Live tutorial: **[Jacaré Lab → `/nav`](https://jacarejs.github.io/core/lab/#/nav)** (`yarn lab:dev`) — start with the **URL activates the app** card. Param demo: [`/topic/:slug`](https://jacarejs.github.io/core/lab/#/topic/alpha). Mesh across screens: **[Lab → `/bag`](https://jacarejs.github.io/core/lab/#/bag)** (“Mesh in 30s”).

### Imports

```javascript
import {
  createNav,
  lazy,
  screen,
  createRoute,
  getRouteParam,
  getRouteSearch,
  routeHref,
  routeParam,
  routeSearch,
  setNavTitle,
  getNavTitle,
} from '@jacare/core'
import type { NavGoOptions } from '@jacare/core'
```

### Step 1 — Shell (`shell.jcr`)

The layout must include one element with `jacare-frame`. Links that should navigate inside the app use `jacare-go` (click is intercepted → `nav.go`). Matching links receive `.jacare-here` and `aria-current="page"`.

```javascript
export <view>
  <header>
    <a jacare-go="/" href="/">Home</a>
    <a jacare-go="/about" href="/about">About</a>
  </header>
  <main jacare-frame></main>
</view>
```

| Attribute | Role |
|-----------|------|
| `jacare-frame` | Outlet where the active screen mounts |
| `jacare-go` | In-app path (or expression). Prefer also setting `href` for accessibility / open-in-new-tab |
| `jacare-here` | Applied automatically to the active `jacare-go` link |
| `data-jacare-focus` | Element focused after `nav.go(path, { focus: true })` (add `tabindex="-1"` on non-focusable hosts) |

### Step 2 — Screen map (`nav.js`)

```javascript
import { createNav, createRoute, lazy, screen } from '@jacare/core'
import Shell from './shell.jcr'
import Home from './pages/home.jcr'
import NotFound from './pages/not-found.jcr'

export const nav = createNav({
  base: '/', // optional — URL prefix stripped before match (e.g. '/core/lab' on GitHub Pages)
  layout: Shell,
  screens: {
    '/': { use: screen(Home), title: 'Home' },
    '/about': { use: lazy(() => import('./pages/about.jcr')), title: 'About' },
    '/item/:id': {
      use: lazy(() => import('./pages/item.jcr')),
      title: (ctx) => `Item · ${ctx.params.id}`,
    },
  },
  missing: NotFound,
  beforeGo(to, from) {
    // return false → cancel; return '/login' → redirect; otherwise continue
  },
})

export const route = createRoute(nav.where)
```

#### `createNav` options

| Option | Type | Role |
|--------|------|------|
| `layout` | mount | Persistent shell; must contain `[jacare-frame]` |
| `screens` | `Record<path, ScreenDefinition>` | Path → mount, loader, `lazy(...)`, or `{ use, title? }` |
| `missing` | mount / loader | Fallback when no pattern matches |
| `base` | string | Prefix stripped from `location.pathname` before matching |
| `beforeGo` | `(to, from) => void \| false \| string \| Promise<…>` | Guard on every `go` / `swap` |

**Screen definition forms (all supported today):**

```javascript
screens: {
  '/': screen(Home),                                    // eager mount
  '/a': lazy(() => import('./a.jcr')),                  // lazy chunk — required marker
  '/c': { use: lazy(() => import('./c.jcr')), title: 'C' },
  '/user/:id': {
    use: lazy(() => import('./user.jcr')),
    title: (ctx) => `User · ${ctx.params.id}`,
  },
}
```

Use `lazy(() => import(...))` for code-split screens. A bare `() => import(...)` is **not** treated as a loader (zero-arg mounts are valid); wrap with `lazy(...)`.

Dynamic segments use `:name` (e.g. `/topic/:slug`). Catch-all segments use `:name*` (e.g. `/docs/:slug*` from `[...slug].jcr`) and capture the rest of the path as one param (`a/b`). Matched params (and search keys) are merged into the props passed to the screen mount — see Lab `/topic/:slug`.

### Step 3 — Boot

```javascript
import { nav } from './nav.js'

let disposeDevtools = null
if (import.meta.env.DEV) {
  const { connectJacareDevtools } = await import('@jacare/devtools')
  disposeDevtools = connectJacareDevtools({ scope: false })
}

const root = document.getElementById('app')
let dispose = nav.attach(root)

if (import.meta.hot) {
  import.meta.hot.accept()
  import.meta.hot.dispose(() => {
    disposeDevtools?.()
    disposeDevtools = null
    dispose?.()
    dispose = null
  })
}
```

`connectJacareDevtools()` returns a dispose function — call it on HMR teardown so the overlay does not leak across reloads.

### Nav API

| Member | Description |
|--------|-------------|
| `attach(target)` | Mount layout; sync to the current URL; returns a dispose function |
| `go(path, options?)` | Push history and mount the matching screen (queued). Options: `{ focus?: boolean \| string }` |
| `swap(path, options?)` | Replace the current history entry (queued). Same focus options as `go` |
| `undo()` | `history.back()` |
| `warm(path)` | Preload a lazy / loader screen without navigating |
| `where` | `Signal<NavPlace>` — `{ path, params, search, hash }` |

#### Focus grip

After the screen mounts, optionally move keyboard focus:

```javascript
await nav.go('/settings', { focus: true })           // → [data-jacare-focus]
await nav.go('/settings', { focus: '#main-title' })  // CSS selector inside the screen host
```

```html
<h1 id="main-title" data-jacare-focus tabindex="-1">Settings</h1>
```

`NavPlace` / `NavContext` fields:

| Field | Meaning |
|-------|---------|
| `path` | Path after `base` is stripped |
| `params` | Matched `:segments` |
| `search` | Query string as `Record<string, string>` |
| `hash` | `#…` including the `#` (on `NavPlace`) |

### Reading the route — `createRoute`

Prefer **`createRoute(nav.where)`** once in `nav.js` and import `route` in screens:

```javascript
import { createRoute } from '@jacare/core'
import { nav } from './nav.js'

export const route = createRoute(nav.where)

// in a screen / component:
route.path()           // Computed<string>
route.param('id')()    // Computed<string | undefined>
route.search('q')()    // Computed<string | undefined>
nav.where().hash       // string
```

#### One-shot helpers from `NavContext`

Inside a mount/`title` function you already have `ctx`:

```javascript
import { routeParam, routeSearch } from '@jacare/core'

title: (ctx) => `Item · ${routeParam(ctx, 'id') ?? '…'}`,

// or:
routeSearch(ctx, 'tab') // → 'feedback' when ?tab=feedback
```

These are **not** reactive subscriptions — they read the context object you pass. For live UI updates in a mounted screen, use `createRoute(nav.where)`.

### Template sugar — `${@route/id}` · `${@search/q}`

When a nav is attached (exposes `__JACARE_NAV__`), templates can read path params and search without importing `route`:

```html
<p>Pedido ${@route/id}</p>
<p>Filtro ${@search/q}</p>
```

Compiles to `getRouteParam('id')` / `getRouteSearch('q')` (tracks `nav.where`). **One search form only:** `${@search/q}` in templates, or `route.search('q')` from `createRoute` in script — do not invent a second sugar.

```javascript
import { getRouteParam, getRouteSearch } from '@jacare/core'

const id = getRouteParam('id')
id() // string | undefined — reactive when used in effects / bindings

const q = getRouteSearch('q')
q() // string | undefined — active ?q=
```

Reserved Mesh bag ids `route` and `search` — do not publish bags with those names if you use this sugar.

### Building links — `routeHref`

```javascript
import { routeHref } from '@jacare/core'

routeHref('/item/:id', { id: '7' })
// → '/item/7'

routeHref('/about', {}, { tab: 'feedback' })
// → '/about?tab=feedback'

routeHref('/item/:id', { id: '7' }, { tab: 'specs' })
// → '/item/7?tab=specs'

routeHref('/a/:idea/:id', { idea: 'x', id: '1' })
// → '/a/x/1'  — tokens only (no `:id` substring collision inside `:idea`)

routeHref('/files/:path*', { path: 'a/b' })
// → '/files/a/b'  — catch-all keeps path segments
```

Signature: `routeHref(pattern, params?, search?)`. Replaces each `:name` / `:name*` token; missing keys stay literal.

Wire into templates:

```javascript
<a
  jacare-go=${routeHref('/item/:id', { id })}
  href=${routeHref('/item/:id', { id })}
>
  Open
</a>
```

### Guards — `beforeGo`

```javascript
beforeGo(to, from) {
  if (to.path.startsWith('/admin') && !isLoggedIn()) return '/login'
  if (to.path === '/blocked') return false
  // void / undefined → allow
}
```

| Return | Effect |
|--------|--------|
| `false` | Cancel navigation |
| `string` | Redirect to that path (can include `?query` / `#hash`) |
| anything else (`void`, `true`, …) | Continue to `to` |

Async guards are supported (`Promise<…>`).

### Screen title

Configure `title` on each route in `createNav` — applied when that screen activates. Nav titles win over an optional page-level `export const title`.

| Form | Behavior |
|------|----------|
| `title: '…'` | Static `document.title` on activate |
| `title: (ctx) => …` | Title from `NavContext` (`params`, `search`, `path`) |

### Dynamic title — `setNavTitle` / `getNavTitle`

For titles that change while the screen is open (countdown, cart total, draft name), call **`setNavTitle`** from the page — typically inside an `effect` started in `onActivate` so it cleans up on leave. Read the current value with **`getNavTitle`**.

```javascript
import { createLifecycle, effect, getNavTitle, setNavTitle } from '@jacare/core'

const clock = derive(() => /* "24:59" */)

export const lifecycle = createLifecycle({
  onActivate() {
    const titleFx = effect(() => {
      setNavTitle(`Jacaré · Focus · ${clock()}`)
    })
    return () => titleFx.dispose()
  },
})

getNavTitle() // → "Jacaré · Focus · 24:59"
```

| API | When |
|-----|------|
| `createNav` `{ use, title }` | Static (or param-based) title when the route activates |
| `setNavTitle(string)` | Update `document.title` from the screen — live values, after mount |
| `getNavTitle()` | Read the current `document.title` |
| `document.title = …` in `onActivate` | One-shot; prefer `setNavTitle` for the same job |

See the live example on **Focus** in the Todo suite (`examples/jacare-todo` → `/focus`).

### Use cases (what ships today)

#### 1. App shell with lazy lessons / pages

Keep chrome in `layout`; load pages on demand with `lazy` / `warm`.

```javascript
export const nav = createNav({
  layout: Shell,
  screens: {
    '/': { use: screen(Home), title: 'Home' },
    '/shop': { use: lazy(() => import('./pages/shop.jcr')), title: 'Shop' },
  },
  missing: NotFound,
})

nav.attach(document.getElementById('app'))
nav.warm('/shop') // optional prefetch
```

**When:** multi-page apps, docs sites, admin shells (Lab, Showcase, Todo).

#### 2. Product / entity URL with `:id`

```javascript
screens: {
  '/item/:id': {
    use: lazy(() => import('./pages/item.jcr')),
    title: (ctx) => `Item · ${ctx.params.id}`,
  },
}

// link:
<a jacare-go=${routeHref('/item/:id', { id: row.id })} href=…>Open</a>

// screen receives mount prop `id` (and can also use route.param('id'))
```

**When:** detail pages, tutorial topics (Lab `/topic/:slug`).

#### 3. Filters and tabs via search (`?q=` / `?tab=`)

```javascript
const q = route.search('q')

function applyFilter(value) {
  nav.go(value ? `/shop?q=${encodeURIComponent(value)}` : '/shop')
}

function openTab(tab) {
  nav.swap(routeHref('/about', {}, { tab })) // replace history — good for tabs
}
```

**When:** search boxes, shareable filters, secondary UI state you want in the URL without stacking history (`swap`).

#### 4. Auth / onboarding gate

```javascript
beforeGo(to) {
  if (to.path.startsWith('/app') && !session.isAuthed()) return '/login'
  if (to.path === '/login' && session.isAuthed()) return '/app'
}
```

**When:** protect a subtree, bounce logged-in users away from login, soft-block a path with `return false`.

#### 5. Prefetch on hover

```javascript
<a
  jacare-go="/forms"
  href="/forms"
  on-pointerenter=${() => nav.warm('/forms')}
>
  Forms
</a>
```

**When:** sidebar / menu links where the next click should feel instant (Lab `/nav` demo).

#### 6. Deploy under a subpath

```javascript
createNav({
  base: '/core/lab',
  layout: Shell,
  screens: { /* paths without the base prefix */ },
})
```

**When:** GitHub Pages / CDN under `/repo/…` (Lab uses `APP_BASE`).

#### 7. Live document title

```javascript
effect(() => setNavTitle(`Cart · ${total()} items`))
```

**When:** carts, timers, unsaved draft names (Todo `/focus`).

### Related

| | |
|--|--|
| Lab lesson | [`/nav`](https://jacarejs.github.io/core/lab/#/nav) |
| Param screen | [`/topic/:slug`](https://jacarejs.github.io/core/lab/#/topic/alpha) |
| Cheatsheet | [syntax.md → Nav](syntax.md#nav) |
| Language attrs | [language-reference.md](language-reference.md) (`jacare-frame` / `jacare-go` / `jacare-here`) |
| Quick import list | [§20.5](#205-jacarecore--navigation) |

---

## 12. Forms

`createForm` builds validated fields with `bind-value` integration.

### Step 1 — Define fields

```javascript
import { createForm } from '@jacare/core'

const form = createForm({
  name: {
    value: '',
    validate: (v) => (v.trim().length < 2 ? 'Too short' : null),
  },
  email: {
    value: '',
    validate: (v) => (!v.includes('@') ? 'Invalid email' : null),
  },
})
```

### Step 2 — Submit handler

```javascript
const onSubmit = form.handleSubmit((values) => {
  console.log(values) // { name, email }
})
```

### Step 3 — Template with `Field` component

```javascript
import Field from './components/Field.jcr'

export <view>
<form on-submit=${onSubmit}>
  <Field :label="'Name'" :field=${form.fields.name} :type="'text'" />
  <Field :label="'Email'" :field=${form.fields.email} :type="'email'" />
  <button type="submit">Send</button>
</form>
</view>
```

### Field API (`form.fields.*`)

| Member | Type | Description |
|--------|------|-------------|
| `()` / `set()` / `update()` | Signal | Field value |
| `error()` | `ReadonlySignal<string \| undefined>` | Validation message |
| `touched()` | `ReadonlySignal<boolean>` | User interacted |
| `dirty()` | `ReadonlySignal<boolean>` | Value changed from initial |
| `blur()` | `() => void` | Mark touched, validate |
| `validate()` | `() => boolean` | Run validators now |

### Form API

| Member | Description |
|--------|-------------|
| `fields` | Per-field objects |
| `values()` | Computed snapshot of all values |
| `valid()` | All fields pass validation |
| `dirty()` | Any field dirty |
| `validate()` | Validate all fields |
| `reset()` | Reset to initial values |
| `handleSubmit(onValid)` | Event handler for `<form on-submit>` (safe to destructure) |
| `dispose()` | Stop field effects / form computeds (dynamic forms / remount) |

---

## 13. Lifecycle and scope

### Screen lifecycle

Export `lifecycle` from a **screen** module (a page used with `createNav`). Nav invokes hooks when the screen mounts, activates, deactivates, or unmounts.

```javascript
import { createLifecycle, signal } from '@jacare/core'

const ticks = signal(0)
let timer

// Prefer title on the route in createNav: { use: screen(This), title: 'Jacaré · Tasks' }

export const lifecycle = createLifecycle({
  onMount() {
    timer = setInterval(() => ticks.update((n) => n + 1), 1000)
    return () => clearInterval(timer)
  },
  onActivate(ctx) {
    // screen became visible — ctx has nav info
  },
  onDeactivate() {
    // screen hidden but kept alive (depending on nav strategy)
  },
  onUnmount() {
    // last chance; prefer cleanup returned from onMount
  },
})

export <view>
  <p>Open for ${ticks}s</p>
</view>
```

| Hook | When | Cleanup |
|------|------|---------|
| `onMount` | Screen first mounted | Return a function |
| `onActivate` | Screen becomes active | Return a function (optional) |
| `onDeactivate` | Screen no longer active | — |
| `onUnmount` | Screen torn down | — |

### Mount dispose (component / page root)

Every `mount(target)` returns a dispose function. Always call it on HMR or when replacing a tree:

```javascript
import mount from './app.jcr'

const root = document.getElementById('app')
let dispose = mount(root)

if (import.meta.hot) {
  import.meta.hot.dispose(() => dispose?.())
  import.meta.hot.accept(() => {
    dispose?.()
    dispose = mount(root)
  })
}
```

### Scope debugging

Scope is a **manual watch list** for values you care about during development — separate from the Pulse Graph (which tracks every `pulse` / `derive` / `effect` automatically).

```javascript
import { registerScope } from '@jacare/core'

// typically inside onActivate / mount
const stop = registerScope('cart.total', 'Cart total', () => total())
registerScope('cart.count', 'Items', () => itemCount())

// later (or return stop from onActivate cleanup)
stop()
```

| Piece | Role |
|-------|------|
| `id` | Stable key (replacing the same id updates the entry) |
| `label` | Human label in the Scope panel |
| `read` | Getter polled ~every 120ms while DevTools is connected |
| Return value | Unsubscribe / remove that entry |
| `clearScope()` | Remove all entries at once |

Visible in the **Scope** panel (default bottom-left) when `connectJacareDevtools()` is active. Use it for cart totals, form drafts, filters — anything you want to glance at without hunting through the full Pulse Graph.

Open **⚙ Config** on the Pulse Graph to move either panel, clear highlights/selection, or clear Scope entries.

---

## 13b. Cookbook — `#if` + `#for` + events + props + lifecycle

Full screen-style example combining the main template features:

```javascript
import { computed, createLifecycle, signal } from '@jacare/core'
import Badge from './Badge.jcr'
import IconButton from './IconButton.jcr'

const loading = signal(false)
const items = signal([
  { id: 'a', label: 'Alpha', done: false },
  { id: 'b', label: 'Beta', done: true },
])

const remaining = computed(() => items().filter((i) => !i.done).length)
const isEmpty = computed(() => items().length === 0)

function toggle(id) {
  items.update((list) =>
    list.map((i) => (i.id === id ? { ...i, done: !i.done } : i)),
  )
}

function remove(id) {
  items.update((list) => list.filter((i) => i.id !== id))
}

function addItem() {
  const id = crypto.randomUUID()
  items.update((list) => [...list, { id, label: 'New', done: false }])
}

export const lifecycle = createLifecycle({
  onActivate() {
    // live title — prefer setNavTitle + effect (see §11)
    document.title = `Tasks (${remaining()})`
  },
})

export <view>
  <header class="row">
    <h1>Tasks</h1>
    <Badge :text=${() => `${remaining()} left`} />
    <button class="btn" on-click=${addItem}>Add</button>
  </header>

  #if loading()
    <p class="muted">Loading…</p>
  #elif isEmpty()
    <p class="muted">No tasks yet.</p>
  #else
    <ul class="list">
      #for items() as item (item.id)
        <li class="list-item" class-done=${item.done}>
          <button on-click=${() => toggle(item.id)}>${item.label}</button>
          <IconButton :label=${'Remove'} :onPress=${() => remove(item.id)} />
        </li>
      #end
    </ul>
  #end
</view>
```

**What each piece does:**

| Feature | In the example |
|---------|----------------|
| `#if` / `#elif` / `#else` | loading / empty / list |
| `#for` + key | `items() as item (item.id)` |
| Events | `on-click` on Add / row / toggles |
| Props | `:text`, `:label`, `:onPress` into Badge / IconButton |
| `class-*` | `class-done=${item.done}` |
| Lifecycle | `createNav` `{ use, title }` for static titles; `setNavTitle` + `effect` for live titles |

| Immutable update | `items.update(list => list.map/filter/…)` |

---

## 14. SSR and hydration

Jacaré is **SPA-first**. Server helpers exist for initial HTML; they are **not** a full React/Vue-style hydrate of every binding kind.

### Honest contract (current)

| Promise | Status |
|---------|--------|
| `mount()` for interactive apps | ✅ Primary path |
| `render()` → HTML string + binding state | ✅ For text-oriented SSR / bake experiments |
| Dynamic attrs in initial HTML (`disabled=${…}`, `class-hot`, …) | ✅ Emitted on first paint |
| Compiled `resume(target, state)` from the `.jcr` module | ✅ Prefer this in apps — re-wires what that module’s SSR emit marked |
| `resumeBindings(target, state)` (core helper) | ⚠️ **Text only** — finds `[data-jacare-bind]` and calls `bindText`. Does **not** restore `class-*`, dynamic attrs, style vars, or models |
| `renderToStream` | Splits already-built HTML into top-level chunks — **not** incremental render-as-you-go |
| Mixed text (`Hello ${name}!`) resume markers | ❌ HTML may be correct; **static after SSR** until markers land |
| Component-child SSR bindings / slots | ❌ Child `.html` only — **no** resume merge yet |
| Class / attr / model parity after SSR | ❌ Not guaranteed — do not sell “universal SSR” yet |

Prefer honest SPA (or static HTML per URL) over a half-hydrated page that flickers.

### Server render

```javascript
import { render } from './app.jcr'

const { html, state } = render()
```

### Client hydration

```javascript
import { resume } from './app.jcr'

resume(document.getElementById('app'), state)
```

### Streaming helpers

```javascript
import { renderToString, renderToStream } from '@jacare/core'
import { render } from './app.jcr'

const html = renderToString(render)

for await (const chunk of renderToStream(render)) {
  res.write(chunk)
}
```

`resumeBindings(target, state)` is the low-level text-only helper used by some `resume()` paths. Prefer the module’s `resume()` export in applications.

---

## 14b. Island mount kit

Embed a `.jcr` widget into an existing static page without a Jacaré SPA shell. Import from the **thin subpath** so nav / DevTools stay out of the island entry:

```javascript
import { mountIsland } from '@jacare/core/island'
import Widget from './Widget.jcr'

const island = mountIsland('#widget', Widget, {
  props: { unit: 'metric' },
  shadow: true, // optional — isolate island CSS from the host page
})

island.update({ unit: 'imperial' }) // live props — no remount
island() // dispose
```

| Option | Default | Role |
|--------|---------|------|
| `props` | `{}` | Passed to compiled `mount` — plain values become live pulses |
| `live` | `true` | Wrap plain props as pulses; `false` = one-shot plain object |
| `shadow` | off | `true` / `'open'` / `'closed'` — mount inside a shadow root |
| `clear` | `true` | Remove host children (e.g. “Loading…”) before mount |
| `mark` | `'data-jacare-island'` | Attribute set on the host; pass `false` to skip |

Returns `IslandDispose`: call to tear down, or `.update(next)` to push prop values without remounting. Full guide: [island.md](island.md). Demos: static [`jacare-island`](../examples/jacare-island) · React [`jacare-island-react`](../examples/jacare-island-react) · Vue [`jacare-island-vue`](../examples/jacare-island-vue) · Angular [`jacare-island-angular`](../examples/jacare-island-angular).

---

## 15. DevTools

```javascript
import { connectJacareDevtools } from '@jacare/devtools'

let disposeDevtools = null
if (import.meta.env.DEV) {
  disposeDevtools = connectJacareDevtools()
}

// HMR — always dispose the overlay with nav.attach
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    disposeDevtools?.()
    disposeDevtools = null
  })
}
```

Panels (dev only — only when you call `connectJacareDevtools()`):

- **Pulse Graph** — signal dependency graph, **live values**, **source names** (`count` · `Counter.jcr:4`), **DOM highlight** on hover
- **Mesh** (tab) — `createBag` cells as `@cart/total`; shown only when bags exist; **↗ Pop out** / **Reset**
- **Scope** (tab) — `registerScope()` watch list; shown only when entries exist; **↗ Pop out** / **Reset**

Controls: `⚙` config · `◎` pick element · `−` minimize · `×` hide · **drag header** to move. Config lets you pick corners, clear highlight/selection, clear Scope, or reset layout. Preferences persist in `sessionStorage`.

```javascript
connectJacareDevtools({
  position: 'bottom-right',  // Pulse Graph
  scopePosition: 'bottom-left',
  meshPosition: 'top-left',  // when Mesh is popped out
  meshDetached: false,       // true = start Mesh as separate window
  scopeDetached: false,      // true = start Scope as separate window
  scope: true,
  mesh: true,
})
```

Zero runtime cost when DevTools are not connected (production should keep the import behind `import.meta.env.DEV`). The Vite plugin passes `debug: !isProduction`, so name/bind metadata is stripped from production builds.

### Pulse Graph nodes

Each node in the graph has:

| Field | Description |
|-------|-------------|
| `id` | Stable numeric id |
| `name` | Source variable name when known (`count`) |
| `file` / `line` | Declaration location |
| `kind` | `signal` · `computed` · `effect` |
| `value` | Last known value |
| `stale` | Derived node marked dirty |
| `subscribers` | Downstream dependency count |
| `disposed` | Effect cleaned up |

| Label | Example |
|-------|---------|
| Named | `count` · Counter.jcr:4 |
| Fallback | `Pulse #3` |

### Source names

In DEV the compiler rewrites declarations:

```javascript
const count = pulse(0, { name: 'count', file: '/src/Counter.jcr', line: 4 })
const total = derive(() => count() * 2, { name: 'total', file: '…', line: 12 })
```

You can also pass options manually, or rename later:

```javascript
import { pulse, namePulse } from '@jacare/core'

const count = pulse(0, { name: 'count' })
namePulse(count, 'cartCount', { file: 'Cart.jcr', line: 8 })
```

### DOM highlight

Bindings compiled in DEV also register `(pulse → DOM node)`:

```javascript
bindText(_text1, count)
devtoolsBind(count, _text1, { kind: 'text', file: '…', line: 28 })
```

| Action | Feedback |
|--------|----------|
| Hover node in Pulse Graph | Outline on bound DOM elements |
| Click `◎` (pick) | Click a page element → selects pulses that feed it |
| Pulse value update | List + value panel flash in the Pulse Graph (no DOM blink) |

Runtime helpers:

```javascript
import {
  highlightBinding,
  clearHighlight,
  flashDom,
  pickElement,
  getBindingsForPulse,
  getPulsesForElement,
  devtoolsBind,
} from '@jacare/core'

highlightBinding(pulseId)
const el = await pickElement()
```

See [Phase 6 — DevTools](phases/06-devtools.md).

### `why()` — causal chain (DEV)

Ask **why this UI looks like this**. Same `WhyChain` object in the console, overlay Why card, `ReactiveCycleError`, and `jacare why file:line`.

```javascript
import { why, whyLast, formatWhyChain } from '@jacare/core'

// After connectJacareDevtools() (or enableDevtools):
$why($0)            // selected DOM node
$why(count)         // pulse
$why('@cart/count') // mesh address named via namePulse
$why.last()         // last recorded write

console.log(formatWhyChain(why(el)))
```

| Surface | Gesture |
|---------|---------|
| Console | `$why` / `$why.last` (installed by the page hook) |
| Overlay | Click a State or Mesh value · pick element (`◎`) → Why card + Flash DOM |
| Errors | `ReactiveCycleError.why` / `.whyText` when DevTools are enabled |
| CLI | `jacare why src/Shop.jcr:12` — static Binding IR sites for that line |

Writes are ledgered only while DevTools are enabled (ring of 10 per pulse). Production builds do not install `$why` or the ledger.

---

## 16. Compiler API

Package: `@jacare/compiler`

```typescript
import { compile, parseModule, parseTemplate } from '@jacare/compiler'

const result = compile(source, {
  filename: 'Card.jcr',
  mode: 'client',       // 'client' | 'server' | 'full'
  cpw: true,            // inline pulse wiring (default false; Vite prod sets true)
  runtimeImport: '@jacare/core',
})

result.code          // generated JavaScript
result.template      // flattened HTML
result.scopedStyle   // scoped CSS string
result.styleLang     // e.g. 'scss' | null
result.map           // source map
```

### Pipeline

```
.jcr source
  → parseModule()     script + view HTML + style CSS
  → parseTemplate()   TemplateAST
  → Binding IR        BindingSource → leaf / flow / component ops → MountPlan
  → generate()        mount / render / resume (same MountPlan walk)
  → scopeCss()        [data-jacare-s] selectors
```

Client and SSR emit from the same lowered forest (`MountPlan`). Classification (`signal` / `prop` / `expr`, CPW eligibility, `#if` DCE) happens once in the IR — not re-decided per backend.

### Binding IR helpers

```typescript
import {
  compile,
  inspectTemplateBindings,
  lowerMountAst,
  parseModule,
  parseTemplate,
} from '@jacare/compiler'

const mod = parseModule(source, 'Card.jcr')
const ast = parseTemplate(mod.viewHtml!, { filename: 'Card.jcr' })

// Compact sites for tooling (kind · label · mode · sourceKind)
inspectTemplateBindings(ast)

// Structural plan shared by client + SSR emit
lowerMountAst(ast, { signals: new Set(['count']), cpw: false })
```

### Standalone compile

```bash
npx jacare-compile src/app.jcr dist/app.js
jacare compile src/app.jcr --watch
jacare check
jacare check --bindings   # also print IR binding sites per file
```

### Pulse analysis

`jacare check --bindings` lists every lowered site (`text`, `attr`, `class`, `model`, `if`, `list`, …) with mode and source kind. Suboptimal-pattern warnings (e.g. `${count()}` where `${count}` is enough) remain planned; today the compiler silently picks the best binding and `--bindings` exposes the decision.

See [Phase 2 — Compiler](phases/02-compiler.md#binding-ir).

---

## 17. CLI

Package: [`@jacare/cli`](https://www.npmjs.com/package/@jacare/cli). Full create / run / build walkthrough: [language-reference.md §9](language-reference.md#9-create-run-and-build) · [CLI README](../packages/cli/README.md) · Lab **`/language`** and **`/tooling`**.

```bash
npm install -g @jacare/cli
# or: npm create jacare@latest my-app
```

### Create

```bash
jacare new my-app
jacare new my-shop --template=todo
# templates: minimal | nav | todo | vite-minimal | vite-nav | vite-todo

npm create jacare@latest my-app
cd my-app && npm install
```

### Run (dev)

```bash
jacare dev
jacare dev --port=4000 --open=false
# vite templates: npm run dev
```

### Build

```bash
jacare build
# → dist/
# vite templates: npm run build && npm run preview
```

### Compile & check

| Command | Description |
|---------|-------------|
| `jacare compile <file> [out] [--watch]` | Compile one `.jcr` |
| `jacare check` | Compile-check all `.jcr` (contracts + Mesh `links` vs published bags). Errors include a source snippet |
| `jacare check --bindings` | Same + IR binding sites per file |
| `jacare check --routes` | Also verify static `jacare-go="/…"` targets against `createNav` screens |
| `jacare check --no-style` | Skip soft style hints (redundant `${() => …}`) |
| `jacare check --strict-style` | Fail when style warnings are present |
| `jacare bake` | Static HTML per route → `dist-bake/**/index.html` (needs `bake.routes` in config) |

```bash
jacare compile src/app.jcr --watch
jacare check --bindings
jacare check --routes
jacare bake
```

### `jacare.config.js`

```javascript
export default {
  title: 'My App',
  port: 3000,
  base: '/',   // e.g. '/my-repo/' for GitHub Pages
  bake: {
    routes: {
      '/': './src/pages/home.jcr',
      '/about': './src/pages/about.jcr',
    },
  },
}
```

Typical scripts:

```json
{
  "scripts": {
    "dev": "jacare dev",
    "build": "jacare build",
    "check": "jacare check"
  }
}
```

---

## 18. Vite plugin

Package: [`@jacare/vite-plugin`](https://www.npmjs.com/package/@jacare/vite-plugin)

```javascript
// vite.config.js
import { createJacareViteConfig } from '@jacare/vite-plugin'
import jacareConfig from './jacare.config.js'

export default createJacareViteConfig(jacareConfig)
```

### Options

```javascript
import { jacare } from '@jacare/vite-plugin'

export default {
  plugins: [
    jacare({
      emit: 'auto',           // 'auto' | 'client' | 'server' | 'full'
      cpw: 'auto',            // 'auto' | true | false — prod client builds use CPW
      inspect: true,            // write compiled output to .jacare/compiled/
      runtimeImport: '@jacare/core',
    }),
  ],
}
```

### TypeScript

Jacaré is **JS-first**. Optional TypeScript support:

1. **Sibling logic** — `counter.jcr.ts` next to `counter.jcr` (view stays clean; compiler merges + strips types)
2. **Pragma** — `// @jacare-ts` at the top of a `.jcr` script region
3. **Normal Vite `.ts` imports** — `import { cart } from './cart.ts'` from any `.jcr`
4. **Module typings** — `jacare.d.ts` for `import … from '*.jcr'`

```ts
// counter.jcr.ts
import { pulse } from '@jacare/core'
export const count = pulse(0)
export function increment(): void {
  count.set(count() + 1)
}
```

```js
// counter.jcr
export <view>
  <button type="button" on-click={increment}>${count}</button>
</view>
```

```js
// @jacare-ts
import { pulse } from '@jacare/core'
const n: number = 1
const value = pulse(n)
export <view>
  <p>${value}</p>
</view>
```

```typescript
// jacare.d.ts
declare module '*.jcr' {
  import type { Cleanup } from '@jacare/core'
  export function mount(target: ParentNode, props?: Record<string, unknown>): Cleanup
  export function render(props?: Record<string, unknown>): { html: string; state: unknown }
  export function resume(target: ParentNode, state: unknown, props?: Record<string, unknown>): Cleanup
  const _default: typeof mount
  export default _default
}
```

Full detail: [syntax.md § TypeScript](syntax.md#typescript).

---

## Examples in this repository

### Featured tutorial

| | |
|---|---|
| **[Jacaré Lab](https://jacarejs.github.io/core/lab/)** | Full interactive API tutorial — live demos + View code for every section |
| Path | `examples/jacare-lab` |
| Run | `yarn lab:dev` |

### Other demos

| Example | Path | Highlights |
|---------|------|------------|
| **Todo** | `examples/jacare-todo` | Nav, forms, Shop (`createBag`), tutorial, lifecycle |
| **Showcase** | `examples/jacare-showcase` | CPW, `style---`, components, slots, cart |
| **Scale BMI** | `examples/jacare-bmi` | Live gauge, metric/imperial, `derive` + range inputs |
| **Island** | `examples/jacare-island` | Static host page + `mountIsland` (light + shadow) |
| **Island × React** | `examples/jacare-island-react` | React host + `useEffect` dispose |
| **Island × Vue** | `examples/jacare-island-vue` | Vue 3 host + Composition API dispose |
| **Island × Angular** | `examples/jacare-island-angular` | Angular host + `effect`/`onCleanup` dispose |

```bash
yarn lab:dev        # Jacaré Lab (tutorial) — http://localhost:3003
yarn example:dev    # todo app
yarn showcase:dev   # showcase
yarn bmi:dev        # Scale BMI
yarn island:dev     # Island embed demo — http://localhost:3006
yarn island-react:dev     # Island × React — http://localhost:3007
yarn island-vue:dev       # Island × Vue — http://localhost:3008
yarn island-angular:dev   # Island × Angular — http://localhost:3009
```

Live demos: [Lab](https://jacarejs.github.io/core/lab/) · [Todo](https://jacarejs.github.io/core/todo/) · [Showcase](https://jacarejs.github.io/core/showcase/) · [BMI](https://jacarejs.github.io/core/bmi/) · [Island](https://jacarejs.github.io/core/island/) · [Island React](https://jacarejs.github.io/core/island-react/) · [Island Vue](https://jacarejs.github.io/core/island-vue/) · [Island Angular](https://jacarejs.github.io/core/island-angular/)

---

## 19. Testing

Jacaré apps and packages are tested with **Vitest** and **happy-dom**.

| Approach | When to use |
|----------|-------------|
| Runtime unit tests | Signals, bindings, nav, forms without compiling templates |
| Compile + mount | Full `.jcr` integration — compile source, call `mount(root)` |
| Compiler assertions | Verify generated `bindText` / `bindModel` / `branch` output |
| DevTools registry | `enableDevtools()` + `getPulseGraph()` in tests |

```bash
yarn test          # monorepo — 404 tests
```

Full guide: [testing.md](testing.md)

### `@jacare/testing` (planned)

A dedicated package will provide `render()`, query helpers, and `cleanup()` around the compile-and-mount flow. Until it ships, use the patterns in [testing.md](testing.md).

---

## 20. Import catalog — everything you can import

Live index with the same examples: **[`/helpers`](https://jacarejs.github.io/core/lab/#/helpers)** (filterable). Syntax deep-dive: [language-reference.md](language-reference.md).

### How to read this section

Each symbol has: **import line**, one-line role, and a **simple English example**.

Compiler-emitted helpers (`bindText`, `branch`, …) are still public — you rarely import them by hand; write `.jcr` syntax instead.

---

### 20.1 `@jacare/core` — reactivity

```javascript
import {
  pulse,
  signal,
  derive,
  computed,
  effect,
  watch,
  batch,
  untrack,
  enablePatience,
  flushSync,
  disablePatience,
  isPatienceEnabled,
  runAsLane,
  ReactiveCycleError,
} from '@jacare/core'
```

Aliases: `pulse` ≡ `signal`, `derive` ≡ `computed`, `watch` ≡ `effect`. Prefer **pulse / derive / watch** in new code. Details: [§3](#3-reactivity).

**`pulse`**

```javascript
import { pulse } from '@jacare/core'

const count = pulse(0)
count()                      // → 0
count.set(1)                 // → 1
count.update(n => n + 1)     // → 2
```

**`signal`** (alias of `pulse`)

```javascript
import { signal } from '@jacare/core'

const open = signal(false)
open()
open.set(true)
```

**`derive`**

```javascript
import { pulse, derive } from '@jacare/core'

const n = pulse(2)
const doubled = derive(() => n() * 2)
doubled()  // → 4
// optional when creating/destroying derives dynamically:
doubled.dispose()
```

**`computed`** (alias of `derive`)

```javascript
import { pulse, computed } from '@jacare/core'

const price = pulse(10)
const tax = computed(() => price() * 0.1)
tax.dispose()  // unsubscribe + drop DevTools node when done
```

**`effect`**

```javascript
import { pulse, effect } from '@jacare/core'

const n = pulse(0)
const { dispose } = effect(() => {
  console.log('n is', n())
})
// later: dispose()
```

If the callback throws, dependencies are cleared so the next `set` does not re-run the failed effect. Pass `onError` to handle the error without rethrowing:

```javascript
effect(
  () => {
    if (!ready()) throw new Error('not ready')
  },
  { onError: (err) => console.error(err) },
)
```

**`watch`** (alias of `effect`)

```javascript
import { pulse, watch } from '@jacare/core'

const title = pulse('Hi')
watch(() => {
  document.title = title()
})
```

**`batch`**

```javascript
import { pulse, batch, effect } from '@jacare/core'

const a = pulse(0)
const b = pulse(0)
effect(() => console.log(a() + b()))

batch(() => {
  a.set(1)
  b.set(2)
})  // effect runs once → 3
```

**`enablePatience`**

```javascript
import { enablePatience } from '@jacare/core'

enablePatience()
// writes outside batch coalesce into one microtask flush
```

**`flushSync`**

```javascript
import { flushSync } from '@jacare/core'

count.set(1)
flushSync()  // drain pending now (tests / escape hatch)
```

**`disablePatience`**

```javascript
import { disablePatience } from '@jacare/core'

disablePatience()  // flush pending + restore sync default
```

**`isPatienceEnabled`**

```javascript
import { isPatienceEnabled, enablePatience } from '@jacare/core'

enablePatience()
isPatienceEnabled()  // → true
```

**`runAsLane`**

```javascript
import { runAsLane } from '@jacare/core'

runAsLane('idle', () => background.set(1))
// runtime/tooling only — apps should not pick lanes
```

Default schedule stays **synchronous**. Prefer `batch` / `ripple` for grouped writes; Patience is an opt-in safety net for bursts (with internal input → default → idle lanes). Lab demo: [`/reactivity`](https://jacarejs.github.io/core/lab/#/reactivity).

**`untrack`**

```javascript
import { pulse, effect, untrack } from '@jacare/core'

const a = pulse(1)
const b = pulse(2)
effect(() => {
  console.log(a(), untrack(() => b()))
  // only a() triggers re-runs
})
```

**`ReactiveCycleError`**

```javascript
import { pulse, effect, ReactiveCycleError } from '@jacare/core'

try {
  save()
} catch (error) {
  if (error instanceof ReactiveCycleError) reportCycle(error.depth)
  else throw error
}
```

Thrown when synchronous updates cascade past 200 nested levels — see [§3 Step 6](#step-6--writing-inside-an-effect).

---

### 20.2 `@jacare/core` — Pulse bags (Mesh)

```javascript
import { createBag, getBag, listBags, ripple } from '@jacare/core'
```

Details: [§3b](#3b-pulse-bags-shared-state).

**`createBag`**

```javascript
import { createBag, pulse } from '@jacare/core'

export const cart = createBag('cart', () => ({
  count: pulse(0),
  total: pulse(0),
}))

cart.count.set(3)
```

**`getBag`**

```javascript
import { getBag } from '@jacare/core'

const cart = getBag('cart')
cart?.count()
```

**`listBags`**

```javascript
import { listBags } from '@jacare/core'

listBags()  // → ['cart', 'theme', …]
```

**`ripple`**

```javascript
import { ripple } from '@jacare/core'
import { cart } from './bags.js'

ripple(() => {
  cart.items.set([])
  // related bag writes flush as one mesh notification wave
})
```

Signature is `ripple(fn)` — not `ripple(port, fn)`. Same engine as `batch`; Mesh DevTools records which cells changed in that wave.
**`bag.snap` / `hydrate` / `reset`** (methods on a bag instance)

```javascript
const data = cart.snap()
localStorage.setItem('cart', JSON.stringify(data))

cart.hydrate(JSON.parse(localStorage.getItem('cart')))
cart.reset()
```

**Template Mesh address** `` ${@bag/key} ``

```javascript
<span>Items: ${@cart/count}</span>
<button on-click=${() => cart.count.update(n => n + 1)}>Add</button>
```

---

### 20.3 `@jacare/core` — DOM bindings (*usually emitted*)

You write `.jcr` syntax; the compiler imports `bindText`, `bindAttribute`, `bindClass`, `bindStyleVar`, `bindModel`, … for you. Details: [§5](#5-dom-bindings).

**`bindText`** ← `${expr}`

```javascript
<span>${count}</span>
```

**`bindAttribute`** ← `:attr=${expr}`

```javascript
<a :href=${url} :title=${label}>Open</a>
```

**`bindClass`** ← `class-name=${bool}`

```javascript
<div class-open=${open} class-busy=${loading}>…</div>
```

**`bindStyleVar`** ← `style---name=${expr}`

```javascript
<div style---pct=${pct}>…</div>
/* CSS: width: calc(var(--pct) * 1%) */
```

**`bindModel`** ← `bind-value` / `bind-checked`

```javascript
<input bind-value=${name} />
<input type="checkbox" bind-checked=${ok} />
```

---

### 20.4 `@jacare/core` — control flow & slots (*emitted*)

**`branch` / `showIf`** ← `#if` / `#case` — [§7](#7-control-flow--if)

```javascript
#if loading()
  <p>Loading…</p>
#elif error()
  <p>Error</p>
#else
  <p>Ready</p>
#end
```

**`reconcileKeyedList`** ← `#for` — [§8](#8-control-flow--for)

```javascript
#for items() as item (item.id)
  <li>${item.name}</li>
#end
```

**`mountSlot`** ← `<slot>` — [§9](#9-components-and-slots)

```javascript
<!-- parent -->
<Card>
  <slot name="title">Hello</slot>
  <p>Body</p>
</Card>

<!-- Card.jcr -->
<header><slot name="title" /></header>
<slot />
```

---

### 20.5 `@jacare/core` — navigation

```javascript
import {
  createNav, lazy, screen,
  createRoute, getRouteParam, getRouteSearch, routeHref, routeParam, routeSearch,
  setNavTitle, getNavTitle,
} from '@jacare/core'
```

Full guide + use cases: [§11](#11-navigation). Live: [Lab `/nav`](https://jacarejs.github.io/core/lab/#/nav).

**`createNav` + `lazy` + `screen`**

```javascript
import { createNav, lazy, screen } from '@jacare/core'
import Shell from './Shell.jcr'
import Home from './Home.jcr'

export const nav = createNav({
  layout: Shell,
  screens: {
    '/': { use: screen(Home), title: 'Home' },
    '/about': { use: lazy(() => import('./About.jcr')), title: 'About' },
    '/item/:id': {
      use: lazy(() => import('./Item.jcr')),
      title: (ctx) => `Item · ${ctx.params.id}`,
    },
  },
  missing: NotFound,
  beforeGo(to) {
    if (to.path.startsWith('/admin') && !authed()) return '/login'
  },
})
```

**`nav.attach` / `go` / `swap` / `warm` / `undo` / `where`**

```javascript
nav.attach(document.getElementById('app'))
nav.go('/about')
nav.go('/settings', { focus: true })
nav.swap('/about?tab=bio')
nav.warm('/cart')
nav.undo()
nav.where() // { path, params, search, hash }
```

**`createRoute(nav.where)`** — reactive reads in screens

```javascript
import { createRoute } from '@jacare/core'
import { nav } from './nav.js'

export const route = createRoute(nav.where)

route.path()
route.param('id')()
route.search('q')()
```

**`${@route/id}` / `getRouteParam`** · **`${@search/q}` / `getRouteSearch`** — template sugar (nav must be attached)

```html
<p>${@route/id}</p>
<p>${@search/q}</p>
```

```javascript
import { getRouteParam, getRouteSearch } from '@jacare/core'
const id = getRouteParam('id')
const q = getRouteSearch('q')
id()
q()
```

**`routeParam` / `routeSearch`** — one-shot reads from a `NavContext`

```javascript
import { routeParam, routeSearch } from '@jacare/core'

title: (ctx) => `Item · ${routeParam(ctx, 'id') ?? '…'}`
routeSearch(ctx, 'q')
```

**`routeHref(pattern, params?, search?)`**

```javascript
import { routeHref } from '@jacare/core'

routeHref('/item/:id', { id: '7' })                 // → '/item/7'
routeHref('/about', {}, { tab: 'feedback' })        // → '/about?tab=feedback'
routeHref('/item/:id', { id: '7' }, { tab: 'specs' }) // → '/item/7?tab=specs'
routeHref('/a/:idea/:id', { idea: 'x', id: '1' })   // → '/a/x/1'
routeHref('/files/:path*', { path: 'a/b' })          // → '/files/a/b'
```

**`setNavTitle` / `getNavTitle`**

```javascript
import { setNavTitle, getNavTitle, effect } from '@jacare/core'

effect(() => {
  setNavTitle(`Cart · ${count()}`)
})
getNavTitle()
```

**Template attrs** `jacare-frame` / `jacare-go` / `jacare-here`

```javascript
<main jacare-frame></main>
<a jacare-go="/about" href="/about">About</a>
```

---

### 20.6 `@jacare/core` — forms

**`createForm`** — [§12](#12-forms)

```javascript
import { createForm } from '@jacare/core'

const form = createForm({
  email: {
    value: '',
    validate: (v) => (v.includes('@') ? undefined : 'Invalid email'),
  },
})

<form on-submit=${form.handleSubmit((values) => console.log(values))}>
  <input bind-value=${form.fields.email} />
  <span>${form.fields.email.error()}</span>
</form>
```

---

### 20.7 `@jacare/core` — lifecycle & Scope

**`createLifecycle`** — [§13](#13-lifecycle-and-scope)

```javascript
import { createLifecycle } from '@jacare/core'

export const lifecycle = createLifecycle({
  onMount() { console.log('mounted') },
  onActivate() { console.log('visible') },
  onDeactivate() { console.log('hidden') },
  onUnmount() { console.log('gone') },
})
```

**`registerScope`**

```javascript
import { createLifecycle, registerScope } from '@jacare/core'

export const lifecycle = createLifecycle({
  onActivate() {
    return registerScope('draft', 'Draft', () => draft())
  },
})
```

---

### 20.8 `@jacare/core` — SSR helpers

```javascript
import { renderToString, renderToStream, resumeBindings, escapeHtml } from '@jacare/core'
```

Details: [§14](#14-ssr-and-hydration). Prefer `mount` / `render` / `resume` from the **`.jcr` module**.

**`renderToString`**

```javascript
import { renderToString } from '@jacare/core'
import { render } from './Page.jcr'

const html = renderToString(render, { title: 'Hi' })
```

**`renderToStream`**

```javascript
import { renderToStream } from '@jacare/core'
import { render } from './Page.jcr'

for await (const chunk of renderToStream(render)) {
  res.write(chunk)
}
```

**`resumeBindings`** (low-level, **text only**)

```javascript
import { resumeBindings } from '@jacare/core'

resumeBindings(rootEl, state)
// Prefer resume() from the .jcr module in apps.
// Does not restore class-*, dynamic attrs, style vars, or models.
```

**`escapeHtml`**

```javascript
import { escapeHtml } from '@jacare/core'

escapeHtml(`"Jacaré's"`)  // → '&quot;Jacaré&#39;s&quot;'
```

Escapes `& < > " '` for HTML text and double-quoted attributes.

**`safeUrl`**

```javascript
import { safeUrl } from '@jacare/core'

safeUrl(userHref)  // blocks javascript: / vbscript: / non-image data:
```
---

### 20.8b `@jacare/core/island` — Island mount kit

```javascript
import { mountIsland } from '@jacare/core/island'
import Widget from './Widget.jcr'

mountIsland('#slot', Widget, { props: { start: 2 }, shadow: true })
```

Thin entry for embedding a compiled `.jcr` into a host page. See [§14b](#14b-island-mount-kit) and [island.md](island.md).

---

### 20.9 `@jacare/core` — DevTools hooks (core)

Apps normally call **`connectJacareDevtools`** from `@jacare/devtools`. Low-level helpers: [§15](#15-devtools).

**`enableDevtools` / `disableDevtools`**

```javascript
import { enableDevtools, disableDevtools, isDevtoolsEnabled } from '@jacare/core'

enableDevtools()
// …
disableDevtools() // called automatically when connectJacareDevtools() dispose runs
```

**`why` / `whyLast` / `formatWhyChain`** — [§15 why()](#why--causal-chain-dev)

```javascript
import { why, whyLast, formatWhyChain } from '@jacare/core'

const chain = why(document.querySelector('.badge'))
console.log(formatWhyChain(chain))
whyLast()
```

**`namePulse`**

```javascript
import { pulse, namePulse } from '@jacare/core'

const count = pulse(0)
namePulse(count, 'count')
```

**`getPulseGraph`**

```javascript
import { getPulseGraph } from '@jacare/core'

const graph = getPulseGraph()
console.log(graph.pulses)
```

**DevTools / internal-ish** — exported for overlays, tests, and the compiler emit path. Prefer `@jacare/devtools` / Lab UI in apps; treat these as unstable unless documented above:

| Symbol | Role |
|--------|------|
| `beginDevtoolsPage` / `flushPulseGraph` | Page-scoped Pulse Graph (nav + overlay) |
| `registerBinding` / `resolvePulseId` / `setPulseValue` | Binding ↔ cell wiring for DevTools |
| `getWrites` / `startMeshPulse` | Write ledger / Mesh ripple probes |
| `applyScreenTitle` | Title helper used by `createNav` |
| `resetBagRegistry` | Tests only — clear published bags |

---

### 20.10 `@jacare/devtools`

**`connectJacareDevtools`** — [§15](#15-devtools)

```javascript
import { connectJacareDevtools } from '@jacare/devtools'

const stop = connectJacareDevtools({
  position: 'bottom-right',
  scope: true,
  mesh: true,
})
// stop() removes the overlay
```

Keep behind `import.meta.env.DEV` or a Lab toggle in production builds.

---

### 20.11 `@jacare/compiler` (tooling / tests)

```javascript
import {
  compile, parseModule, parseTemplate,
  inspectTemplateBindings, lowerMountAst,
} from '@jacare/compiler'
```

Day-to-day apps use the Vite plugin / CLI — not `compile()` in the browser (except Lab). Details: [§16](#16-compiler-api).

**`compile`**

```javascript
import { compile } from '@jacare/compiler'

const { code } = compile(source, {
  filename: 'Page.jcr',
  mode: 'module',
})
```

**`parseModule` / `parseTemplate`**

```javascript
import { parseModule } from '@jacare/compiler'

const ast = parseModule(source, 'Page.jcr')
```

**`inspectTemplateBindings`**

```javascript
import { inspectTemplateBindings } from '@jacare/compiler'

const sites = inspectTemplateBindings(source, 'Page.jcr')
console.log(sites)
```

**`lowerMountAst`**

```javascript
import { parseTemplate, lowerMountAst } from '@jacare/compiler'

const ast = parseTemplate(viewSource)
const plan = lowerMountAst(ast)
```

---

### 20.12 `@jacare/vite-plugin`

Details: [§18](#18-vite-plugin).

**`jacare`**

```javascript
import { defineConfig } from 'vite'
import jacare from '@jacare/vite-plugin'

export default defineConfig({
  plugins: [jacare()],
})
```

**`createJacareViteConfig`**

```javascript
import { createJacareViteConfig } from '@jacare/vite-plugin'

export default createJacareViteConfig({
  title: 'My App',
})
```

---

### 20.13 `@jacare/meta`

Browser-safe entry (`@jacare/meta`) exports app helpers. Node/Vite APIs live under `@jacare/meta/vite`.

**`jacareMeta`**

```javascript
import { jacareMeta } from '@jacare/meta/vite'

plugins: [jacareMeta({ pagesDir: 'src/pages' })]
```

**`discoverRoutes`**

```javascript
import { discoverRoutes } from '@jacare/meta/vite'

const routes = discoverRoutes({ pagesDir: 'src/pages' })
// → [{ path: '/', file: '…' }, …]
```

**`createJacareApp`**

Runtime helper that wraps `createNav` when you already have a `screens` map. It does **not** scan `pagesDir` at runtime (browser cannot turn file paths into `import()` maps).

```javascript
import { createJacareApp } from '@jacare/meta'

const app = createJacareApp({
  layout: Shell,
  screens: {
    '/': Home,
    '/about': About,
  },
})
app.attach(document.getElementById('app'))
```

For file-based routes use `jacareMeta()` + `createJacareAppFromRoutes({ routeLoaders })` with `virtual:jacare-routes` (see above). `pagesDir` / `routes` on the config object are for `defineJacareConfig` / tooling metadata only.

---

### 20.14 Compiled `.jcr` module exports

Every `.jcr` file exports (import the **file**, not `@jacare/core`):

**`mount`**

```javascript
import { mount } from './Counter.jcr'

const dispose = mount(document.getElementById('app'), { start: 0 })
// later: dispose()
```

**`render`**

```javascript
import { render } from './Page.jcr'

const { html, state } = render({ title: 'Hi' })
```

**`resume`**

```javascript
import { resume } from './Page.jcr'

resume(document.getElementById('app'), window.__STATE__)
```

---

### 20.15 CLI & create (not JS imports)

```bash
npm create jacare@latest my-app
jacare new my-app --template=todo
jacare dev
jacare build
jacare check --bindings
```

See [§17 CLI](#17-cli).

---

### 20.16 Language / template surface (not package imports)

**`export <view>`**

```javascript
import { pulse } from '@jacare/core'

const count = pulse(0)

export <view>
  <button on-click=${() => count.update(n => n + 1)}>
    ${count}
  </button>
</view>
```

**`export <style>`**

```javascript
export <style>
  button { color: green; }
</style>
```

**`export <contract>`**

```javascript
export <contract>
  props: { title: string }
</contract>
```

**Events** `on-*`

```javascript
<button on-click=${() => count.update(n => n + 1)}>Click</button>
```

**`<debug>`** (stripped in prod)

```javascript
<debug count=${count} cart=${cart}></debug>
<!-- or: <debug>${count()}</debug> -->
```

---

### 20.17 Quick “what should I import?” cheat sheet

| I want… | Import |
|---------|--------|
| State in a page | `pulse`, `derive`, `effect` / `watch`, `batch` (and opt-in `enablePatience` / `flushSync`) from `@jacare/core` |
| Shared cart / theme | `createBag`, `getBag`, `ripple` |
| Router | `createNav`, `lazy`, `createRoute`, `getRouteParam`, `getRouteSearch`, `setNavTitle` |
| Form | `createForm` (incl. `dispose`, destructurable `handleSubmit`) |
| Safe URL | `safeUrl` |
| Screen hooks + DevTools Scope | `createLifecycle`, `registerScope` |
| Overlay UI | `connectJacareDevtools` from `@jacare/devtools` |
| SSR string | `render` from `.jcr` + `renderToString` from core |
| Embed in a static/host page | `mountIsland` from `@jacare/core/island` |
| Vite | `jacare` from `@jacare/vite-plugin` |
| Template text/attrs/lists | Write `.jcr` syntax — compiler emits binds |

**Lab:** filterable catalog with the same examples → [`/helpers`](https://jacarejs.github.io/core/lab/#/helpers).

---

## Packages on npm

| Package | Link |
|---------|------|
| `@jacare/core` | https://www.npmjs.com/package/@jacare/core |
| `@jacare/compiler` | https://www.npmjs.com/package/@jacare/compiler |
| `@jacare/vite-plugin` | https://www.npmjs.com/package/@jacare/vite-plugin |
| `@jacare/cli` | https://www.npmjs.com/package/@jacare/cli |
| `@jacare/devtools` | https://www.npmjs.com/package/@jacare/devtools |
| `@jacare/meta` | https://www.npmjs.com/package/@jacare/meta |
| `create-jacare` | https://www.npmjs.com/package/create-jacare |

```bash
npm install -g @jacare/cli
npm install @jacare/core
npm install -D @jacare/vite-plugin vite
```
