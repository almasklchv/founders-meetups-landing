export const dictionary = {
  meta: {
    title: "Founders Meetups",
    description:
      "A global, non-profit community where founders share honest lessons through open meetups led by local organizers.",
  },
  common: {
    languages: {
      en: "English",
      ru: "Русский",
      kk: "Қазақша",
    },
  },
  header: {
    nav: {
      mission: "Mission",
      how: "How it Works",
      events: "Events",
      organize: "Organize",
      join: "Join",
    },
    actions: {
      organize: "Organize",
      join: "Join",
    },
  },
  hero: {
    badge: "Global Community for Founders",
    title: "Founders Meetups",
    description:
      "A global, non-profit community where founders share honest lessons through open meetups led by local organizers.",
    primaryCta: "Join the Community",
    secondaryCta: "Apply to Organize",
  },
  mission: {
    eyebrow: "Our Mission",
    title: "To make founder-to-founder learning accessible worldwide through",
    highlight: "open, honest, community-driven meetups",
    suffix: "run by local organizers.",
  },
  values: {
    cards: [
      {
        title: "Transparency & Realness",
        description: "No hype, no pitching — only honest lessons from real founders.",
      },
      {
        title: "Community Over Ego",
        description: "Anyone can apply to organize. We grow through shared effort, not status.",
      },
      {
        title: "Non-Profit & Open Access",
        description: "Events exist to serve founders, not to monetize them.",
      },
    ],
  },
  howItWorks: {
    title: "How It Works",
    subtitle: "Simple, scalable, and community-led.",
    steps: [
      {
        title: "Local Meetups",
        description: "Events in cities worldwide with 1–4 founders sharing real stories.",
      },
      {
        title: "Anyone Can Organize",
        description: "Local organizers apply, receive the playbook, and run meetups following global guidelines.",
      },
      {
        title: "Global Movement",
        description: "Founders Meetups grows city by city — decentralized, mission-first, non-profit.",
      },
    ],
  },
  organizer: {
    title: "Become an Organizer",
    description:
      "Bring Founders Meetups to your city. Apply to host events, follow the global playbook, and help founders connect through honest conversations.",
    cta: "Apply to Organize",
    responsibilitiesTitle: "Organizer Responsibilities",
    responsibilities: ["Host 3+ events per year", "Follow the no-pitch policy", "Submit event recaps", "Maintain high-quality standards"],
  },
  noPitch: {
    title: "Our No-Pitch Policy",
    description:
      "Founders Meetups is a pitch-free zone. No selling, no recruiting, no investment promotion from the stage. Only stories, lessons, and real founder insights.",
    disallowedTitle: "Not Allowed",
    allowedTitle: "Allowed",
    disallowedItems: ["Pitching products", "Recruiting", "Selling services", "Fundraising asks"],
    allowedItems: ["Storytelling", "Honest lessons", "Sharing mistakes", "Real experiences"],
  },
  global: {
    titleLine1: "Starting in Almaty —",
    titleLine2: "Growing Worldwide",
    description:
      "We launch our first chapter in Almaty and open applications for organizers across the world. Each city brings its own founders, culture, and energy.",
    markerLabel: "Almaty (HQ)",
  },
  founder: {
    title: "Founded in Almaty by Almas Qylysh",
    location: "Almaty, Kazakhstan",
  },
  events: {
    title: "Upcoming Events",
    badgeLabel: "Coming Soon",
    eventName: "Founders Meetup #1",
    city: "Almaty",
    description: "Stay tuned for event details and registration information.",
  },
  principles: {
    title: "Our Community Principles",
    description: "Built on values that foster authentic connections and shared growth.",
    cards: [
      { label: "Inclusivity", description: "Open to all founders" },
      { label: "Respect", description: "Safe space for learning" },
      { label: "Honesty", description: "Real stories, no hype" },
      { label: "Collaboration", description: "Growing together" },
      { label: "Community-first", description: "Founders helping founders" },
    ],
  },
  join: {
    badge: "Join the Movement",
    title: "Choose Your Community",
    description: "Connect with founders in your city or join our global community to share honest lessons and build together.",
    cards: {
      global: {
        name: "Global Community",
        description: "Connect with founders worldwide",
        badge: "Open Now",
        available: true,
      },
      almaty: {
        name: "Almaty",
        description: "Join our founding chapter",
        badge: "Active",
        available: true,
      },
      more: {
        name: "More Cities",
        description: "New chapters launching soon",
        badge: "Coming Soon",
        available: false,
      },
    },
    ctaTitle: "Bring Founders Meetups to Your City",
    ctaDescription: "Want to host meetups in your area? Apply to become a local organizer and help founders connect through honest conversations.",
    ctaButton: "Apply to Organize",
  },
  footer: {
    description: "A global, non-profit community where founders share honest lessons through open meetups.",
    communityTitle: "Community",
    connectTitle: "Connect",
    links: {
      about: "About",
      apply: "Apply to Organize",
      events: "Events",
      join: "Join Community",
    },
    rights: "All rights reserved.",
  },
}

export type Dictionary = typeof dictionary

