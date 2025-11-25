"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { MapPin, Globe, Clock, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

const cities = [
  {
    name: "Global Community",
    description: "Connect with founders worldwide",
    icon: Globe,
    href: "https://discord.gg/jp5YFFdtzg", // Updated Discord invite link
    available: true,
    badge: "Open Now",
  },
  {
    name: "Almaty",
    description: "Join our founding chapter",
    icon: MapPin,
    href: "https://t.me/founders_meetups_ala_chat", // Updated Almaty link to Telegram
    available: true,
    badge: "Active",
  },
  {
    name: "More Cities",
    description: "New chapters launching soon",
    icon: Clock,
    available: false,
    badge: "Coming Soon",
  },
]

export function JoinCommunityLinks() {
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
          Join the Movement
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-4"
        >
          Choose Your Community
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          Connect with founders in your city or join our global community to share honest lessons and build together.
        </motion.p>

        <div className="grid gap-4 mb-12">
          {cities.map((city, index) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              {city.available ? (
                <Link
                  href={city.href}
                  className="group relative block rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/50 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <city.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-semibold">{city.name}</h3>
                        <span className="inline-flex items-center rounded-full bg-green-500/10 px-2 py-0.5 text-xs font-medium text-green-600 dark:text-green-400">
                          {city.badge}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{city.description}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ) : (
                <div className="relative block rounded-2xl border bg-card/50 p-6 opacity-60">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <city.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-semibold">{city.name}</h3>
                        <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                          {city.badge}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{city.description}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="rounded-2xl border bg-muted/30 p-8"
        >
          <h3 className="text-2xl font-bold mb-3">Bring Founders Meetups to Your City</h3>
          <p className="text-muted-foreground mb-6">
            Want to host meetups in your area? Apply to become a local organizer and help founders connect through
            honest conversations.
          </p>
          <Link
            href="https://form.typeform.com/to/qLnabE8C"
          >
            <Button size="lg" className="h-12 rounded-full px-8 text-base">
              Apply to Organize
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
