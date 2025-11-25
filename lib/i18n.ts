import type { Metadata } from "next"

export const locales = ["en", "ru", "kk"] as const
export type Locale = (typeof locales)[number]
export const DEFAULT_LOCALE: Locale = "en"

const dictionaries = {
  en: () => import("@/locales/en").then((module) => module.dictionary),
  ru: () => import("@/locales/ru").then((module) => module.dictionary),
  kk: () => import("@/locales/kk").then((module) => module.dictionary),
}

export type Dictionary = Awaited<ReturnType<typeof dictionaries.en>>

export async function getDictionary(locale: Locale) {
  return dictionaries[locale]()
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && locales.includes(value as Locale)
}

export function mapMetadata(dictionary: Dictionary): Metadata {
  return {
    title: dictionary.meta.title,
    description: dictionary.meta.description,
    icons: {
      icon: "/logo-fm.png",
      apple: "/logo-fm.png",
    },
  }
}

