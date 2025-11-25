"use client"

import { motion } from "framer-motion"
import { useDictionary } from "@/components/providers/locale-provider"

export function MissionSection() {
  const dictionary = useDictionary()

  return (
    <section id="mission" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {dictionary.mission.eyebrow}
          </h2>
          <p className="mt-6 text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-5xl">
            {dictionary.mission.title}{" "}
            <span className="text-primary">{dictionary.mission.highlight}</span> {dictionary.mission.suffix}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
