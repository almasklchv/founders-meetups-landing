"use client"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { JoinCommunityLinks } from "@/components/join/join-community-links"
import { useEffect } from "react"

export default function JoinPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <SiteHeader />
      <main>
        <JoinCommunityLinks />
      </main>
      <SiteFooter />
    </div>
  )
}

