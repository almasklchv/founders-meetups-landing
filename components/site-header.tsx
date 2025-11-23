"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-center p-4 transition-all duration-300",
        isScrolled ? "py-4" : "py-6",
      )}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div
        className={cn(
          "flex w-full max-w-5xl items-center justify-between rounded-full px-6 py-3 transition-all duration-300 backdrop-blur-md",
          isScrolled ? "bg-background/80 border border-border shadow-sm" : "bg-transparent border-transparent",
        )}
      >
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="FM Logo" className="h-8 w-8" />
          <img src="/logo-text.png" alt="Founders Meetups" className="h-6 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#mission" className="hover:text-foreground transition-colors">
            Mission
          </Link>
          <Link href="#how-it-works" className="hover:text-foreground transition-colors">
            How it Works
          </Link>
          <Link href="#events" className="hover:text-foreground transition-colors">
            Events
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="#organize" className="hidden sm:block text-sm font-medium hover:text-primary transition-colors">
            Organize
          </Link>
          <Button size="sm" className="rounded-full px-6" asChild>
            <Link href="/join">Join</Link>
          </Button>
        </div>
      </div>
    </motion.header>
  )
}
