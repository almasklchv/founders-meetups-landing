"use client"

import { motion } from "framer-motion"
import { MapPin } from "lucide-react"
import { useDictionary } from "@/components/providers/locale-provider"

export function FounderSection() {
  const dictionary = useDictionary()

  return (
    <section className="border-t border-border bg-background py-16">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center gap-6 text-center md:flex-row md:text-left"
        >
          <div className="relative h-16 w-16 overflow-hidden rounded-full border border-border bg-muted md:h-20 md:w-20">
            <img
              src="/images/design-mode/image.png"
              alt="Almas Qylysh"
              className="h-full w-full object-cover"
            />
          </div>
          
          <div className="space-y-1">
            <p className="text-lg font-medium text-foreground">
              {dictionary.founder.title}
            </p>
            <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground md:justify-start">
              <MapPin className="h-3.5 w-3.5" />
              <span>{dictionary.founder.location}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
