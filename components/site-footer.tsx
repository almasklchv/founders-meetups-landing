"use client"

import Link from "next/link"
import { Instagram, Linkedin } from "lucide-react"
import { useDictionary, useLocale } from "@/components/providers/locale-provider"

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.077.077 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

export function SiteFooter() {
  const dictionary = useDictionary()
  const locale = useLocale()

  return (
    <footer className="border-t py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href={`/${locale}`} className="flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="FM Logo" className="h-8 w-8" />
              <img src="/logo-text.png" alt="Founders Meetups" className="h-6 w-auto" />
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              {dictionary.footer.description}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{dictionary.footer.communityTitle}</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href={`/${locale}#mission`} className="hover:text-foreground">
                  {dictionary.footer.links.about}
                </Link>
              </li>
              <li>
                <Link
                  href="https://form.typeform.com/to/qLnabE8C"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  {dictionary.footer.links.apply}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#events`} className="hover:text-foreground">
                  {dictionary.footer.links.events}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/join`} className="hover:text-foreground">
                  {dictionary.footer.links.join}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{dictionary.footer.connectTitle}</h3>
            <div className="flex gap-4">
              <Link
                href="https://discord.gg/jp5YFFdtzg"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <DiscordIcon className="h-5 w-5" />
                <span className="sr-only">Discord</span>
              </Link>
              <Link
                href="https://instagram.com/foundersmeetups"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="https://www.linkedin.com/company/founders-meetups"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Founders Meetups. {dictionary.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
