"use client"

import type React from "react"
import { useState, type FormEvent, useRef } from "react"
import { motion } from "framer-motion"
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import contactData from "@/data/contact.json"

interface ContactSectionProps {
  isLoaded: boolean
  contactRef: React.RefObject<HTMLDivElement>
}

const iconMap: { [key: string]: React.ElementType } = {
  Mail,
  Phone,
  MapPin,
}

export function ContactSection({ isLoaded, contactRef }: ContactSectionProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const formRef = useRef<HTMLFormElement>(null)
  const { toast } = useToast()

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Handle form submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormStatus("loading")

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message")
      }

      setFormStatus("success")
      toast({
        title: "Message Sent!",
        description: "Your message has been sent successfully. I'll get back to you soon.",
      })
      setFormState({ name: "", email: "", subject: "", message: "" })
    } catch (error) {
      console.error("Error sending message:", error)
      setFormStatus("error")
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: error instanceof Error ? error.message : "An unexpected error occurred.",
      })
    } finally {
      // Reset status after 3 seconds
      setTimeout(() => setFormStatus("idle"), 3000)
    }
  }

  return (
    <section ref={contactRef} className="py-20 md:py-32 relative overflow-hidden section-bg">
      <div className="container mx-auto px-4">
        <SectionTitle title={contactData.title} subtitle={contactData.subtitle} isLoaded={isLoaded} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleInputChange}
                  required
                  disabled={formStatus === "loading"}
                  placeholder={contactData.form.namePlaceholder}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  required
                  disabled={formStatus === "loading"}
                  placeholder={contactData.form.emailPlaceholder}
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <Input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formState.subject}
                  onChange={handleInputChange}
                  required
                  disabled={formStatus === "loading"}
                  placeholder={contactData.form.subjectPlaceholder}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleInputChange}
                  required
                  disabled={formStatus === "loading"}
                  rows={6}
                  placeholder={contactData.form.messagePlaceholder}
                />
              </div>

              <Button type="submit" disabled={formStatus === "loading"} size="lg">
                {formStatus === "loading" ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    {contactData.form.buttonText} <Send />
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-8"
          >
            <div className="card-bg p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6">
                {contactData.contactInfo.map((info) => {
                  const Icon = iconMap[info.icon]
                  return (
                    <div key={info.label} className="flex items-start gap-4">
                      <div className="p-3 rounded-full bg-primary/20 mt-1">
                        {Icon && <Icon className="w-5 h-5 text-primary" />}
                      </div>
                      <div>
                        <h3 className="font-medium mb-1">{info.label}</h3>
                        {info.href ? (
                          <a href={info.href} className="text-muted-foreground hover:text-primary transition-colors">
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground">{info.value}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="card-bg p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6">{contactData.officeHours.title}</h2>
              <ul className="space-y-3">
                {contactData.officeHours.hours.map((item) => (
                  <li key={item.days} className="flex justify-between">
                    <span className="text-muted-foreground">{item.days}</span>
                    <span className="font-medium">{item.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">{contactData.officeHours.note}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
