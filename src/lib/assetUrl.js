export function assetUrl(path, baseUrl = import.meta.env.BASE_URL || '/') {
  if (!path) return path
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) {
    return path
  }
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
  const cleanPath = path.startsWith('/') ? path.slice(1) : path
  return `${normalizedBase}${cleanPath}`
}
