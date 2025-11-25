import { cookies, headers } from "next/headers"
import { redirect } from "next/navigation"
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n"

function detectFromHeader(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) {
    return DEFAULT_LOCALE
  }

  const candidates = acceptLanguage
    .split(",")
    .map((entry) => entry.split(";")[0]?.trim())
    .filter(Boolean) as string[]

  for (const entry of candidates) {
    if (isLocale(entry)) {
      return entry
    }

    const base = entry.split("-")[0]
    if (isLocale(base)) {
      return base
    }
  }

  return DEFAULT_LOCALE
}

export default async function IndexPage() {
  const cookieStore = await cookies()
  const cookieLocale = cookieStore.get("fm_locale")?.value

  if (isLocale(cookieLocale)) {
    redirect(`/${cookieLocale}`)
  }

  const locale = detectFromHeader(headers().get("accept-language"))
  redirect(`/${locale}`)
}

