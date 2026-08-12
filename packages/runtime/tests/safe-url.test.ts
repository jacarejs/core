import { describe, expect, it } from 'vitest'
import { safeUrl } from '../src/dom/safe-url.js'

describe('safeUrl', () => {
  it('allows relative and http(s) urls', () => {
    expect(safeUrl('/about')).toBe('/about')
    expect(safeUrl('https://example.com/a')).toBe('https://example.com/a')
    expect(safeUrl('mailto:hi@example.com')).toBe('mailto:hi@example.com')
  })

  it('blocks javascript and vbscript', () => {
    expect(safeUrl('javascript:alert(1)')).toBe('')
    expect(safeUrl('  JavaScript:alert(1)')).toBe('')
    expect(safeUrl('vbscript:msgbox(1)')).toBe('')
  })

  it('allows data:image but blocks other data schemes', () => {
    expect(safeUrl('data:image/png;base64,aaa')).toBe('data:image/png;base64,aaa')
    expect(safeUrl('data:text/html,<script>')).toBe('')
  })

  it('returns empty for nullish', () => {
    expect(safeUrl(null)).toBe('')
    expect(safeUrl(undefined)).toBe('')
    expect(safeUrl('   ')).toBe('')
  })
})
