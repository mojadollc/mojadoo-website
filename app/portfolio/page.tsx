import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProjectCard } from "@/components/portfolio/project-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Portfolio - MOJADOO | Web & App Projects",
  description: "Real projects built by MOJADOO — fintech, POS systems, e-commerce, delivery apps, and more.",
}

const projects = [
  {
    title: "Payroo",
    url: "https://payroo.xyz/",
    category: "Fintech · Web App",
    desc: "Full-featured payroll and financial management platform built for businesses. Handles employee payroll, deductions, and reporting.",
    tags: ["Fintech", "Web App", "Dashboard"],
  },
  {
    title: "Payroo POS",
    url: "https://pos.payroo.xyz/",
    category: "Point of Sale · Web App",
    desc: "Cloud-based POS system integrated with the Payroo ecosystem. Real-time sales tracking, inventory, and receipts.",
    tags: ["POS", "Retail", "Cloud"],
  },
  {
    title: "Bhatias",
    url: "https://bhatias.ca/",
    category: "E-Commerce · Canada",
    desc: "E-commerce storefront for a Canadian retail business. Product catalog, cart, and checkout with a clean modern UI.",
    tags: ["E-Commerce", "Retail", "Canada"],
  },
  {
    title: "BYS Beegoo",
    url: "https://bys.beegoo.app/",
    category: "Delivery · Mobile Web",
    desc: "Delivery and logistics web app under the Beegoo platform. Order tracking, driver management, and customer portal.",
    tags: ["Delivery", "Logistics", "App"],
  },
  {
    title: "MOJADOO",
    url: "https://mojadoo.com/",
    category: "IT Services · Company Site",
    desc: "The MOJADOO company website — cybersecurity, hosting, domain services, and digital solutions for Philippine businesses.",
    tags: ["IT Services", "Company", "Philippines"],
  },
  {
    title: "Kabby",
    url: "https://kabby.ca/",
    category: "Ride-Hailing · Canada",
    desc: "Ride-hailing platform for the Canadian market. Booking interface, driver onboarding, and real-time trip management.",
    tags: ["Ride-Hailing", "Transport", "Canada"],
  },
  {
    title: "Taskaroos",
    url: "https://taskaroos.com/",
    category: "Task Management · SaaS",
    desc: "Task and project management SaaS platform. Team collaboration, task assignment, deadlines, and progress tracking.",
    tags: ["SaaS", "Productivity", "Teams"],
  },
]

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#030d1a] text-white">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden py-24 border-b border-white/5">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-700/15 rounded-full blur-[100px]" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <Badge className="bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]/20 mb-5">Portfolio</Badge>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-5">
            Work That{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fbbf24] to-orange-400">
              Ships.
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A selection of live projects — from fintech and POS systems to ride-hailing and e-commerce platforms.
            Each one built, deployed, and maintained end-to-end.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.url} {...project} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/5 py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Have a Project in Mind?</h2>
          <p className="text-slate-400 mb-8">
            Let&apos;s build something together. Fast turnaround, clean code, real results.
          </p>
          <Button size="lg" className="bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold px-10" asChild>
            <Link href="/contact">
              Start a Conversation <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
