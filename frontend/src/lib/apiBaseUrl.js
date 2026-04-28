const LOCALHOST_HOSTNAMES = new Set(['localhost', '127.0.0.1', '::1'])

function isLocalhostUrl(value) {
  try {
    const resolved = new URL(value, window.location.origin)
    return LOCALHOST_HOSTNAMES.has(resolved.hostname)
  } catch {
    return /localhost|127\.0\.0\.1|::1/.test(value)
  }
}

export function getApiBaseUrl() {
  const configured = import.meta.env.VITE_API_URL?.trim()
  if (!configured) return ''

  if (typeof window !== 'undefined' && !LOCALHOST_HOSTNAMES.has(window.location.hostname) && isLocalhostUrl(configured)) {
    return ''
  }

  return configured.replace(/\/$/, '')
}

export function withApiBase(pathname) {
  const baseUrl = getApiBaseUrl()
  return baseUrl ? `${baseUrl}${pathname}` : pathname
}