export type AppView = 'home' | 'privacy'

export function getViewFromLocation(
  location: Pick<Location, 'pathname' | 'hash'> = window.location,
): AppView {
  const hash = location.hash.replace(/^#/, '')
  if (hash === '/privacy' || hash === 'privacy') {
    return 'privacy'
  }

  const path = location.pathname.replace(/\/+$/, '') || '/'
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
