"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Shield, Server, Globe, LinkIcon, Users, BookOpen, FileText, Briefcase, X, DollarSign, Network, Activity } from "lucide-react"

const navItems = [
  { href: "/cybersecurity", label: "Cybersecurity", icon: Shield },
  { href: "/hosting", label: "Hosting", icon: Server },
  { href: "/domains", label: "Domains", icon: Globe },
  { href: "/portfolio", label: "Portfolio", icon: Briefcase },
  { href: "/blog", label: "Blog", icon: BookOpen },
  { href: "/links", label: "Links", icon: LinkIcon },
  { href: "/pricing", label: "Pricing", icon: DollarSign },
  { href: "/ecosystem", label: "Ecosystem", icon: Network },
  { href: "/status", label: "Status", icon: Activity },
  { href: "/cv", label: "CV", icon: FileText },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#030d1a]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-[#fbbf24] rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-[#030d1a]" />
            </div>
            <span className="text-xl font-extrabold text-white tracking-tight">MOJADOO</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button
              size="sm"
              className="bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold"
              asChild
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-[#030d1a] border-white/10 text-white">
              <div className="flex items-center justify-between mb-8 mt-2">
                <Link href="/" className="flex items-center space-x-2" onClick={() => setIsOpen(false)}>
                  <div className="w-7 h-7 bg-[#fbbf24] rounded-lg flex items-center justify-center">
                    <Shield className="w-4 h-4 text-[#030d1a]" />
                  </div>
                  <span className="text-lg font-extrabold">MOJADOO</span>
                </Link>
              </div>
              <div className="flex flex-col space-y-1">
                {navItems.map((item) => {
                  const active = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        active ? "bg-white/10 text-white" : "text-slate-400 hover:text-white hover:bg-white/5"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
                <div className="pt-4">
                  <Button className="w-full bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold" asChild>
                    <Link href="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
