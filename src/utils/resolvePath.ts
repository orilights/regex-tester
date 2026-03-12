export function resolvePath(obj: unknown, path: string): string {
  if (!path) {
    return typeof obj === 'string' ? obj : JSON.stringify(obj)
  }
  const keys = path.split('.')
  let current: unknown = obj
  for (const key of keys) {
    if (current == null || typeof current !== 'object') return ''
    current = (current as Record<string, unknown>)[key]
  }
  if (current == null) return ''
  return typeof current === 'string' ? current : JSON.stringify(current)
}
