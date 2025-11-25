"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useDictionary, useLocale } from "@/components/providers/locale-provider"

export function HeroSection() {
  const dictionary = useDictionary()
  const locale = useLocale()

  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-4 pt-20 text-center">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/5 opacity-20 blur-[100px]"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 inline-flex items-center rounded-full border bg-background/50 px-3 py-1 text-sm text-muted-foreground backdrop-blur-sm"
      >
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
        {dictionary.hero.badge}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="max-w-4xl text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl"
      >
        {dictionary.hero.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl"
      >
        {dictionary.hero.description}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-10 flex flex-col gap-4 sm:flex-row"
      >
        <Button size="lg" className="h-12 rounded-full px-8 text-base" asChild>
          <Link href={`/${locale}/join`}>
            {dictionary.hero.primaryCta}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button size="lg" variant="outline" className="h-12 rounded-full px-8 text-base bg-transparent" asChild>
          <Link href="https://form.typeform.com/to/qLnabE8C" target="_blank" rel="noopener noreferrer">
            {dictionary.hero.secondaryCta}
          </Link>
        </Button>
      </motion.div>
    </section>
  )
}
