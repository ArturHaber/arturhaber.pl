import { NextResponse, type NextRequest } from 'next/server'

const DEFAULT_LOCALE = 'pl'
const PREFIXED_LOCALES = ['en']

/**
 * Polish is served without a prefix ("/", "/contact"), English under "/en".
 * Internally every page lives in app/[locale], so unprefixed paths are rewritten to "/pl/...".
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }

  if (PREFIXED_LOCALES.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) {
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|icon|apple-icon|opengraph-image|robots.txt|sitemap.xml|img/|files/|.*\\.[\\w]+$).*)',
  ],
}
