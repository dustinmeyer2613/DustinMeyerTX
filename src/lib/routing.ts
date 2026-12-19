export type AppView = 'home' | 'privacy'

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '') || ''

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '') || '/'
  if (BASE_PATH && (trimmed === BASE_PATH || trimmed.startsWith(`${BASE_PATH}/`))) {
    const withoutBase = trimmed.slice(BASE_PATH.length)
    return withoutBase || '/'
  }
  return trimmed
}

export function getViewFromLocation(
  location: Pick<Location, 'pathname' | 'hash'> = window.location,
): AppView {
  const hash = location.hash.replace(/^#/, '')
  if (hash === '/privacy' || hash === 'privacy') {
    return 'privacy'
  }

  const path = normalizePath(location.pathname)
  if (path === '/privacy' || path.endsWith('/privacy')) {
    return 'privacy'
  }

  return 'home'
}

export function privacyHref(): string {
  return '#/privacy'
}

export function homeHref(): string {
  return '#/'
}
