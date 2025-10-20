"use client"

import type React from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Download, Github, Linkedin, Mail, Twitter } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import aboutData from "@/data/about.json"
import layoutData from "@/data/layout.json"

interface AboutSectionProps {
  isLoaded: boolean
  aboutRef: React.RefObject<HTMLDivElement>
}

const aboutImage = PlaceHolderImages.find((p) => p.id === "about-me")

const iconComponents: { [key: string]: React.ElementType } = {
  Github,
  Linkedin,
  Mail,
  Twitter,
}

export function AboutSection({ isLoaded, aboutRef }: AboutSectionProps) {
  return (
    <section ref={aboutRef} className="py-20 md:py-32 section-bg">
      <div className="container mx-auto px-4">
        {/* Section title */}
        <SectionTitle title={aboutData.title} subtitle={aboutData.subtitle} isLoaded={isLoaded} />

        {/* About content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left column - Image and quick info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative mb-8 card-bg p-2 rounded-2xl shadow-lg">
              <div className="aspect-square overflow-hidden rounded-xl">
                {aboutImage && (
                  <Image
                    src={aboutImage.imageUrl}
                    width={600}
                    height={600}
                    alt={aboutImage.description}
                    data-ai-hint={aboutImage.imageHint}
                    className="object-cover w-full h-full"
                  />
                )}
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-primary/20 rounded-2xl -z-10"></div>
              <div className="absolute -top-4 -left-4 w-32 h-32 border-2 border-primary/20 rounded-2xl -z-10"></div>
            </div>

            {/* Quick info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-2">Location</h2>
                <p className="text-muted-foreground">{aboutData.location}</p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Email</h2>
                <a href={`mailto:${aboutData.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                  {aboutData.email}
                </a>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Social Profiles</h2>
                <div className="flex gap-4">
                  {layoutData.socials.map((social) => {
                    const Icon = iconComponents[social.icon]
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={social.name}
                      >
                        {Icon && <Icon size={20} />}
                      </a>
                    )
                  })}
                </div>
              </div>

              <div>
                <a
                  href={aboutData.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 bg-secondary hover:bg-muted px-6 py-3 rounded-full transition-colors"
                >
                  <Download size={18} />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right column - Bio and details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold mb-4">Who I Am</h2>
              {aboutData.bio.map((paragraph, index) => (
                <p key={index} className="text-muted-foreground mb-4">
                  {paragraph}
                </p>
              ))}
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">My Approach</h2>
              <p className="text-muted-foreground">{aboutData.approach}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Education</h2>
              <div className="space-y-4">
                {aboutData.education.map((edu, index) => (
                  <div key={index} className="border-l-2 border-primary pl-4">
                    <h3 className="font-semibold">{edu.degree}</h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Interests</h2>
              <div className="flex flex-wrap gap-3">
                {aboutData.interests.map((interest, index) => (
                  <span key={index} className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
