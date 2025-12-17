"use client"

import { SplineScene } from "@/components/ui/spline-scene"
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"

export function SplineHero() {
  return (
    <Card className="w-full h-screen bg-black/[0.96] relative overflow-hidden border-none shadow-none rounded-none">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

      <div className="flex flex-col md:flex-row h-full">
        {/* Left content */}
        <div className="flex-1 p-8 md:pl-20 relative z-10 flex flex-col justify-center pointer-events-none md:pointer-events-auto">
          <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
            Lalit Kumar
          </h1>
          <h2 className="text-xl md:text-2xl mt-4 text-cyan-400 font-semibold tracking-wide">
            Computer Science Undergraduate
          </h2>
          <p className="mt-4 text-neutral-300 max-w-lg text-lg leading-relaxed">
            Building the future with React, AI, and intuitive design.
            Full-stack developer passionate about creating immersive web experiences.
          </p>
        </div>

        {/* Right content - Spline Scene */}
        <div className="flex-1 relative hidden md:block">
           {/* Scene URL provided by user */}
          <SplineScene scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" className="w-full h-full" />
        </div>
      </div>
      
      {/* Mobile visible scene background or simpler fallback if needed, but keeping unified for now */}
    </Card>
  )
}
