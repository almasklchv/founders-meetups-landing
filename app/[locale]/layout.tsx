import { LocaleProvider } from "@/components/providers/locale-provider"
import { getDictionary, isLocale, locales, mapMetadata, type Locale } from "@/lib/i18n"
import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"

type ParamsPromise = Promise<{ locale: string }>

type LayoutProps = {
  children: ReactNode
  params: ParamsPromise
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: ParamsPromise }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) {
    return mapMetadata(await getDictionary(locales[0]))
  }

  const dictionary = await getDictionary(locale as Locale)
  return mapMetadata(dictionary)
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params
  if (!isLocale(locale)) {
    notFound()
  }

  const dictionary = await getDictionary(locale as Locale)

  return (
    <LocaleProvider locale={locale as Locale} dictionary={dictionary}>
      {children}
      <Analytics />
    </LocaleProvider>
  )
}

