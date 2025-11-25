import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n"
import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

const PUBLIC_FILE = /\.(.*)$/

function detectLocale(request: NextRequest): Locale {
  const acceptLanguage = request.headers.get("accept-language")

  if (acceptLanguage) {
    const preferred = acceptLanguage
      .split(",")
      .map((part) => part.split(";")[0]?.trim())
      .filter(Boolean) as string[]

    for (const candidate of preferred) {
      if (isLocale(candidate)) {
        return candidate
      }

      const base = candidate.split("-")[0]
      if (isLocale(base)) {
        return base
      }
    }
  }

  return DEFAULT_LOCALE
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith("/api") || pathname.startsWith("/_next") || PUBLIC_FILE.test(pathname)) {
    return NextResponse.next()
  }

  const segments = pathname.split("/")
  const potentialLocale = segments[1]

  if (isLocale(potentialLocale)) {
    const response = NextResponse.next()
    response.cookies.set("fm_locale", potentialLocale, { path: "/" })
    return response
  }

  const locale = detectLocale(request)
  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname}`

  const response = NextResponse.redirect(url)
  response.cookies.set("fm_locale", locale, { path: "/" })
  return response
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)"],
}

