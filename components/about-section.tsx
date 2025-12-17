"use client"

import React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { FileDown } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 w-full relative bg-neutral-950/50 backdrop-blur-3xl border-y border-neutral-900/50">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row gap-12 items-center"
        >
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
              About Me
            </h2>
            <p className="text-lg text-neutral-400 leading-relaxed">
              I am a pre final-year Computer Science student at <span className="text-white font-medium">IIIT Kota</span> with a passion for building scalable, high-performance web applications.
            </p>
            <p className="text-lg text-neutral-400 leading-relaxed">
             With a solid foundation in <span className="text-white font-medium">Data Structures and Algorithms</span> and full-stack development, I enjoy transforming complex problems into simple, elegant, and efficient solutions. Beyond coding, I actively engage in leading teams, organizing hackathons, and exploring emerging technologies in AI and modern software development.
            </p>
            
            <div className="pt-4 pb-2">
                <Button className="bg-white text-black hover:bg-neutral-200" size="lg" asChild>
                  <a href="/resume.pdf" download="Lalit_Kumar_Resume.pdf">
                    <FileDown className="mr-2 h-4 w-4" /> Download Resume
                  </a>
                </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-neutral-900/50 border border-neutral-800">
                <h3 className="text-2xl font-bold text-white">Full Stack Developer</h3>
                <p className="text-sm text-neutral-500"></p>
              </div>
               <div className="p-4 rounded-xl bg-neutral-900/50 border border-neutral-800">
                <h3 className="text-2xl font-bold text-white">Competitive Programmer</h3>
                <p className="text-sm text-neutral-500"></p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 relative w-full h-[400px] rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900/30 group">
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-purple-500/10 to-pink-500/10 z-10 mix-blend-overlay" />
             <img 
               src="/lalit-profile.png" 
               alt="Lalit Kumar"
               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
