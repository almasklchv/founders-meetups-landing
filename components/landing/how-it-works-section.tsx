"use client"

import { motion } from "framer-motion"
import { MapPin, BookOpen, Globe } from "lucide-react"
import { useDictionary } from "@/components/providers/locale-provider"

const icons = [MapPin, BookOpen, Globe]

export function HowItWorksSection() {
  const dictionary = useDictionary()
  const steps = dictionary.howItWorks.steps

  return (
    <section id="how-it-works" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{dictionary.howItWorks.title}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{dictionary.howItWorks.subtitle}</p>
        </div>

        <div className="relative grid gap-8 md:grid-cols-3">
          {/* Connecting line for desktop */}
          <div className="absolute top-12 left-0 hidden h-0.5 w-full -translate-y-1/2 bg-border md:block" />

          {steps.map((step, index) => {
            const Icon = icons[index]
            return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative flex flex-col items-center text-center bg-background p-6"
            >
              <div className="relative z-10 mb-6 flex h-24 w-24 items-center justify-center rounded-full border-8 border-background bg-muted">
                <Icon className="h-8 w-8" />
                <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-muted-foreground">{step.description}</p>
            </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
