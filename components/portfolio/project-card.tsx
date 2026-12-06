"use client"

import { ExternalLink } from "lucide-react"
import { useState } from "react"

interface ProjectCardProps {
  title: string
  url: string
  category: string
  desc: string
  tags: string[]
}

export function ProjectCard({ title, url, category, desc, tags }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false)
  const screenshotSrc = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden hover:border-[#fbbf24]/40 hover:bg-white/[0.05] transition-all duration-300 flex flex-col"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[#051936]/60">
        {!imgFailed ? (
          <img
            src={screenshotSrc}
            alt={`${title} screenshot`}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#051936] to-[#0a2a5c]">
            <span className="text-4xl font-extrabold text-[#fbbf24]/40">{title[0]}</span>
            <span className="text-xs text-slate-500 font-mono">{url.replace("https://", "")}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-[#030d1a]/0 group-hover:bg-[#030d1a]/30 transition-colors flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#fbbf24] text-[#030d1a] rounded-full p-3">
            <ExternalLink className="w-5 h-5" />
          </div>
        </div>
        <div className="absolute top-3 left-3">
          <span className="bg-[#030d1a]/80 backdrop-blur-sm border border-white/10 text-xs text-slate-300 rounded-full px-3 py-1">
            {category}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-xl text-white">{title}</h3>
          <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-[#fbbf24] transition-colors shrink-0 mt-1" />
        </div>
        <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-1">{desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span key={tag} className="bg-white/5 border border-white/10 text-xs text-slate-400 rounded-md px-2.5 py-1">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  )
}
