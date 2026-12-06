import Link from "next/link"
import { Shield, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#020b16] border-t border-white/5 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#fbbf24] rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#030d1a]" />
              </div>
              <span className="text-xl font-extrabold">MOJADOO</span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              Full-stack IT solutions — cybersecurity, hosting, domains, web & mobile development.
              Based in Cebu City, Philippines.
            </p>
            <div className="space-y-2 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#fbbf24]" />
                <a href="mailto:dash.mojado@gmail.com" className="hover:text-white transition-colors">
                  dash.mojado@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#fbbf24]" />
                <span>+63 961 617 5660</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#fbbf24]" />
                <span>Lahug, Cebu City, Philippines</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-sm uppercase tracking-widest">Services</h3>
            <div className="space-y-2.5">
              {[
                { href: "/cybersecurity", label: "Cybersecurity" },
                { href: "/hosting", label: "Web Hosting" },
                { href: "/domains", label: "Domain Services" },
                { href: "/contact", label: "Mobile App Dev" },
                { href: "/contact", label: "Web Development" },
                { href: "/contact", label: "Graphic Design" },
              ].map(({ href, label }) => (
                <Link key={label} href={href} className="block text-sm text-slate-500 hover:text-white transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-sm uppercase tracking-widest">Company</h3>
            <div className="space-y-2.5">
              {[
                { href: "/portfolio", label: "Portfolio" },
                { href: "/pricing", label: "Pricing" },
                { href: "/ecosystem", label: "Ecosystem" },
                { href: "/blog", label: "Blog" },
                { href: "/links", label: "Useful Links" },
                { href: "/cv", label: "CV / Resume" },
                { href: "/contact", label: "Contact" },
              ].map(({ href, label }) => (
                <Link key={label} href={href} className="block text-sm text-slate-500 hover:text-white transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Tech */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-sm uppercase tracking-widest">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {["AWS", "Linux", "pfSense", "Next.js", "PHP", "MySQL", "WordPress", "Shopify", "Docker", "Git"].map((t) => (
                <span key={t} className="bg-white/5 border border-white/10 text-xs text-slate-400 rounded-md px-2.5 py-1">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-600">
          <p>&copy; {currentYear} MOJADOO. All rights reserved.</p>
          <p>Cebu City, Philippines · Remote Services Worldwide</p>
        </div>
      </div>
    </footer>
  )
}
