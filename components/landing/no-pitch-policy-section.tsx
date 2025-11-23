"use client"

import { motion } from "framer-motion"
import { Check, X } from 'lucide-react'

export function NoPitchPolicySection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our No-Pitch Policy</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Founders Meetups is a pitch-free zone. No selling, no recruiting, no investment promotion from the stage.
            Only stories, lessons, and real founder insights.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border bg-red-50/50 p-8 dark:bg-red-950/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/30">
                <X className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold">Not Allowed</h3>
            </div>
            <ul className="space-y-3">
              {["Pitching products", "Recruiting", "Selling services", "Fundraising asks"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border bg-green-50/50 p-8 dark:bg-green-950/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold">Allowed</h3>
            </div>
            <ul className="space-y-3">
              {["Storytelling", "Honest lessons", "Sharing mistakes", "Real experiences"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
