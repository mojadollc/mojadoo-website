import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CybersecurityHero } from "@/components/cybersecurity/cybersecurity-hero"
import { SecurityServices } from "@/components/cybersecurity/security-services"
import { SecurityFeatures } from "@/components/cybersecurity/security-features"
import { SecurityPricing } from "@/components/cybersecurity/security-pricing"
import { SecurityContact } from "@/components/cybersecurity/security-contact"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cybersecurity Services Philippines - Enterprise Protection | MOJADOO',
  description: 'Professional cybersecurity services in Philippines. Threat assessment, security audits, incident response, and compliance solutions. Protect your business with enterprise-grade security in Cebu and nationwide.',
  alternates: {
    canonical: '/cybersecurity',
  },
}

export default function CybersecurityPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <CybersecurityHero />
        <SecurityServices />
        <SecurityFeatures />
        <SecurityPricing />
        <SecurityContact />
      </main>
      <Footer />
    </div>
  )
}
