const DANGEROUS_SCHEME_RE = /^\s*(?:javascript|vbscript):/i
const DATA_SCHEME_RE = /^\s*data:/i
const DATA_IMAGE_RE = /^\s*data:image\//i

/**
 * Sanitize a URL for use in `href` / `src` / `action`.
 * Blocks `javascript:`, `vbscript:`, and non-image `data:` schemes.
 * Relative paths, http(s), mailto, tel, and `data:image/*` pass through.
 * Returns `''` when the value is empty or blocked — never throws.
 */
export function safeUrl(value: string | number | null | undefined): string {
  if (value == null) return ''
  const text = String(value).trim()
  if (!text) return ''
  if (DANGEROUS_SCHEME_RE.test(text)) return ''
  if (DATA_SCHEME_RE.test(text) && !DATA_IMAGE_RE.test(text)) return ''
  return text
}
