"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { useDictionary } from "@/components/providers/locale-provider"

export function OrganizerSection() {
  const dictionary = useDictionary()
  const responsibilities = dictionary.organizer.responsibilities

  return (
    <section id="organize" className="py-24 sm:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{dictionary.organizer.title}</h2>
            <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed">{dictionary.organizer.description}</p>
            <div className="mt-8">
              <Button size="lg" variant="secondary" className="h-12 rounded-full px-8" asChild>
                <Link href="https://form.typeform.com/to/qLnabE8C" target="_blank" rel="noopener noreferrer">
                  {dictionary.organizer.cta}
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-3xl bg-primary-foreground/5 p-8 backdrop-blur-sm border border-primary-foreground/10"
          >
            <h3 className="text-xl font-semibold mb-6">{dictionary.organizer.responsibilitiesTitle}</h3>
            <ul className="space-y-4">
              {responsibilities.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-primary-foreground/60" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
