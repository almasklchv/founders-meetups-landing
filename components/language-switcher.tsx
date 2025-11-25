"use client"

import { useDictionary, useLocale } from "@/components/providers/locale-provider"
import { locales, type Locale } from "@/lib/i18n"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useMemo } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Check, Globe } from "lucide-react"

function buildPathname(pathname: string, nextLocale: Locale) {
  const segments = pathname.split("/")
  segments[1] = nextLocale
  return segments.join("/") || `/${nextLocale}`
}

export function LanguageSwitcher() {
  const locale = useLocale()
  const dictionary = useDictionary()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const options = useMemo(
    () =>
      locales.map((code) => ({
        code,
        label: dictionary.common.languages[code],
      })),
    [dictionary.common.languages],
  )

  const currentPath = pathname || `/${locale}`

  const handleChange = (value: string) => {
    if (!value || value === locale) return

    const nextLocale = value as Locale
    const basePath = buildPathname(currentPath, nextLocale)
    const query = searchParams?.toString()
    router.push(query ? `${basePath}?${query}` : basePath)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/70 text-foreground shadow-sm transition hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
          aria-label="Change language"
        >
          <Globe className="h-4 w-4" />
          <span className="absolute -bottom-1 right-0 rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground shadow-sm">
            {locale.toUpperCase()}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-44 rounded-2xl border border-border/60 bg-background/95 backdrop-blur-xl shadow-xl p-1"
      >
        {options.map((option) => (
          <DropdownMenuItem
            key={option.code}
            className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium"
            onSelect={(event) => {
              event.preventDefault()
              handleChange(option.code)
            }}
          >
            <span>{option.label}</span>
            {option.code === locale && <Check className="h-4 w-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

