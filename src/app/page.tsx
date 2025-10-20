"use client"

import { useEffect, useRef, useState } from "react"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { NavigationDots } from "@/components/navigation/NavigationDots"
import { BackToTop } from "@/components/navigation/BackToTop"
import { HeroSection } from "@/components/sections/HeroSection"
import { ProjectsSection } from "@/components/sections/ProjectsSection"
import { ExperienceSection } from "@/components/sections/ExperienceSection"
import { SkillsSection } from "@/components/sections/SkillsSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { ContactSection } from "@/components/sections/ContactSection"
import { useScrollDetection } from "@/hooks/useScrollDetection"
import { useScrollTo } from "@/hooks/useScrollTo"
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext"

// Main content component that uses the theme
function MainContent() {
  const [isLoaded, setIsLoaded] = useState(false)
  const { theme } = useTheme()

  // Refs for each section
  const heroRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)
  const experienceRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLDivElement>(null)

  // Navigation sections
  const navSections = [
    { id: "projects", name: "PROJECTS", ref: projectsRef },
    { id: "experience", name: "EXPERIENCE", ref: experienceRef },
    { id: "skills", name: "SKILLS", ref: skillsRef },
    { id: "about", name: "ABOUT", ref: aboutRef },
  ]

  // Custom hooks
  const scrollToSection = useScrollTo()
  const activeSection = useScrollDetection(heroRef, navSections, contactRef)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`min-h-screen px-4 ${theme === "dark" ? "bg-black text-white" : "bg-white text-black"} overflow-x-hidden transition-colors duration-300`}
    >
      {/* Header */}
      <Header onContactClick={() => scrollToSection(contactRef)} />

      {/* Navigation dots */}
      <NavigationDots
        sections={navSections}
        activeSection={activeSection}
        isLoaded={isLoaded}
        scrollToSection={scrollToSection}
        heroRef={heroRef}
        contactRef={contactRef}
      />

      {/* Hero Section */}
      <HeroSection isLoaded={isLoaded} navSections={navSections} scrollToSection={scrollToSection} heroRef={heroRef} />

      {/* Projects Section */}
      <ProjectsSection isLoaded={isLoaded} projectsRef={projectsRef} />

      {/* Experience Section */}
      <ExperienceSection isLoaded={isLoaded} experienceRef={experienceRef} />

      {/* Skills Section */}
      <SkillsSection isLoaded={isLoaded} skillsRef={skillsRef} />

      {/* About Section */}
      <AboutSection isLoaded={isLoaded} aboutRef={aboutRef} />

      {/* Contact Section */}
      <ContactSection isLoaded={isLoaded} contactRef={contactRef} />

      {/* Footer */}
      <Footer />

      {/* Back to top button */}
      <BackToTop scrollToSection={scrollToSection} heroRef={heroRef} />
    </div>
  )
}

// Wrapper component that provides the theme context
export default function HomePage() {
  // Simple error handling without authentication
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    // Global error handler for uncaught errors
    const handleError = (event: ErrorEvent) => {
      console.error("Uncaught error:", event.error)
      // Prevent the error from breaking the entire app
      event.preventDefault()

      // Only set error state for non-auth related errors
      if (!event.error.toString().includes("auth")) {
        setHasError(true)
      }
    }

    window.addEventListener("error", handleError)
    return () => window.removeEventListener("error", handleError)
  }, [])

  if (hasError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="max-w-md p-8 bg-red-900/20 border border-red-500/30 rounded-lg">
          <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
          <p className="mb-4">We're sorry, but there was an error loading the page.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Reload Page
          </button>
        </div>
      </div>
    )
  }

  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  )
}