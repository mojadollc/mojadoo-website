"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MapPin, Mail, Phone, Briefcase, GraduationCap, Award, Users, ChevronRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  FadeUp, SkillBar, TypeWriter,
  topSkills, skillGroups, experiences, education, seminars, organizations,
} from "@/components/cv/cv-data"

const stats = [
  { value: "15+", label: "Years in IT" },
  { value: "50+", label: "Projects Built" },
  { value: "8", label: "Companies Served" },
  { value: "∞", label: "Problems Solved" },
]

export default function CVPage() {
  return (
    <div className="min-h-screen bg-[#030d1a] text-white overflow-x-hidden">
      <Navigation />

      {/* ══════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* animated grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "50px 50px" }} />

        {/* glow orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-violet-700/20 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: "4s" }} />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-700/15 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: "6s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#fbbf24]/5 rounded-full blur-[100px]" />

        <div className="relative max-w-6xl mx-auto px-6 py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT — text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-green-400/10 border border-green-400/20 rounded-full px-4 py-1.5 text-xs text-green-300 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Open to opportunities · Remote &amp; On-site
              </div>

              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-3">
                Mojado<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fbbf24] via-orange-400 to-yellow-300">
                  Aristutole
                </span>
              </h1>

              <div className="text-xl text-slate-300 font-medium mb-2 h-8">
                <TypeWriter words={["IT Manager", "System Administrator", "Full-Stack Developer", "AI Automation Engineer", "Vibe Coder", "Cybersecurity Expert"]} />
              </div>

              <p className="text-slate-500 text-sm font-mono mb-8 tracking-wide">
                n8n · AI Automation · Vibe Coding · 15+ Years · Cebu, PH
              </p>

              <div className="flex flex-col gap-2 mb-8 text-sm">
                <span className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-4 h-4 text-[#fbbf24] shrink-0" />
                  1505 Salinas Drive Ext, Lahug, Cebu City 6000, Philippines
                </span>
                <a href="mailto:dash.mojado@gmail.com" className="flex items-center gap-2 text-slate-400 hover:text-[#fbbf24] transition-colors">
                  <Mail className="w-4 h-4 text-[#fbbf24] shrink-0" />
                  dash.mojado@gmail.com
                </a>
                <span className="flex items-center gap-2 text-slate-400">
                  <Phone className="w-4 h-4 text-[#fbbf24] shrink-0" />
                  WhatsApp +63 961 617 5660
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button className="bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold px-6" asChild>
                  <Link href="/contact">Hire Me <ExternalLink className="ml-2 w-4 h-4" /></Link>
                </Button>

              </div>
            </div>

            {/* RIGHT — profile card */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* outer glow ring */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#fbbf24]/30 via-violet-500/20 to-blue-500/20 blur-xl scale-110" />

                <div className="relative bg-white/[0.04] border border-white/10 rounded-3xl p-8 backdrop-blur-sm w-80">
                  {/* avatar */}
                  <div className="relative mx-auto w-36 h-36 mb-6">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#fbbf24] to-orange-500 p-[2px]">
                      <div className="w-full h-full rounded-2xl overflow-hidden bg-[#030d1a]">
                        <img src="/placeholder-user.jpg" alt="Mojado Aristutole" className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none"
                            const p = e.currentTarget.parentElement
                            if (p) p.innerHTML = `<div style="width:100%;height:100%;background:linear-gradient(135deg,#051936,#0d3b82);display:flex;align-items:center;justify-content:center;font-size:2.5rem;font-weight:900;color:#fbbf24">MA</div>`
                          }}
                        />
                      </div>
                    </div>
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-[#030d1a] animate-pulse" />
                  </div>

                  <div className="text-center mb-6">
                    <p className="font-bold text-lg text-white">Mojado Aristutole</p>
                    <p className="text-xs text-slate-500 font-mono mt-1">IT Manager · Full-Stack · AI</p>
                  </div>

                  {/* mini stats */}
                  <div className="grid grid-cols-2 gap-3">
                    {stats.map(({ value, label }) => (
                      <div key={label} className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center hover:border-[#fbbf24]/30 transition-colors">
                        <p className="text-xl font-extrabold text-[#fbbf24]">{value}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{label}</p>
                      </div>
                    ))}
                  </div>

                  {/* language chips */}
                  <div className="flex gap-2 mt-4 justify-center">
                    {["English", "Tagalog", "Cebuano"].map((l) => (
                      <span key={l} className="bg-white/5 border border-white/10 text-[10px] text-slate-400 rounded-full px-2.5 py-1">{l}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          ABOUT / OBJECTIVE
      ══════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-[#fbbf24]/20 transition-colors">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-1 h-8 bg-gradient-to-b from-[#fbbf24] to-orange-500 rounded-full" />
                  <h2 className="text-2xl font-bold">About Me</h2>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Seasoned IT professional with 15+ years managing enterprise infrastructure, BPO operations, and
                  full-stack development across the Philippines. I thrive on solving complex technical challenges —
                  from hardening network security with pfSense and IPFire, to orchestrating AI workflows with n8n,
                  to shipping production apps. My approach is <span className="text-white font-medium">vibe coding</span> —
                  tackling the most difficult infrastructure problems all the way down to rapid prototyping with the
                  same energy and precision. I can do it.
                </p>
              </div>

              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-[#fbbf24]/20 transition-colors">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-1 h-8 bg-gradient-to-b from-violet-400 to-purple-600 rounded-full" />
                  <h2 className="text-2xl font-bold">Personal</h2>
                </div>
                <div className="space-y-3">
                  {[
                    ["Born", "Aug 28, 1987"],
                    ["Status", "Married"],
                    ["Citizen", "Filipino"],
                    ["Religion", "Christian"],
                    ["Gender", "Male"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm">
                      <span className="text-slate-600 uppercase tracking-widest text-[10px] self-center">{k}</span>
                      <span className="text-slate-300 font-medium">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SKILL PROFICIENCY
      ══════════════════════════════════════════════ */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-1 h-8 bg-gradient-to-b from-[#fbbf24] to-orange-500 rounded-full" />
              <h2 className="text-3xl font-bold">Skill Proficiency</h2>
              <div className="flex-1 h-px bg-white/5" />
            </div>
          </FadeUp>

          <div className="grid lg:grid-cols-2 gap-8">
            <FadeUp delay={100}>
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 space-y-5">
                {topSkills.slice(0, 5).map((s) => <SkillBar key={s.label} {...s} />)}
              </div>
            </FadeUp>
            <FadeUp delay={200}>
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 space-y-5">
                {topSkills.slice(5).map((s) => <SkillBar key={s.label} {...s} />)}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SKILLS GRID
      ══════════════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-1 h-8 bg-gradient-to-b from-violet-400 to-purple-600 rounded-full" />
              <h2 className="text-3xl font-bold">Skills &amp; Expertise</h2>
              <div className="flex-1 h-px bg-white/5" />
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillGroups.map(({ label, color, skills }, i) => (
              <FadeUp key={label} delay={i * 50}>
                <div className="group bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all duration-300 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-2 h-8 rounded-full bg-gradient-to-b ${color}`} />
                    <span className="font-bold text-sm text-white">{label}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((s) => (
                      <span key={s} className="bg-white/5 border border-white/[0.08] text-xs text-slate-400 rounded-lg px-2.5 py-1 hover:bg-white/10 hover:text-white transition-colors cursor-default">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          WORK EXPERIENCE TIMELINE
      ══════════════════════════════════════════════ */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="flex items-center gap-3 mb-12">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full" />
              <h2 className="text-3xl font-bold">Work Experience</h2>
              <div className="flex-1 h-px bg-white/5" />
            </div>
          </FadeUp>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#fbbf24]/60 via-blue-500/30 to-transparent" />

            <div className="space-y-6 pl-16">
              {experiences.map((exp, i) => (
                <FadeUp key={i} delay={i * 60}>
                  <div className="relative group">
                    {/* dot */}
                    <div className="absolute -left-[2.65rem] top-5 w-4 h-4 rounded-full border-2 border-[#fbbf24] bg-[#030d1a] group-hover:bg-[#fbbf24] group-hover:scale-125 transition-all duration-300" />
                    {/* card */}
                    <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-[#fbbf24]/30 hover:bg-white/[0.05] transition-all duration-300">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                        <div>
                          <h3 className="font-bold text-lg text-white">{exp.role}</h3>
                          <p className="text-blue-400 font-medium text-sm">{exp.company}</p>
                        </div>
                        <span className="bg-[#fbbf24]/10 border border-[#fbbf24]/20 text-[#fbbf24] text-xs font-mono rounded-full px-3 py-1 shrink-0">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                        <MapPin className="w-3 h-3" /> {exp.location}
                      </p>
                      <p className="text-sm text-slate-400 leading-relaxed">{exp.desc}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          EDUCATION
      ══════════════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-1 h-8 bg-gradient-to-b from-teal-400 to-teal-600 rounded-full" />
              <h2 className="text-3xl font-bold">Education</h2>
              <div className="flex-1 h-px bg-white/5" />
            </div>
          </FadeUp>

          <div className="grid sm:grid-cols-2 gap-4">
            {education.map((ed, i) => (
              <FadeUp key={i} delay={i * 80}>
                <div className="flex gap-5 bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-teal-500/30 transition-all h-full">
                  <div className="shrink-0 w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 font-extrabold text-sm">
                    {ed.year}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white leading-snug mb-1">{ed.degree}</p>
                    <p className="text-sm text-teal-400 font-medium">{ed.school}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" /> {ed.location}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SEMINARS + ORGS (side by side)
      ══════════════════════════════════════════════ */}
      <section className="py-20 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10">

            <FadeUp>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-orange-400 to-orange-600 rounded-full" />
                <h2 className="text-2xl font-bold">Seminars &amp; Trainings</h2>
              </div>
              <div className="space-y-3">
                {seminars.map((s, i) => (
                  <div key={i} className="flex items-start gap-3 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 hover:border-orange-500/30 transition-colors">
                    <ChevronRight className="w-4 h-4 text-[#fbbf24] shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-400">{s}</span>
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={100}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-pink-400 to-pink-600 rounded-full" />
                <h2 className="text-2xl font-bold">Organizations</h2>
              </div>
              <div className="space-y-4">
                {organizations.map((o, i) => (
                  <div key={i} className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-pink-500/30 transition-all">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-bold text-white">{o.role}</p>
                      <span className="text-xs text-[#fbbf24] font-mono bg-[#fbbf24]/10 border border-[#fbbf24]/20 rounded-full px-2.5 py-0.5">{o.year}</span>
                    </div>
                    <p className="text-sm text-pink-400 font-medium">{o.org}</p>
                    <p className="text-xs text-slate-500 mt-1">{o.location}</p>
                  </div>
                ))}
              </div>

              {/* References */}
              <div className="flex items-center gap-3 mt-10 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-slate-400 to-slate-600 rounded-full" />
                <h2 className="text-2xl font-bold">References</h2>
              </div>
              <div className="space-y-3">
                {[
                  { name: "Hubert Moreto", role: "", contact: "09225605757" },
                  { name: "Archie Garbe", role: "Account Manager / Team Leader, Convergys Philippines", contact: "09333363985" },
                ].map((ref) => (
                  <div key={ref.name} className="flex items-center gap-4 bg-white/[0.03] border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-all">
                    <div className="w-10 h-10 rounded-full bg-[#fbbf24]/10 border border-[#fbbf24]/20 flex items-center justify-center text-[#fbbf24] font-bold text-sm shrink-0">
                      {ref.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-white">{ref.name}</p>
                      {ref.role && <p className="text-xs text-slate-500">{ref.role}</p>}
                      <p className="text-xs text-blue-400 font-medium mt-0.5">{ref.contact}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          CTA
      ══════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/5">
        <FadeUp>
          <div className="max-w-2xl mx-auto px-6 text-center">
            <div className="text-5xl mb-4">👋</div>
            <h2 className="text-3xl font-extrabold mb-3">Let&apos;s Work Together</h2>
            <p className="text-slate-400 mb-8">
              Whether it&apos;s a complex infrastructure project, an AI automation workflow, or a full product build —
              I&apos;m ready. Let&apos;s talk.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button className="bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold px-8" asChild>
                <Link href="/contact">Get In Touch</Link>
              </Button>
              <Button variant="outline" className="border-white/15 text-slate-300 hover:bg-white/5 bg-transparent px-8" asChild>
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </div>
        </FadeUp>
      </section>

      <Footer />
    </div>
  )
}
