export function interpolate(template, vars) {
  if (!vars || typeof template !== 'string') return template
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    vars[key] !== undefined ? String(vars[key]) : `{${key}}`,
  )
}

/** Resolve dotted paths like "home.hero.title" or return nested value. */
export function getMessage(dict, path) {
  if (!path) return undefined
  if (Object.prototype.hasOwnProperty.call(dict, path) && typeof dict[path] === 'string') {
    return dict[path]
  }
  return path.split('.').reduce((obj, key) => (obj == null ? undefined : obj[key]), dict)
}
