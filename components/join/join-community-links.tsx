"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { MapPin, Globe, Clock, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { useDictionary } from "@/components/providers/locale-provider"

const cityConfigs = [
  {
    key: "global",
    icon: Globe,
    href: "https://discord.gg/jp5YFFdtzg",
  },
  {
    key: "almaty",
    icon: MapPin,
    href: "https://t.me/founders_meetups_ala_chat",
  },
  {
    key: "more",
    icon: Clock,
  },
] as const

export function JoinCommunityLinks() {
  const dictionary = useDictionary()

  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-4 py-20">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="container max-w-3xl mx-auto text-center mt-[30px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center rounded-full border bg-background/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          {dictionary.join.badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-4"
        >
          {dictionary.join.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          {dictionary.join.description}
        </motion.p>

        <div className="grid gap-4 mb-12">
          {cityConfigs.map((city, index) => {
            const copy = dictionary.join.cards[city.key]
            const Icon = city.icon
            const isClickable = copy.available && Boolean(city.href)

            return (
            <motion.div
              key={city.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              {isClickable ? (
                <Link
                  href={city.href!}
                  className="group relative block rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/50 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-semibold">{copy.name}</h3>
                        <span className="inline-flex items-center rounded-full bg-green-500/10 px-2 py-0.5 text-xs font-medium text-green-600 dark:text-green-400">
                          {copy.badge}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{copy.description}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ) : (
                <div className="relative block rounded-2xl border bg-card/50 p-6 opacity-60">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-semibold">{copy.name}</h3>
                        <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                          {copy.badge}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{copy.description}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="rounded-2xl border bg-muted/30 p-8"
        >
          <h3 className="text-2xl font-bold mb-3">{dictionary.join.ctaTitle}</h3>
          <p className="text-muted-foreground mb-6">{dictionary.join.ctaDescription}</p>
          <Link
            href="https://form.typeform.com/to/qLnabE8C"
          >
            <Button size="lg" className="h-12 rounded-full px-8 text-base">
              {dictionary.join.ctaButton}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
