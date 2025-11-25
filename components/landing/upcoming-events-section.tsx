"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { MapPin } from "lucide-react"
import { useDictionary } from "@/components/providers/locale-provider"

export function UpcomingEventsSection() {
  const dictionary = useDictionary()

  return (
    <section id="events" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight">{dictionary.events.title}</h2>
        </div>

        <div className="mx-auto max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="transition-all hover:shadow-md">
              <CardHeader>
                <div className="mb-2 inline-flex w-fit rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                  {dictionary.events.badgeLabel}
                </div>
                <CardTitle>{dictionary.events.eventName}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {dictionary.events.city}
                </div>
                <p className="text-sm pt-2">{dictionary.events.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
