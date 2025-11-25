"use client"

import type { Dictionary, Locale } from "@/lib/i18n"
import { createContext, useContext } from "react"
import type { ReactNode } from "react"

type LocaleContextValue = {
  locale: Locale
  dictionary: Dictionary
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

type ProviderProps = {
  children: ReactNode
  locale: Locale
  dictionary: Dictionary
}

export function LocaleProvider({ children, locale, dictionary }: ProviderProps) {
  return <LocaleContext.Provider value={{ locale, dictionary }}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider")
  }

  return context.locale
}

export function useDictionary() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error("useDictionary must be used within LocaleProvider")
  }

  return context.dictionary
}

