"use client"

import { useEffect, useRef, useState } from "react"

export function useInView(threshold = 0.15) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

export function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useInView()
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${className}`}>
      {children}
    </div>
  )
}

export function SkillBar({ label, level, color = "from-[#fbbf24] to-orange-400" }: { label: string; level: number; color?: string }) {
  const [w, setW] = useState(0)
  const { ref, visible } = useInView(0.3)
  useEffect(() => { if (visible) setTimeout(() => setW(level), 100) }, [visible, level])
  return (
    <div ref={ref} className="group">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-slate-300 font-medium group-hover:text-white transition-colors">{label}</span>
        <span className="text-slate-500 font-mono">{w > 0 ? `${level}%` : "—"}</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out`} style={{ width: `${w}%` }} />
      </div>
    </div>
  )
}

export function TypeWriter({ words }: { words: string[] }) {
  const [idx, setIdx] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const word = words[idx]
    const speed = deleting ? 40 : 80
    const timeout = setTimeout(() => {
      if (!deleting && text === word) { setTimeout(() => setDeleting(true), 1800); return }
      if (deleting && text === "") { setDeleting(false); setIdx((i) => (i + 1) % words.length); return }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, speed)
    return () => clearTimeout(timeout)
  }, [text, deleting, idx, words])
  return <span className="text-[#fbbf24]">{text}<span className="animate-pulse">|</span></span>
}

export const topSkills = [
  { label: "n8n · AI Automation · Vibe Coding", level: 92, color: "from-violet-400 to-purple-600" },
  { label: "Linux / Server Infrastructure", level: 90, color: "from-blue-400 to-blue-600" },
  { label: "Cybersecurity (pfSense, IPFire, OPNsense)", level: 88, color: "from-red-400 to-red-600" },
  { label: "VOIP / Asterisk PBX / Vicidial", level: 87, color: "from-green-400 to-green-600" },
  { label: "Cloud (AWS, DigitalOcean, GCP)", level: 85, color: "from-sky-400 to-sky-600" },
  { label: "Web Development (PHP, JS, Next.js)", level: 82, color: "from-teal-400 to-teal-600" },
  { label: "CMS (WordPress, Shopify, Magento)", level: 80, color: "from-orange-400 to-orange-600" },
  { label: "Mobile App Development", level: 72, color: "from-cyan-400 to-cyan-600" },
  { label: "Graphic Design (Photoshop, Illustrator)", level: 68, color: "from-pink-400 to-pink-600" },
]

export const skillGroups = [
  { label: "AI & Automation", color: "from-violet-500 to-purple-700", skills: ["n8n", "AI Automation", "Vibe Coding", "Workflow Automation", "LLM Integration", "Prompt Engineering"] },
  { label: "Infrastructure & OS", color: "from-blue-500 to-blue-700", skills: ["Windows Server", "Ubuntu", "CentOS", "Linux", "LAN/WAN", "Firewall", "DNS"] },
  { label: "Cybersecurity", color: "from-red-500 to-red-700", skills: ["IPFire", "OPNsense", "pfSense", "OpenWRT", "Firewall Mgmt"] },
  { label: "VOIP & Telephony", color: "from-green-500 to-green-700", skills: ["Asterisk PBX", "Vicidial", "GoAutoDial", "Call Center Ops"] },
  { label: "Cloud & DevOps", color: "from-indigo-500 to-indigo-700", skills: ["AWS", "DigitalOcean", "OVH", "Google Cloud", "Git", "GitHub", "Docker"] },
  { label: "Web & Hosting", color: "from-sky-500 to-sky-700", skills: ["cPanel", "Plesk", "Apache", "Nginx", "DNS Server", "SSL"] },
  { label: "Development", color: "from-teal-500 to-teal-700", skills: ["HTML5", "CSS3", "PHP", "MySQL", "JavaScript", "Python", "Next.js", "React"] },
  { label: "CMS Platforms", color: "from-orange-500 to-orange-700", skills: ["WordPress", "Joomla", "Magento", "Shopify", "OpenCart", "Wix", "HubSpot"] },
  { label: "Design & Media", color: "from-pink-500 to-pink-700", skills: ["Photoshop", "Illustrator", "GIMP", "Dreamweaver"] },
  { label: "Mobile & App Dev", color: "from-cyan-500 to-cyan-700", skills: ["Android", "iOS", "Cross-Platform"] },
  { label: "Hardware & Other", color: "from-slate-500 to-slate-700", skills: ["CCTV Installation", "Dell Switches", "Automotive Mechanics", "Office 365"] },
]

export const experiences = [
  { period: "2018 – 2021", role: "IT Manager", company: "WLC-Life / Jogexpress", location: "AppleOne Equicom Tower, Cebu City", desc: "Led full IT operations for BPO and delivery services. Managed servers, networks, and team of technicians." },
  { period: "2017 – 2018", role: "IT Manager", company: "Hi-Life Marketing Inc.", location: "Gagfa Tower, Mabolo, Cebu City", desc: "Oversaw IT infrastructure, network security, and system administration for marketing operations." },
  { period: "2015 – 2016", role: "System Administrator", company: "IvoxBPO Inc.", location: "JDN Building, Banilad, Mandaue City", desc: "Managed Linux/Windows servers, VOIP systems, and call center infrastructure." },
  { period: "2015", role: "IT Support", company: "TYF – Taking You Forward", location: "A.S. Fortuna, Banilad, Mandaue City", desc: "Provided technical support and maintained network systems." },
  { period: "2013 – 2014", role: "System Admin / Consultant", company: "Freelancer — BM Solutions", location: "Remote / Cebu City", desc: "Vicidial/Dialer systems, Linux Ubuntu/CentOS administration and consulting." },
  { period: "Sep 2012 – Mar 2013", role: "System Administrator", company: "Outsource to Philippines", location: "Capitol, Cebu City", desc: "Managed call center infrastructure and VOIP systems." },
  { period: "Jan – Aug 2012", role: "System Administrator", company: "Directel Access", location: "Mantuyong, Mandaue City", desc: "Server and network administration for telecom operations." },
  { period: "Jul – Oct 2011", role: "System Administrator", company: "Biztel Direct / SecureTel Solutions", location: "Mantuyong, Mandaue City", desc: "System administration and technical support." },
]

export const education = [
  { year: "2008", degree: "BS Industrial Technology — IT Major (Computer Technology)", school: "Cebu Technological University", location: "R. Palma St., Cebu City" },
  { year: "2005", degree: "Basic Automotive Mechanics (6-Month Vocational)", school: "Abellana National School", location: "Osmena Blvd, Cebu City" },
  { year: "2004", degree: "Secondary Education", school: "Lahug Night High School", location: "Gorordo Ave, Lahug, Cebu City" },
  { year: "2000", degree: "Elementary Education", school: "Lahug Elementary School", location: "Gorordo Ave, Lahug, Cebu City" },
]

export const seminars = [
  "Basic Training Course for Unit Leaders — Cebu Technological University",
  "Substance Abuse Prevention Week Seminar — Cebu Technological University",
  "Drug Abuse Seminar — Cebu Technological University",
  "Effective Communication Leadership Seminar — Cebu Technological University",
  "Discipleship Training Seminar — Cebu Christian Center Church, Capitol Hills",
  "The Great Question of Life — ICI Ministries, Metro Manila",
]

export const organizations = [
  { year: "2005", role: "President", org: "Philippine Junior Jaycees Chamber Inc.", location: "Cebu Technological University" },
  { year: "2006", role: "Member", org: "Rotaract Club", location: "Cebu Technological University" },
  { year: "2005", role: "Youth Leader", org: "Discipleship and Youth Ministry", location: "Cebu Christian Center Church" },
]
