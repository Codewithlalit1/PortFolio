"use client"

import React from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Mail, Phone, Linkedin, Github, Send } from "lucide-react"
import emailjs from "@emailjs/browser"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { toast } from "sonner"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
})
export function ContactSection() {
  const [isLoading, setIsLoading] = useState(false)
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    
    // REPLACE THESE WITH YOUR ACTUAL EMAILJS KEYS
    // Sign up at https://www.emailjs.com/
    const serviceID = "service_hjg4m8r"
    const templateID = "template_fdru2zu"
    const publicKey = "N3Hlv1ZvDMoMq2BFL"

    const templateParams = {
      name: values.name,
      email: values.email,
      message: values.message,
      to_email: "rachnadevi618@gmail.com", // This is just for the template variable if you use it
    }

    emailjs
      .send(serviceID, templateID, templateParams, publicKey)
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text)
          toast.success("Message sent successfully!")
          form.reset()
        },
        (err) => {
          console.log("FAILED...", err)
          toast.error("Failed to send message. Please try again.")
        }
      )
      .finally(() => {
        setIsLoading(false)
      })
  }

  return (
    <section id="contact" className="py-20 md:py-32 w-full relative">
       <div className="absolute inset-0 bg-neutral-950 -z-10" />
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Let's Connect</h2>
            <p className="text-lg text-neutral-400 mb-8 max-w-md">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            
            <div className="space-y-6">
               <div className="flex items-center gap-4 text-neutral-300">
                  <div className="p-3 rounded-full bg-neutral-900 border border-neutral-800">
                     <Mail className="w-5 h-5" />
                  </div>
                  <span>2023kucp1120@iiitkota.ac.in</span>
               </div>
               <div className="flex items-center gap-4 text-neutral-300">
                  <div className="p-3 rounded-full bg-neutral-900 border border-neutral-800">
                     <Phone className="w-5 h-5" />
                  </div>
                  <span>+91-6378850328</span>
               </div>
               {/* Socials */}
               <div className="flex gap-4 mt-8">
                  <a href="https://www.linkedin.com/in/lalit-kumar-298595298/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-blue-600/10 text-blue-500 hover:bg-blue-600/20 transition-colors">
                     <Linkedin className="w-6 h-6" />
                  </a>
                  <a href="https://github.com/Codewithlalit1" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-neutral-800 text-white hover:bg-neutral-700 transition-colors">
                     <Github className="w-6 h-6" />
                  </a>
               </div>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6 }}
             className="bg-neutral-900/50 backdrop-blur-3xl p-8 rounded-3xl border border-neutral-800"
          >
             <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-300">Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="bg-neutral-950 border-neutral-800 text-white placeholder:text-neutral-600 focus-visible:ring-blue-500" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-300">Email</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" {...field} className="bg-neutral-950 border-neutral-800 text-white placeholder:text-neutral-600 focus-visible:ring-blue-500" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-300">Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell me about your project..." {...field} className="bg-neutral-950 border-neutral-800 text-white placeholder:text-neutral-600 focus-visible:ring-blue-500 min-h-[120px]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-white text-black hover:bg-neutral-200" disabled={isLoading}>
                  {isLoading ? "Sending..." : "Send Message"} <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </Form>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
