import { describe, expect, it } from 'vitest'
import { bakeFilePath } from '../src/bake-cmd.js'

describe('bakeFilePath', () => {
  it('maps / to index.html', () => {
    expect(bakeFilePath('dist', '/')).toBe('dist/index.html')
    expect(bakeFilePath('dist', '')).toBe('dist/index.html')
  })

  it('maps nested routes to folders', () => {
    expect(bakeFilePath('dist', '/about')).toBe('dist/about/index.html')
    expect(bakeFilePath('dist', '/docs/intro/')).toBe('dist/docs/intro/index.html')
  })
})
