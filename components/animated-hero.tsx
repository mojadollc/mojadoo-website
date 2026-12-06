"use client"

import { ReactNode } from "react"

interface AnimatedHeroProps {
  title: string
  subtitle?: string
  description?: string
  children?: ReactNode
}

export function AnimatedHero({ title, subtitle, description, children }: AnimatedHeroProps) {
  return (
    <section className="relative overflow-hidden py-20 bg-[#030d1a]">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-700/15 rounded-full blur-[100px]" />

      <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          {title && <span className="text-[#fbbf24]">{title}</span>}
          {subtitle && (
            <span className={`block ${title ? "text-3xl md:text-4xl text-white mt-2" : "text-[#fbbf24]"}`}>
              {subtitle}
            </span>
          )}
        </h1>
        {description && (
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-6">{description}</p>
        )}
        {children}
      </div>
    </section>
  )
}
