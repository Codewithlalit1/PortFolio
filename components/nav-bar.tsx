"use client"

import React from "react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { Home, User, Briefcase, Code, GraduationCap, Mail, FileText } from "lucide-react"

export function NavBar() {
  const navItems = [
    { name: "Home", icon: Home, href: "#hero" },
    { name: "About", icon: User, href: "#about" },
    { name: "Education", icon: GraduationCap, href: "#education" },
    { name: "Projects", icon: Briefcase, href: "#projects" },
    { name: "Skills", icon: Code, href: "#skills" },
    { name: "Contact", icon: Mail, href: "#contact" },
  ]

  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] hidden md:block">
      <div className="flex items-center gap-2 p-2 rounded-full border border-neutral-800 bg-neutral-950/50 backdrop-blur-xl shadow-lg">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            aria-label={item.name}
            className={cn(
              "p-3 rounded-full hover:bg-neutral-800 transition-colors text-neutral-400 hover:text-white"
            )}
          >
            <item.icon className="w-5 h-5" />
          </Link>
        ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume"
            className={cn(
              "p-3 rounded-full bg-primary hover:bg-primary/90 transition-colors text-primary-foreground ml-2"
            )}
            title="Download Resume"
          >
            <FileText className="w-5 h-5" />
          </a>
      </div>
    </div>
  )
}
