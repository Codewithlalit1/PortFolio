"use client"

import React from "react"
import { motion } from "framer-motion"
import { Users, Megaphone, Flag, Award } from "lucide-react"

const positions = [
  { 
    role: "Student Placement Coordinator Trainee", 
    org: "Training & Placement Cell", 
    duration: "Aug 2025 – Present",
    icon: Users
  },
  { 
    role: "Co-coordinator", 
    org: "IIIT Kernel (Alumni–Student Connect Club)", 
    duration: "June 2025 – Present", 
    icon: Megaphone
  },
  { 
    role: "Hackathon & Competition Lead", 
    org: "College and Tech companies", 
    duration: "Aug 2024 – Present", 
    icon: Flag
  },
  { 
    role: "Captain", 
    org: "College Athletic Team", 
    duration: "Aug 2025 – Present", 
    icon: Award
  },
   {
    role: "Class Representative",
    org: "CSE Batch '27",
    duration: "Aug 2023 – Present",
    icon: Users
  }
]

export function PositionsSection() {
  return (
    <section id="positions" className="py-20 w-full relative">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600">
            Positions of Responsibility
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {positions.map((pos, index) => (
             <motion.div
               key={index}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.4, delay: index * 0.1 }}
               className="group p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-cyan-500/50 transition-all hover:shadow-[0_0_30px_-10px_rgba(6,182,212,0.3)]"
             >
                <div className="p-3 w-fit rounded-lg bg-cyan-500/10 text-cyan-400 mb-4 group-hover:bg-cyan-500/20 transition-colors">
                  <pos.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{pos.role}</h3>
                <p className="text-neutral-400 font-medium">{pos.org}</p>
                {pos.duration && <p className="text-sm text-neutral-500 mt-2">{pos.duration}</p>}
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
