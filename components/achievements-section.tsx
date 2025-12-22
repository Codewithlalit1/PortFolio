"use client"

import React from "react"
import { motion } from "framer-motion"
import { Trophy, Award, Medal, Star, GraduationCap } from "lucide-react"

const achievements = [
  { title: "1st Runner-Up at Reckon 6.0", description: "National Hackathon - Built an innovative solution", icon: Trophy, color: "text-yellow-500" },
  { title: "4th Place at HackTheChain", description: "Competed against 400+ teams globally", icon: Award, color: "text-blue-400" },
  { title: "Finalist at HackX", description: "Manipal University - Top tier competition", icon: Medal, color: "text-purple-400" },
  { title: "Top 4000 Globally", description: "AlgoUniversity Coding Challenge", icon: Star, color: "text-green-400" },
  { title: "2-Star CodeChef Rating", description: "Max Rating: 1500+ (Competitive Programming)", icon: CodeChefIcon, color: "text-orange-400" }, // Custom icon below
  { title: "Reliance Foundation Scholar", description: "Selected for prestigious scholarship", icon: GraduationCap, color: "text-red-500" },
  { title: "National Government Scholar", description: "Awarded for outstanding academic performance", icon: GraduationCap, color: "text-indigo-500" },
]

// Simple placeholder icon for CodeChef if needed, or use a generic one
function CodeChefIcon(props: React.SVGProps<SVGSVGElement>) {
  return <Star {...props} /> 
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 w-full bg-neutral-950 border-t border-neutral-900">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-12">Achievements</h2>
        
        <div className="grid gap-6">
          {achievements.map((item, index) => (
             <motion.div
               key={index}
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.5, delay: index * 0.1 }}
               className="flex items-center gap-6 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:bg-neutral-800/50 transition-colors"
             >
                <div className={`p-3 rounded-full bg-neutral-800 ${item.color} bg-opacity-20`}>
                   <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div>
                   <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                   <p className="text-neutral-400">{item.description}</p>
                </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
