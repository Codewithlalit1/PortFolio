"use client"

import React from "react"
import { motion } from "framer-motion"
import { Calendar, GraduationCap, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function EducationSection() {
  return (
    <section id="education" className="py-20 w-full relative">
       <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] pointer-events-none" />
      <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          Education
        </motion.h2>

        <div className="relative border-l border-neutral-800 ml-4 md:ml-0 space-y-12">
          <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="relative md:ml-12 pl-8 md:pl-0"
          >
            <div className="absolute -left-[5px] md:-left-[53px] top-0 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-neutral-900" />
            <Card className="bg-neutral-900/50 border-neutral-800 backdrop-blur-sm">
              <CardHeader>
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <CardTitle className="text-xl md:text-2xl text-blue-400">Bachelor of Technology</CardTitle>
                    <p className="text-lg text-white font-medium mt-1">Computer Science & Engineering</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    CGPA: 8.2
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4 text-sm text-neutral-400">
                    <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" />
                        Indian Institute of Information Technology, Kota
                    </div>
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        2023 – 2027
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Kota, Rajasthan
                    </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
