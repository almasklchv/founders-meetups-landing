"use client"

import { motion } from "framer-motion"
import { Heart, MessageCircle, Users } from 'lucide-react'

const values = [
  {
    icon: MessageCircle,
    title: "Transparency & Realness",
    description: "No hype, no pitching — only honest lessons from real founders.",
  },
  {
    icon: Users,
    title: "Community Over Ego",
    description: "Anyone can apply to organize. We grow through shared effort, not status.",
  },
  {
    icon: Heart,
    title: "Non-Profit & Open Access",
    description: "Events exist to serve founders, not to monetize them.",
  },
]

export function CoreValuesSection() {
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 md:grid-cols-3">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center md:items-start md:text-left"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-background shadow-sm ring-1 ring-border">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">{value.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
