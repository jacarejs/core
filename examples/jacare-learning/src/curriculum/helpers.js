/** Pick localized string from `{ en, 'pt-BR', es }` or plain string. */
export function tx(value, locale = 'en') {
  if (value == null) return ''
  if (typeof value === 'string') return value
  return value[locale] ?? value.en ?? value['pt-BR'] ?? value.es ?? ''
}

export function L(en, pt, es) {
  return { en, 'pt-BR': pt, es }
}

export function q(prompt, choices, answer) {
  return {
    prompt,
    choices: choices.map(([id, label]) => ({ id, label })),
    answer,
  }
}
