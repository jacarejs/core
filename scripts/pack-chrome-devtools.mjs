#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync, copyFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const extDir = join(root, 'extensions', 'chrome-devtools')
const outDir = join(extDir, 'dist')
const stageDir = join(outDir, 'stage')
const zipPath = join(outDir, 'jacare-devtools.zip')

/** Allowlist only — never pack by blacklist (V-11 / #99). */
const ALLOWLIST = [
  'manifest.json',
  'background.js',
  'content-script.js',
  'page-hook.js',
  'devtools.html',
  'devtools.js',
  'panel.html',
  'panel.js',
  'panel.css',
  'icons/icon16.png',
  'icons/icon32.png',
  'icons/icon48.png',
  'icons/icon128.png',
]

if (!existsSync(join(extDir, 'manifest.json'))) {
  console.error('Missing extensions/chrome-devtools/manifest.json')
  process.exit(1)
}

mkdirSync(outDir, { recursive: true })
rmSync(zipPath, { force: true })
rmSync(stageDir, { recursive: true, force: true })
mkdirSync(stageDir, { recursive: true })
mkdirSync(join(stageDir, 'icons'), { recursive: true })

for (const rel of ALLOWLIST) {
  const src = join(extDir, rel)
  if (!existsSync(src)) {
    console.error(`Missing required pack file: ${rel}`)
    process.exit(1)
  }
  copyFileSync(src, join(stageDir, rel))
}

const manifest = JSON.parse(readFileSync(join(extDir, 'manifest.json'), 'utf8'))
const version = manifest.version
writeFileSync(join(outDir, 'version.txt'), `${version}\n`)

try {
  execFileSync('zip', ['-r', zipPath, '.'], { cwd: stageDir, stdio: 'inherit' })
} catch {
  console.error('zip CLI failed — install zip or run from macOS/Linux CI')
  process.exit(1)
}

rmSync(stageDir, { recursive: true, force: true })

console.log(`Packed ${manifest.name} v${version}`)
console.log(`→ ${zipPath}`)
console.log('Load unpacked: chrome://extensions → Developer mode → Load unpacked → extensions/chrome-devtools')
