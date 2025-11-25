"use client"

import { motion } from "framer-motion"
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps"
import { useDictionary } from "@/components/providers/locale-provider"

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

export function GlobalExpansionSection() {
  const dictionary = useDictionary()

  return (
    <section className="py-24 sm:py-32 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {dictionary.global.titleLine1} <br />
              {dictionary.global.titleLine2}
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              {dictionary.global.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative aspect-video rounded-2xl bg-background border shadow-sm overflow-hidden"
          >
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{
                scale: 140,
                center: [30, 50]
              }}
              className="w-full h-full"
            >
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth={0.5}
                      className="text-muted-foreground/20 dark:text-muted-foreground/10"
                      style={{
                        default: { outline: "none" },
                        hover: { outline: "none" },
                        pressed: { outline: "none" },
                      }}
                    />
                  ))
                }
              </Geographies>
              
              <Marker coordinates={[76.85, 43.22]}>
                <g>
                  {/* Pulsing ring animation */}
                  <circle r={8} fill="hsl(var(--primary))" opacity={0.3}>
                    <animate
                      attributeName="r"
                      from="8"
                      to="16"
                      dur="2s"
                      begin="0s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      from="0.5"
                      to="0"
                      dur="2s"
                      begin="0s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  {/* Main marker dot */}
                  <circle r={6} fill="hsl(var(--primary))" />
                  {/* Label */}
                  <text
                    textAnchor="middle"
                    y={-12}
                    className="text-xs font-medium fill-foreground"
                    style={{ pointerEvents: "none" }}
                  >
                    {dictionary.global.markerLabel}
                  </text>
                </g>
              </Marker>
            </ComposableMap>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
