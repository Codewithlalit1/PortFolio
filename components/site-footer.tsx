"use client"

import React from "react"

export function SiteFooter() {
  return (
    <footer className="py-8 w-full border-t border-neutral-900 bg-neutral-950 text-center text-neutral-500 text-sm">
      <div className="container mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} Lalit Kumar. All rights reserved.</p>
        <p className="mt-2">Built with React, Next.js, Tailwind CSS & Spline.</p>
      </div>
    </footer>
  )
}
