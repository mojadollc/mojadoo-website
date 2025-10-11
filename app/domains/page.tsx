import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { DomainHero } from "@/components/domains/domain-hero"
import { DomainSearch } from "@/components/domains/domain-search"
import { DomainPricing } from "@/components/domains/domain-pricing"
import { DomainFeatures } from "@/components/domains/domain-features"
import { DomainTransfer } from "@/components/domains/domain-transfer"
import { DomainContact } from "@/components/domains/domain-contact"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Domain Registration Philippines - Search & Register Domains | MOJADOO',
  description: 'Professional domain registration and management services in Philippines. Search, register, transfer domains with DNS management and SSL certificates. Secure your brand identity in Cebu and nationwide.',
  alternates: {
    canonical: '/domains',
  },
}

export default function DomainsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <DomainHero />
        <DomainSearch />
        <DomainPricing />
        <DomainFeatures />
        <DomainTransfer />
        <DomainContact />
      </main>
      <Footer />
    </div>
  )
}
