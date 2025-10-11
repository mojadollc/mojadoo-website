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
    <section className="relative overflow-hidden h-80">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900" style={{background: 'linear-gradient(to bottom right, #051936, #041428, #0f172a)'}}>
        <div className="absolute inset-0 bg-black/10"></div>
        {/* Floating particles */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-300/30 rounded-full animate-bounce"></div>
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-white/40 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-yellow-300/20 rounded-full animate-bounce" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-white/30 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
        </div>
        {/* Gradient overlay animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
      </div>
      
      <div className="relative h-full flex items-center justify-center px-4">
        <div className="text-center text-white max-w-4xl mx-auto">
          <div className="animate-fade-in opacity-100">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-yellow-300">{title}</span>
              {subtitle && (
                <span className="block text-xl md:text-2xl lg:text-3xl text-white/95 mt-2">
                  {subtitle}
                </span>
              )}
            </h1>
          </div>
          
          {description && (
            <div className="animate-fade-in opacity-100" style={{animationDelay: '0.2s'}}>
              <p className="text-base md:text-lg text-white/90 mb-6 max-w-2xl mx-auto">
                {description}
              </p>
            </div>
          )}
          
          {children && (
            <div className="animate-fade-in opacity-100" style={{animationDelay: '0.4s'}}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}