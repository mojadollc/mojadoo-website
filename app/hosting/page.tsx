import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HostingHero } from "@/components/hosting/hosting-hero"
import { HostingPlans } from "@/components/hosting/hosting-plans"
import { HostingFeatures } from "@/components/hosting/hosting-features"
import { HostingSpecs } from "@/components/hosting/hosting-specs"
import { HostingContact } from "@/components/hosting/hosting-contact"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Web Hosting Philippines - 99.9% Uptime Guarantee | MOJADOO',
  description: 'Premium web hosting services in Philippines with 99.9% uptime SLA, SSD storage, 24/7 support, and free migration. Reliable cloud hosting solutions for businesses in Cebu and nationwide.',
  alternates: {
    canonical: '/hosting',
  },
}

export default function HostingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <HostingHero />
        <HostingPlans />
        <HostingFeatures />
        <HostingSpecs />
        <HostingContact />
      </main>
      <Footer />
    </div>
  )
}
