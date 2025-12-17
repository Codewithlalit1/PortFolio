"use client"

import React from "react"
import { motion } from "framer-motion"
import { ExternalLink, Github, Layers } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "CampusTalk",
    subtitle: "Real-Time Chat Application",
    description: "A robust real-time messaging platform enabling 1-on-1 and group chats with a focus on reliability and zero downtime.",
    tags: ["React", "JavaScript", "MongoDB", "Socket.IO"],
    links: { github: "#", demo: "https://fullstack-chat-application-v9q7.onrender.com/" },
    stats: "100% Uptime"
  },
  {
    title: "Promptify",
    subtitle: "AI Text-to-Image Generator",
    description: "SaaS platform for generating images from text using AI, featuring subscription models and secure authentication.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Razorpay"],
    links: { github: "#", demo: "https://promptify-frontend-saqh.onrender.com/" },
    stats: "Paid Subscriptions"
  },
  {
    title: "ChatFlow",
    subtitle: "AI Assistant on WhatsApp",
    description: "Intelligent WhatsApp chatbot powered by Gemini API, capable of handling offline messages with ultra-low latency.",
    tags: ["Node.js", "Twilio", "Gemini API", "Express"],
    links: { github: "https://github.com/Codewithlalit1/AI-powered-WhatsApp-ChatBot", demo: "#" },
    stats: "<500ms Response"
  }
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32 w-full bg-neutral-950">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-500">
            Featured Projects
          </h2>
          <p className="text-neutral-400 mt-4 max-w-lg mx-auto">
            A selection of projects that demonstrate my technical expertise in building real-time apps and AI integrations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-neutral-900 border-neutral-800 hover:border-neutral-700 transition-all hover:shadow-lg group flex flex-col relative overflow-hidden">
                {/* Main Overlay Link - Prioritize Demo, fallback to Github */}
                <a 
                  href={project.links.demo !== "#" ? project.links.demo : project.links.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-0"
                  aria-label={`View ${project.title}`}
                />
                
                <CardHeader className="relative z-10 pointer-events-none">
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-neutral-800 rounded-lg group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors">
                      <Layers className="w-6 h-6" />
                    </div>
                     <Badge variant="outline" className="border-neutral-700 text-neutral-300">
                        {project.stats}
                     </Badge>
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </CardTitle>
                  <p className="text-sm text-neutral-400 font-medium">{project.subtitle}</p>
                </CardHeader>
                <CardContent className="flex-1 relative z-10 pointer-events-none">
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-neutral-800 text-neutral-300 group-hover:bg-neutral-700">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex gap-4 pt-4 border-t border-neutral-800 relative z-20">
                  <Button variant="ghost" size="sm" className="w-full gap-2 hover:text-white z-20 cursor-pointer" asChild>
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" /> Code
                    </a>
                  </Button>
                   <Button variant="ghost" size="sm" className="w-full gap-2 hover:text-white z-20 cursor-pointer" asChild>
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" /> Demo
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
