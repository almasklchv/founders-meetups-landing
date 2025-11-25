"use client"

import { motion } from "framer-motion"
import { Handshake, Heart, Shield, Users, Zap } from "lucide-react"
import { useDictionary } from "@/components/providers/locale-provider"

const icons = [Users, Shield, Zap, Handshake, Heart]

export function CommunityPrinciplesSection() {
  const dictionary = useDictionary()
  const principles = dictionary.principles.cards

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">{dictionary.principles.title}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            {dictionary.principles.description}
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-6xl mx-auto">
          {principles.map((item, index) => {
            const Icon = icons[index]
            return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl border bg-background p-6 shadow-sm hover:shadow-lg transition-all w-[160px] md:w-[180px]"
            >
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="rounded-xl bg-muted p-3 group-hover:bg-primary/10 transition-colors">
                  <Icon className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.label}</h3>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
