import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CheckCircle, ArrowRight, Zap, Shield, Server, Code2, Bot, Globe, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export const metadata = {
  title: "Pricing - MOJADOO | Project & Service Rates",
  description: "Transparent pricing for web development, mobile apps, AI automation, cybersecurity, hosting, and full ecosystem builds.",
}

const services = [
  {
    icon: Globe,
    title: "Website / Landing Page",
    color: "from-sky-500 to-sky-700",
    tiers: [
      { name: "Starter", price: "$150–$350", desc: "5–8 pages, responsive, CMS, contact form, basic SEO", timeline: "1–2 weeks" },
      { name: "Business", price: "$400–$800", desc: "Custom design, blog, e-commerce ready, analytics, 1 month support", timeline: "2–4 weeks" },
      { name: "Enterprise", price: "$1,000–$1,800", desc: "Full custom build, multi-language, advanced integrations, 3 months support", timeline: "4–8 weeks" },
    ],
  },
  {
    icon: Code2,
    title: "Web Application / SaaS",
    color: "from-teal-500 to-teal-700",
    tiers: [
      { name: "MVP", price: "$800–$2,000", desc: "Core features, auth, dashboard, DB, deployment", timeline: "3–6 weeks" },
      { name: "Full Product", price: "$2,500–$6,000", desc: "Multi-role, payments, API, admin panel, CI/CD pipeline", timeline: "6–12 weeks" },
      { name: "Platform", price: "$7,000–$15,000", desc: "Multi-tenant, microservices, scalable infra, full DevOps", timeline: "12–20 weeks" },
    ],
  },
  {
    icon: Layers,
    title: "Mobile App (iOS / Android)",
    color: "from-violet-500 to-violet-700",
    tiers: [
      { name: "MVP", price: "$1,000–$2,500", desc: "Single platform, core screens, API integration, App Store deploy", timeline: "4–7 weeks" },
      { name: "Cross-Platform", price: "$3,000–$6,000", desc: "iOS + Android, push notifications, offline support, analytics", timeline: "8–14 weeks" },
      { name: "Full App", price: "$7,000–$12,000", desc: "Custom UI/UX, real-time features, payments, admin backend", timeline: "14–22 weeks" },
    ],
  },
  {
    icon: Bot,
    title: "AI Automation / n8n Workflows",
    color: "from-purple-500 to-purple-700",
    tiers: [
      { name: "Simple Flow", price: "$100–$300", desc: "1–3 node workflow, webhook triggers, basic integrations", timeline: "1–3 days" },
      { name: "Business Automation", price: "$350–$1,200", desc: "Multi-step flows, CRM/email/Slack integrations, error handling", timeline: "1–2 weeks" },
      { name: "AI Agent System", price: "$1,500–$5,000", desc: "LLM integration, RAG pipeline, multi-agent orchestration, monitoring", timeline: "3–8 weeks" },
    ],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    color: "from-red-500 to-red-700",
    tiers: [
      { name: "Audit", price: "$150–$500", desc: "Network scan, vulnerability report, recommendations", timeline: "3–5 days" },
      { name: "Setup & Hardening", price: "$300–$1,200", desc: "pfSense/OPNsense setup, firewall rules, VPN, monitoring", timeline: "1–2 weeks" },
      { name: "Managed Security", price: "$150–$400/mo", desc: "Ongoing monitoring, incident response, monthly reports", timeline: "Ongoing" },
    ],
  },
  {
    icon: Server,
    title: "Server / Infrastructure",
    color: "from-blue-500 to-blue-700",
    tiers: [
      { name: "Setup", price: "$100–$350", desc: "Linux server setup, LAMP/LEMP, SSL, basic hardening", timeline: "1–3 days" },
      { name: "Full Stack Infra", price: "$500–$1,500", desc: "Multi-server, load balancer, DB cluster, backups, monitoring", timeline: "1–2 weeks" },
      { name: "Managed Infra", price: "$100–$350/mo", desc: "Ongoing maintenance, updates, uptime monitoring, support", timeline: "Ongoing" },
    ],
  },
  {
    icon: Zap,
    title: "Graphic Design / Branding",
    color: "from-pink-500 to-pink-700",
    tiers: [
      { name: "Logo", price: "$50–$150", desc: "3 concepts, 2 revisions, all formats (SVG, PNG, PDF)", timeline: "3–5 days" },
      { name: "Brand Kit", price: "$200–$450", desc: "Logo + colors + typography + social templates + brand guide", timeline: "1–2 weeks" },
      { name: "Full Brand", price: "$500–$1,200", desc: "Complete identity, marketing materials, UI style guide", timeline: "2–4 weeks" },
    ],
  },
]

const ecosystemTiers = [
  {
    name: "Single Venture",
    badge: "Starter",
    price: "$800–$2,500",
    color: "border-blue-500/30",
    accent: "text-blue-400",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    desc: "One venture app (e.g. Eld, Prutas, Dagan) with shared services integration",
    includes: [
      "Custom web + mobile app (MVP)",
      "Identity & auth (shared service)",
      "Payments & ledger integration",
      "Admin console",
      "Deployment on cloud (DO/AWS)",
      "1 month post-launch support",
    ],
    timeline: "8–14 weeks",
  },
  {
    name: "Venture Group",
    badge: "Recommended",
    price: "$3,000–$8,000",
    color: "border-[#fbbf24]/40",
    accent: "text-[#fbbf24]",
    badgeColor: "bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]/20",
    desc: "2–3 connected ventures sharing the backbone (e.g. MOVE group: HR + EdTech + Tracer)",
    includes: [
      "All Single Venture deliverables × 3",
      "Shared identity + tenant system",
      "Shared payments + rewards + catalog",
      "Workforce & messaging services",
      "Analytics + operator console",
      "Design system / PWA kit",
      "3 months post-launch support",
    ],
    timeline: "16–28 weeks",
  },
  {
    name: "Full Ecosystem",
    badge: "Enterprise",
    price: "$12,000–$30,000",
    color: "border-violet-500/30",
    accent: "text-violet-400",
    badgeColor: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    desc: "All 5 venture groups + all 16 shared services + governance spine + InfraTech track",
    includes: [
      "All venture groups (MOVE, Plain Decision, Eld, Prutas, Dagan, Caretaker, Laag)",
      "All 16 shared services built & integrated",
      "Governance spine (43 quality metrics, release gates)",
      "W3C Verifiable Credentials",
      "Multi-tenant permission boundary system",
      "CreatorTech + FinTech backbone",
      "InfraTech feasibility & planning",
      "Dedicated project management",
      "6 months post-launch support + SLA",
    ],
    timeline: "12–24 months",
  },
]

const infraCosts = [
  {
    category: "Cloud Compute",
    items: [
      { name: "DigitalOcean Droplet (4GB/2vCPU)", cost: "$24/mo", note: "Per app server" },
      { name: "AWS EC2 t3.medium", cost: "$30/mo", note: "Per service" },
      { name: "Managed Kubernetes (DO)", cost: "$72/mo", note: "For microservices" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "Managed PostgreSQL (DO)", cost: "$15–$50/mo", note: "Per cluster" },
      { name: "Redis Cache", cost: "$15/mo", note: "Sessions, queues" },
      { name: "MongoDB Atlas (M10)", cost: "$57/mo", note: "Document store" },
    ],
  },
  {
    category: "Storage & CDN",
    items: [
      { name: "DigitalOcean Spaces (250GB)", cost: "$5/mo", note: "Object storage + CDN" },
      { name: "AWS S3 + CloudFront", cost: "$10–$30/mo", note: "Media, assets" },
      { name: "Cloudflare Pro", cost: "$20/mo", note: "DNS, WAF, CDN" },
    ],
  },
  {
    category: "AI & Automation",
    items: [
      { name: "n8n Cloud (Starter)", cost: "$20/mo", note: "Workflow automation" },
      { name: "n8n Self-hosted (VPS)", cost: "$6–$12/mo", note: "Full control" },
      { name: "OpenAI API", cost: "$20–$200/mo", note: "Usage-based, LLM calls" },
    ],
  },
  {
    category: "Security & Networking",
    items: [
      { name: "pfSense / OPNsense VPS", cost: "$10–$20/mo", note: "Firewall node" },
      { name: "Cloudflare Zero Trust", cost: "$0–$7/user/mo", note: "Access control" },
      { name: "SSL Certificates (Let's Encrypt)", cost: "Free", note: "Per domain" },
    ],
  },
  {
    category: "Communication & Email",
    items: [
      { name: "Resend / SendGrid", cost: "$0–$20/mo", note: "Transactional email" },
      { name: "Twilio SMS", cost: "Usage-based ~$0.0075/SMS", note: "OTP, notifications" },
      { name: "Pusher / Ably (WebSocket)", cost: "$49/mo", note: "Real-time messaging" },
    ],
  },
  {
    category: "Monitoring & DevOps",
    items: [
      { name: "GitHub (Team)", cost: "$4/user/mo", note: "Source control, CI/CD" },
      { name: "Sentry (Team)", cost: "$26/mo", note: "Error tracking" },
      { name: "Grafana + Prometheus (self-hosted)", cost: "$6–$12/mo", note: "Metrics & alerts" },
    ],
  },
  {
    category: "Domains & DNS",
    items: [
      { name: "Domain (.com)", cost: "$10–$15/yr", note: "Per domain" },
      { name: "Domain (.ph)", cost: "$30–$50/yr", note: "Philippine TLD" },
      { name: "Cloudflare DNS", cost: "Free", note: "Included with Cloudflare" },
    ],
  },
]

const ecosystemInfraSummary = [
  { label: "Single Venture (MVP)", monthly: "$50–$120/mo", annual: "$600–$1,440/yr" },
  { label: "Venture Group (3 apps)", monthly: "$150–$350/mo", annual: "$1,800–$4,200/yr" },
  { label: "Full Ecosystem (all services)", monthly: "$700–$1,800/mo", annual: "$8,400–$21,600/yr" },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#030d1a] text-white">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden py-24 border-b border-white/5">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#fbbf24]/8 rounded-full blur-[120px]" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <Badge className="bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]/20 mb-5">Pricing</Badge>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-5">
            Transparent{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fbbf24] to-orange-400">Rates.</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-6">
            Honest pricing for every type of project — from a single landing page to a full multi-venture ecosystem.
            All prices in USD. Custom quotes available for complex scopes.
          </p>
          <div className="inline-flex items-center gap-2 bg-green-400/10 border border-green-400/20 rounded-full px-4 py-2 text-sm text-green-300">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for new projects · Fast response guaranteed
          </div>
        </div>
      </section>

      {/* Service Pricing */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-1 h-8 bg-gradient-to-b from-[#fbbf24] to-orange-500 rounded-full" />
          <h2 className="text-3xl font-bold">Service Pricing</h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, color, tiers }) => (
            <div key={title} className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all">
              <div className={`bg-gradient-to-r ${color} p-5 flex items-center gap-3`}>
                <Icon className="w-6 h-6 text-white" />
                <h3 className="font-bold text-white">{title}</h3>
              </div>
              <div className="p-5 space-y-4">
                {tiers.map((tier) => (
                  <div key={tier.name} className="border border-white/10 rounded-xl p-4 hover:border-white/20 transition-colors bg-white/[0.03]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">{tier.name}</span>
                      <span className="text-[#fbbf24] font-bold text-sm">{tier.price}</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">{tier.desc}</p>
                    <p className="text-xs text-slate-500 mt-2">
                      ⏱ {tier.timeline} <span className="text-slate-600">· Projected · Customizable</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ecosystem Pricing */}
      <section className="py-20 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-violet-400 to-purple-600 rounded-full" />
            <h2 className="text-3xl font-bold">Ecosystem Build Pricing</h2>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <p className="text-slate-500 text-sm mb-12 ml-5">
            Based on the MOJADOO Ecosystem concept — 5 venture groups, 16 shared services, 1 governance spine.
          </p>

          <div className="grid lg:grid-cols-3 gap-6">
            {ecosystemTiers.map((tier) => (
              <div key={tier.name} className={`relative bg-white/[0.03] border-2 ${tier.color} rounded-2xl p-8 flex flex-col hover:bg-white/[0.05] transition-all`}>
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <Badge className={`${tier.badgeColor} border mb-3 text-xs`}>{tier.badge}</Badge>
                    <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                    <p className="text-sm text-slate-300 mt-1">{tier.desc}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className={`text-3xl font-extrabold ${tier.accent}`}>{tier.price}</p>
                  <p className="text-xs text-slate-400 mt-1">one-time project cost</p>
                  <p className="text-xs text-slate-400 mt-0.5">⏱ {tier.timeline} · Projected · Customizable</p>
                </div>

                <ul className="space-y-2.5 flex-1 mb-8">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-200">
                      <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold" asChild>
                  <Link href="/contact">Get a Quote <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Cost Breakdown */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full" />
          <h2 className="text-3xl font-bold">Infrastructure Cost Breakdown</h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>
        <p className="text-slate-500 text-sm mb-12 ml-5">
          Recurring monthly costs you need to budget for — separate from development fees. These are the tools and services required to run the ecosystem.
        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mb-12">
          {infraCosts.map(({ category, items }) => (
            <div key={category} className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all">
              <h3 className="font-bold text-sm text-white mb-4 pb-3 border-b border-white/10">{category}</h3>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm text-slate-300 leading-snug">{item.name}</span>
                      <span className="text-sm text-[#fbbf24] font-mono font-bold shrink-0">{item.cost}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary table */}
        <div className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/5">
            <h3 className="font-bold text-lg">Estimated Monthly Infrastructure Cost by Scale</h3>
            <p className="text-xs text-slate-500 mt-1">Excludes development fees. Actual costs vary by traffic and usage.</p>
          </div>
          <div className="divide-y divide-white/5">
            {ecosystemInfraSummary.map((row) => (
              <div key={row.label} className="flex flex-wrap items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors gap-4">
                <span className="text-base text-white font-semibold">{row.label}</span>
                <div className="flex gap-8 text-sm">
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-0.5">Monthly</p>
                    <p className="text-[#fbbf24] font-bold font-mono">{row.monthly}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-0.5">Annual</p>
                    <p className="text-slate-200 font-bold font-mono">{row.annual}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notes */}
      <section className="py-12 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
            <h3 className="font-bold text-lg mb-4 text-white">Important Notes</h3>
            <ul className="space-y-2.5">
              {[
                "All prices are estimates in USD. Final quotes depend on scope, complexity, and timeline.",
                "Infrastructure costs are recurring and billed separately from development fees.",
                "Payment terms: 50% upfront, 50% on delivery for projects under $5,000. Milestone-based for larger projects.",
                "Maintenance and support retainers available monthly after project delivery.",
                "Prices may vary for rush projects or projects requiring specialized compliance (e.g. fintech, healthcare).",
                "All ecosystem builds include architecture review, documentation, and handover training.",
              ].map((note, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="text-[#fbbf24] font-bold shrink-0 mt-0.5">{i + 1}.</span>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Ready to Start?</h2>
          <p className="text-slate-400 mb-8">
            Send me your project brief and I&apos;ll get back with a detailed quote within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold px-10" asChild>
              <Link href="/contact">Request a Quote <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/15 text-slate-300 hover:bg-white/5 bg-transparent px-10" asChild>
              <Link href="/ecosystem">View Ecosystem</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
