import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Shield, Server, Globe, ArrowRight, CheckCircle, Code2,
  Smartphone, Palette, Terminal, Cpu, Zap, Lock, HeadphonesIcon
} from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "MOJADOO - Digital Solutions Provider Philippines",
  description: "Enterprise cybersecurity, web hosting, domain services, mobile app development, and web development in Philippines.",
  alternates: { canonical: "/" },
}

const services = [
  {
    icon: Shield,
    title: "Cybersecurity",
    desc: "Enterprise-grade threat protection, firewall management, and security audits.",
    href: "/cybersecurity",
    color: "from-blue-600 to-blue-800",
  },
  {
    icon: Server,
    title: "Web Hosting",
    desc: "99.9% uptime SLA, SSD storage, cPanel/Plesk, cloud & dedicated servers.",
    href: "/hosting",
    color: "from-indigo-600 to-indigo-800",
  },
  {
    icon: Globe,
    title: "Domain Services",
    desc: "Register, transfer, and manage domains with full DNS control.",
    href: "/domains",
    color: "from-violet-600 to-violet-800",
  },
  {
    icon: Smartphone,
    title: "Mobile App Dev",
    desc: "iOS & Android apps, cross-platform development, App Store deployment.",
    href: "/contact",
    color: "from-sky-600 to-sky-800",
  },
  {
    icon: Code2,
    title: "Web Development",
    desc: "Modern responsive websites, e-commerce, CMS integration, SEO-ready.",
    href: "/contact",
    color: "from-teal-600 to-teal-800",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    desc: "Logo design, brand identity, UI/UX, and marketing materials.",
    href: "/contact",
    color: "from-emerald-600 to-emerald-800",
  },
]

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "99.9%", label: "Uptime Guarantee" },
  { value: "24/7", label: "Expert Support" },
]

const techStack = [
  "AWS", "DigitalOcean", "Linux", "pfSense", "Asterisk PBX",
  "WordPress", "Shopify", "Next.js", "React", "PHP", "MySQL", "Docker",
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#030d1a] text-white">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden flex items-center">
        {/* Animated grid bg */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Glow blobs */}
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-700/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-indigo-700/20 rounded-full blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-6 py-14 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-5">
              Digital
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#fbbf24] to-orange-400">
                Solutions
              </span>
              That Scale.
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-6 max-w-lg">
              From cybersecurity and cloud infrastructure to mobile apps and web development —
              full-stack IT expertise for businesses that demand reliability.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold px-8" asChild>
                <Link href="/contact">Start a Project <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent px-8" asChild>
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </div>

          {/* Tech stack floating card */}
          <div className="hidden lg:block">
            <div className="relative bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-6">
                <Terminal className="w-5 h-5 text-[#fbbf24]" />
                <span className="text-sm font-mono text-slate-300">tech_stack.config</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                {techStack.map((t) => (
                  <span key={t} className="bg-white/10 border border-white/10 rounded-md px-3 py-1 text-xs font-mono text-blue-200">
                    {t}
                  </span>
                ))}
              </div>
              <div className="space-y-3">
                {[
                  { icon: Lock, text: "Enterprise Security Standards" },
                  { icon: Zap, text: "High-Performance Infrastructure" },
                  { icon: HeadphonesIcon, text: "24/7 Technical Support" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-sm text-slate-300">
                    <div className="w-7 h-7 rounded-lg bg-[#fbbf24]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-[#fbbf24]" />
                    </div>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-4xl font-extrabold text-[#fbbf24] mb-1">{value}</p>
              <p className="text-sm text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <Badge className="bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]/20 mb-4">Services</Badge>
          <h2 className="text-4xl font-bold mb-4">Everything Your Business Needs</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            End-to-end digital services from a single trusted provider with 10+ years of hands-on experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc, href, color }) => (
            <Link
              key={title}
              href={href}
              className="group relative bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#fbbf24]/40 hover:bg-white/[0.06] transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">{title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              <ArrowRight className="absolute bottom-6 right-6 w-4 h-4 text-slate-600 group-hover:text-[#fbbf24] group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </section>

      {/* Why MOJADOO */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge className="bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]/20 mb-4">Why MOJADOO</Badge>
            <h2 className="text-4xl font-bold mb-6">Built on Real-World IT Experience</h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Over a decade managing BPO infrastructure, call center systems, cloud servers, and enterprise networks
              across the Philippines. Not just a vendor — a technical partner who has done the work.
            </p>
            <ul className="space-y-4">
              {[
                "10+ years as IT Manager & System Administrator",
                "Hands-on with AWS, DigitalOcean, Linux, pfSense, Asterisk",
                "Full-stack: from server rack to mobile app",
                "Cybersecurity-first approach on every project",
                "Direct communication — no outsourcing your project",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                  <CheckCircle className="w-5 h-5 text-[#fbbf24] shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Cpu, title: "Infrastructure", desc: "Linux, Windows Server, LAN/WAN, DNS, Firewall" },
              { icon: Shield, title: "Security", desc: "pfSense, IPFire, OPNsense, OpenWRT, VOIP" },
              { icon: Code2, title: "Development", desc: "PHP, JS, Python, React, Next.js, MySQL" },
              { icon: Globe, title: "Cloud", desc: "AWS, DigitalOcean, OVH, Google Cloud, Git" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
                <Icon className="w-6 h-6 text-[#fbbf24] mb-3" />
                <p className="font-semibold text-sm mb-1">{title}</p>
                <p className="text-xs text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio teaser */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <Badge className="bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]/20 mb-4">Portfolio</Badge>
        <h2 className="text-4xl font-bold mb-4">Real Projects. Real Results.</h2>
        <p className="text-slate-400 max-w-xl mx-auto mb-8">
          From fintech platforms to e-commerce and delivery apps — see the work in action.
        </p>
        <Button size="lg" className="bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold px-10" asChild>
          <Link href="/portfolio">View All Projects <ArrowRight className="ml-2 w-4 h-4" /></Link>
        </Button>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24 bg-gradient-to-br from-[#051936] to-[#0a2a5c]">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Ready to Build Something?</h2>
          <p className="text-slate-300 text-lg mb-8">
            Let's talk about your project. Fast response, honest pricing, real expertise.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold px-10" asChild>
              <Link href="/contact">Get In Touch <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent px-10" asChild>
              <Link href="/cv">View My CV</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
