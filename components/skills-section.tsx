"use client"

import React from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const skillsData = {
  Languages: ["Java", "Python", "C++", "C", "JavaScript", "TypeScript"],
  Web: ["HTML", "CSS", "React.js", "Tailwind CSS", "Node.js", "Express.js"],
  Databases: ["MySQL", "MongoDB"],
  "Core CS": ["DSA", "OOP", "OS", "DBMS"],
  Tools: ["Git", "GitHub", "VS Code", "Postman"]
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 w-full relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20 pointer-events-none" />
      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-5xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Technical Skills</h2>
          <p className="text-neutral-400">A comprehensive toolkit for full-stack development.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skillsData).map(([category, skills], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="bg-neutral-900/40 border-neutral-800 backdrop-blur-sm h-full hover:border-neutral-700 transition-colors">
                <CardHeader>
                  <CardTitle className="text-xl text-blue-400 text-center">{category}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap justify-center gap-2">
                  {skills.map(skill => (
                    <Badge key={skill} variant="secondary" className="bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:text-white transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
