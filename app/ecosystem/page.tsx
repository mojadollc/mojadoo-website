import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Ecosystem - MOJADOO | Connected Ventures Platform",
  description: "The MOJADOO Ecosystem — 5 connected venture groups, 16 shared services, and one governance spine. Learn, work, build.",
}

const ventures = [
  {
    num: "01",
    group: "People & Learning",
    color: "from-blue-500 to-blue-700",
    border: "border-blue-500/30",
    glow: "bg-blue-500/10",
    tag: "HR Tech · EdTech · Tracer PH",
    tagline: "Practical learning → competency evidence → Work → earn → teach",
    apps: [
      { name: "MOVE", type: "HR Tech + EdTech", desc: "Skills-based hiring, learning pathways, and competency tracking for the Philippine workforce." },
      { name: "Tracer PH", type: "Graduate Tracer", desc: "Track graduate outcomes, employment data, and feed evidence back into learning programs." },
    ],
  },
  {
    num: "02",
    group: "Business Systems",
    color: "from-indigo-500 to-indigo-700",
    border: "border-indigo-500/30",
    glow: "bg-indigo-500/10",
    tag: "Business Platform · Validation · Workflows",
    tagline: "Broader business platform, validation and workflows",
    apps: [
      { name: "Plain Decision", type: "Business Platform", desc: "Business validation tools, workflow automation, and decision support for SMEs and startups." },
    ],
  },
  {
    num: "03",
    group: "Marketplaces & Asset Services",
    color: "from-[#fbbf24] to-orange-500",
    border: "border-[#fbbf24]/30",
    glow: "bg-[#fbbf24]/10",
    tag: "Talent · Commerce · Transport · Property",
    tagline: "Each venture keeps its brand, customers, agreements and operating responsibilities",
    apps: [
      { name: "Eld", type: "EventTech", desc: "Talent, bookings, and experiences. Event management and talent marketplace." },
      { name: "Prutas / Utanon", type: "WetMarketTech", desc: "Produce commerce — connecting wet market vendors to buyers digitally." },
      { name: "Laag / Wayfarer", type: "TravelTech", desc: "Philippines and worldwide travel. Reuses the journey engine across ventures." },
      { name: "Dagan", type: "TransportTech", desc: "Vehicles and mobility. Owner-approved use model for transport assets." },
      { name: "Caretaker", type: "Property Services", desc: "Care and accommodation. Owner-approved use for property management." },
    ],
  },
  {
    num: "04",
    group: "Shared Operating Backbone",
    color: "from-teal-500 to-teal-700",
    border: "border-teal-500/30",
    glow: "bg-teal-500/10",
    tag: "Build once · Extend for permitted consumers · Verify each connection",
    tagline: "Reusable capabilities support permitted ventures; each consumer proves its integration",
    apps: [
      { name: "CreatorTech", type: "Content & Media", desc: "Content/music production, media kits, campaigns, distribution adapters, visibility and tracked referrals." },
      { name: "FinTech", type: "Financial Records", desc: "Milestone evidence, financial records, reconciliation. Payments/settlement/escrow require a cleared model." },
    ],
  },
  {
    num: "05",
    group: "InfraTech",
    color: "from-slate-500 to-slate-700",
    border: "border-slate-500/30",
    glow: "bg-slate-500/10",
    tag: "Separate Future Infrastructure Track",
    tagline: "Feasibility, qualified partners, operating costs and funding come before construction or migration",
    apps: [
      { name: "Renewable Energy", type: "Energy", desc: "Sustainable power infrastructure for data centres and operations." },
      { name: "Data Centres", type: "Infrastructure", desc: "Physical and cloud data centre planning and operations." },
      { name: "Cybersecurity", type: "Security", desc: "Enterprise-grade security infrastructure and physical security systems." },
    ],
  },
]

const sharedServices = [
  {
    group: "Access & Trust",
    color: "from-blue-500 to-blue-700",
    services: ["Identity & Accounts", "Trust & Verification", "Credentials (W3C VC)", "Contracts / e-Signature"],
  },
  {
    group: "Commercial Records",
    color: "from-[#fbbf24] to-orange-500",
    services: ["Payments & Ledger", "Rewards & Referrals", "Catalog / Orders / Claims", "Reviews & Ratings"],
  },
  {
    group: "Work & Communication",
    color: "from-teal-500 to-teal-700",
    services: ["Workforce & Dispatch", "Messaging & Consent", "Support Desk", "Agent Gateway"],
  },
  {
    group: "Quality & Oversight",
    color: "from-violet-500 to-violet-700",
    services: ["Analytics & Metrics", "Search & AI Visibility", "Operator Console", "Design System / PWA Kit"],
  },
]

const permissionLayers = [
  "Identity", "Tenant", "Venture", "App", "Role", "Account", "Consent", "Permitted Action",
]

const workFlow = [
  { step: "Request", desc: "Work item created with clear scope" },
  { step: "Assigned Owner", desc: "One accountable person per task" },
  { step: "Delivery", desc: "Work completed to spec" },
  { step: "Acceptance", desc: "Verified by requester" },
  { step: "Recorded Result", desc: "Evidence stored in system" },
  { step: "Improvement", desc: "Feed back into learning" },
]

export default function EcosystemPage() {
  return (
    <div className="min-h-screen bg-[#030d1a] text-white">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden py-24 border-b border-white/5">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-700/10 rounded-full blur-[140px]" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <p className="text-xs text-slate-600 font-mono mb-3 uppercase tracking-widest">25 November 2026 · Current Concept</p>
          <Badge className="bg-violet-500/10 text-violet-400 border-violet-500/20 mb-5">Ecosystem</Badge>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-5">
            Different Strengths.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fbbf24] to-orange-400">
              One Direction.
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto mb-8">
            Five connected venture groups · Sixteen shared services · One governance spine.
            Built to help people learn, work, start, and improve businesses across the Philippines and beyond.
          </p>

          {/* Goal chips */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {["Learn and work", "Start a business", "Improve a business"].map((g) => (
              <span key={g} className="bg-white/5 border border-white/10 text-sm text-slate-300 rounded-full px-5 py-2">
                {g}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button className="bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold px-8" asChild>
              <Link href="/pricing">View Pricing <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
            <Button variant="outline" className="border-white/15 text-slate-300 hover:bg-white/5 bg-transparent px-8" asChild>
              <Link href="/contact">Discuss This Project</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Venture Groups */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-1 h-8 bg-gradient-to-b from-[#fbbf24] to-orange-500 rounded-full" />
          <h2 className="text-3xl font-bold">Five Venture Groups</h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <div className="space-y-6">
          {ventures.map((v) => (
            <div key={v.num} className={`bg-white/[0.03] border ${v.border} rounded-2xl overflow-hidden hover:bg-white/[0.05] transition-all`}>
              {/* header */}
              <div className={`bg-gradient-to-r ${v.color} px-8 py-5 flex flex-wrap items-center justify-between gap-4`}>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-black text-white/20">{v.num}</span>
                  <div>
                    <h3 className="text-xl font-extrabold text-white">{v.group}</h3>
                    <p className="text-xs text-white/70 font-mono">{v.tag}</p>
                  </div>
                </div>
              </div>
              {/* body */}
              <div className="px-8 py-6">
                <p className="text-sm text-slate-300 italic mb-6">{v.tagline}</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {v.apps.map((app) => (
                    <div key={app.name} className={`${v.glow} border border-white/10 rounded-xl p-4 hover:border-white/20 transition-colors`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-extrabold text-white">{app.name}</span>
                        <span className="text-xs text-slate-400 bg-white/5 border border-white/10 rounded-full px-2 py-0.5">{app.type}</span>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{app.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 16 Shared Services */}
      <section className="py-20 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-teal-400 to-teal-600 rounded-full" />
            <h2 className="text-3xl font-bold">16 Shared Services</h2>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <p className="text-slate-500 text-sm mb-12 ml-5">Build once. Extend for permitted consumers. Verify each connection.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sharedServices.map(({ group, color, services }) => (
              <div key={group} className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all">
                <div className={`bg-gradient-to-r ${color} px-5 py-3`}>
                  <h3 className="font-bold text-sm text-white">{group}</h3>
                </div>
                <div className="p-5 space-y-2.5">
                  {services.map((s, i) => (
                    <div key={s} className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 font-mono w-4 shrink-0">{i + 1}.</span>
                      <span className="text-sm text-slate-200">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Permission Boundary */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-1 h-8 bg-gradient-to-b from-red-400 to-red-600 rounded-full" />
          <h2 className="text-3xl font-bold">Permission Boundary</h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <div className="bg-white/[0.03] border border-red-500/20 rounded-2xl p-8">
          <p className="text-sm text-slate-300 mb-6 font-mono">
            REQUIRED FOR EACH APP AND ACTION — Portal sign-up / login belongs inside Shared services.
            Shared access does not merge private records or permissions.
          </p>
          <div className="flex flex-wrap gap-3">
            {permissionLayers.map((layer, i) => (
              <div key={layer} className="flex items-center gap-2">
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5 text-sm font-bold text-red-300">
                  {layer}
                </div>
                {i < permissionLayers.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-700 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Work Moves */}
      <section className="py-20 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-1 h-8 bg-gradient-to-b from-green-400 to-green-600 rounded-full" />
            <h2 className="text-3xl font-bold">How Work Moves</h2>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <p className="text-slate-500 text-sm mb-10 ml-5">
            One useful outcome. One accountable owner. One owning record. Feed accepted evidence back into learning.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {workFlow.map(({ step, desc }, i) => (
              <div key={step} className="relative">
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-green-500/30 transition-all h-full">
                  <div className="w-8 h-8 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 font-bold text-xs mb-3">
                    {i + 1}
                  </div>
                  <p className="font-bold text-sm text-white mb-1">{step}</p>
                  <p className="text-sm text-slate-300">{desc}</p>
                </div>
                {i < workFlow.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-px bg-white/10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance Spine */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-1 h-8 bg-gradient-to-b from-violet-400 to-violet-600 rounded-full" />
          <h2 className="text-3xl font-bold">Governance Spine</h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/[0.03] border border-violet-500/20 rounded-2xl p-8">
            <h3 className="font-bold text-lg mb-4 text-violet-300">Quality Standards</h3>
            <div className="space-y-2.5">
              {[
                "Design / PWA / Accessibility compliance",
                "Privacy-first architecture",
                "43 quality metrics tracked",
                "Scoped release and rollback gates",
                "Planned → Built → Deployed → Accepted",
                "Commercial validation needs separate evidence",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/[0.03] border border-[#fbbf24]/20 rounded-2xl p-8">
            <h3 className="font-bold text-lg mb-4 text-[#fbbf24]">Important Disclaimers</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <p>Current concept; live integrations unverified.</p>
              <p>Eld ≠ ELD Foundation. Entity roles follow their documented agreements.</p>
              <p>Each venture keeps its brand, customers, agreements and operating responsibilities.</p>
              <p>Payments / settlement / escrow require a cleared model before implementation.</p>
              <p>InfraTech: feasibility, qualified partners, operating costs and funding come before construction or migration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Want to Build This?</h2>
          <p className="text-slate-400 mb-8">
            I can architect, build, and deploy any part of this ecosystem — from a single venture MVP to the full platform.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold px-10" asChild>
              <Link href="/pricing">See Pricing <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/15 text-slate-300 hover:bg-white/5 bg-transparent px-10" asChild>
              <Link href="/contact">Start a Conversation</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
