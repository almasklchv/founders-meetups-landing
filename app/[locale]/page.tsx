import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { CommunityPrinciplesSection } from "@/components/landing/community-principles-section"
import { CoreValuesSection } from "@/components/landing/core-values-section"
import { FounderSection } from "@/components/landing/founder-section"
import { GlobalExpansionSection } from "@/components/landing/global-expansion-section"
import { HeroSection } from "@/components/landing/hero-section"
import { HowItWorksSection } from "@/components/landing/how-it-works-section"
import { MissionSection } from "@/components/landing/mission-section"
import { NoPitchPolicySection } from "@/components/landing/no-pitch-policy-section"
import { OrganizerSection } from "@/components/landing/organizer-section"
import { UpcomingEventsSection } from "@/components/landing/upcoming-events-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <SiteHeader />
      <main>
        <HeroSection />
        <MissionSection />
        <CoreValuesSection />
        <HowItWorksSection />
        <OrganizerSection />
        <NoPitchPolicySection />
        <GlobalExpansionSection />
        <FounderSection />
        <UpcomingEventsSection />
        <CommunityPrinciplesSection />
      </main>
      <SiteFooter />
    </div>
  )
}

