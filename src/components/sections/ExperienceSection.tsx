"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Briefcase, Calendar, ExternalLink, AlertCircle } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import experienceData from "@/data/experience.json"

type Experience = (typeof experienceData.experiences)[0]

const formatDateRange = (start: string, end: string) => {
  const startDate = new Date(start)
  const endDate = end.toLowerCase() === "present" ? new Date() : new Date(end)
  const startYear = startDate.getFullYear()
  const endYear = endDate.getFullYear()

  if (end.toLowerCase() === "present") {
    return `${startYear} - Present`
  }

  return `${startYear} - ${endYear}`
}

interface ExperienceSectionProps {
  isLoaded: boolean
  experienceRef: React.RefObject<HTMLDivElement>
}

export function ExperienceSection({ isLoaded, experienceRef }: ExperienceSectionProps) {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [isExperiencesLoading, setIsExperiencesLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // In a real app, you might fetch this data. For now, we use the imported JSON.
    setIsExperiencesLoading(true)
    setError(null)
    try {
      if (experienceData.experiences.length === 0) {
        // You could set fallback experiences here if needed
        setError("No experiences found.")
        setExperiences([])
      } else {
        setExperiences(experienceData.experiences)
      }
    } catch (e) {
      console.error("Failed to load experiences:", e)
      setError("Failed to load experiences.")
      setExperiences([])
    } finally {
      setIsExperiencesLoading(false)
    }
  }, [])

  return (
    <section ref={experienceRef} className="py-20 md:py-32 section-bg">
      <div className="container mx-auto px-4">
        <SectionTitle title={experienceData.title} subtitle={experienceData.subtitle} isLoaded={isLoaded} />

        {error && (
          <motion.div
            className="mb-8 p-4 bg-destructive/20 border border-destructive/50 rounded-lg flex items-start gap-3"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <AlertCircle className="text-destructive mt-0.5" size={20} />
            <p className="text-destructive">{error}</p>
          </motion.div>
        )}

        <div className="relative">
          <motion.div
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/80 via-primary/50 to-primary/10 hidden sm:block"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.5 }}
            style={{ transformOrigin: "top" }}
          />

          {isExperiencesLoading ? (
            <div className="space-y-12 md:space-y-24 relative">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex flex-col md:flex-row gap-8 md:gap-16">
                  <div className="md:w-1/2 md:pr-16">
                    <div className="h-6 bg-muted rounded-full w-32 mb-2 animate-pulse"></div>
                    <div className="h-8 bg-muted rounded-full w-48 mb-2 animate-pulse"></div>
                    <div className="h-6 bg-muted rounded-full w-40 animate-pulse"></div>
                  </div>
                  <div className="md:w-1/2 md:pl-16">
                    <div className="h-4 bg-muted rounded-full w-full mb-4 animate-pulse"></div>
                    <div className="h-4 bg-muted rounded-full w-full mb-4 animate-pulse"></div>
                    <div className="h-4 bg-muted rounded-full w-3/4 mb-6 animate-pulse"></div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {[...Array(4)].map((_, j) => (
                        <div key={j} className="h-6 bg-muted rounded-full w-16 animate-pulse"></div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-12 md:space-y-24 relative">
              {experiences.map((exp, index) => (
                <motion.div
                  key={`${exp.order}-${index}`}
                  className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-16`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.2 + index * 0.1 }}
                >
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 hidden sm:block">
                    <motion.div
                      className="w-5 h-5 rounded-full bg-primary border-4 border-background mt-8"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.2 }}
                    />
                  </div>

                  <div className="flex items-center gap-2 text-primary sm:hidden mb-2">
                    <Calendar size={16} />
                    <span>{formatDateRange(exp.startdate, exp.enddate)}</span>
                  </div>

                  <div className={`md:w-1/2 ${index % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"}`}>
                    <div
                      className={`hidden sm:flex items-center gap-2 text-primary mb-2 ${
                        index % 2 === 0 ? "justify-end" : "justify-start"
                      }`}
                    >
                      <Calendar size={16} className={index % 2 === 0 ? "order-2" : "order-1"} />
                      <span>{formatDateRange(exp.startdate, exp.enddate)}</span>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4 mb-3">
                      <div className="p-2 rounded-full bg-primary/20 sm:hidden">
                        <Briefcase size={18} className="text-primary" />
                      </div>
                      <div className={`flex flex-col ${index % 2 === 0 ? "sm:items-end" : "sm:items-start"}`}>
                        <h2 className="text-2xl font-bold">{exp.role || "Role"}</h2>
                        <h3 className="text-xl text-muted-foreground">{exp.company || "Company"}</h3>
                      </div>
                    </div>
                  </div>

                  <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pl-16" : "md:pr-16"}`}>
                    {exp.description && <p className="text-muted-foreground mb-4">{exp.description}</p>}
                    {exp.achieve && exp.achieve.length > 0 && (
                      <>
                        <h4 className="font-semibold mb-2">Key Achievements:</h4>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground mb-4">
                          {exp.achieve.map((achievement, i) => (
                            <li key={i}>{achievement.item}</li>
                          ))}
                        </ul>
                      </>
                    )}
                    {exp.tech && exp.tech.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {exp.tech
                          .filter((t) => t.tagItem)
                          .map((tech, i) => (
                            <span key={i} className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                              {tech.tagItem}
                            </span>
                          ))}
                      </div>
                    )}
                    {exp.website && (
                      <Link
                        href={exp.website}
                        className="inline-flex items-center gap-1 text-primary hover:underline transition-colors"
                      >
                        View details <ExternalLink size={14} />
                      </Link>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
