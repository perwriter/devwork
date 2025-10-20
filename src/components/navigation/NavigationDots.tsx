"use client"

import { motion } from "framer-motion"
import type { RefObject } from "react"
import { useTheme } from "@/contexts/ThemeContext"

interface Section {
  id: string
  name: string
  ref: RefObject<HTMLDivElement>
}

interface NavigationDotsProps {
  sections: Section[]
  activeSection: string
  isLoaded: boolean
  scrollToSection: (ref: RefObject<HTMLDivElement>) => void
  heroRef: RefObject<HTMLDivElement>
  contactRef: RefObject<HTMLDivElement>
}

export function NavigationDots({
  sections,
  activeSection,
  isLoaded,
  scrollToSection,
  heroRef,
  contactRef,
}: NavigationDotsProps) {
  const { theme } = useTheme();
  const dotClass = theme === 'dark' ? 'bg-white/30' : 'bg-black/30'
  const activeDotClass = 'bg-primary'
  const hoverDotClass = 'group-hover:bg-primary'
  const tooltipBg = theme === 'dark' ? 'bg-black/80' : 'bg-white/80'
  const tooltipText = theme === 'dark' ? 'text-white' : 'text-black'

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20">
      <button onClick={() => scrollToSection(heroRef)} className="group relative">
        <motion.div
          className={`w-3 h-3 rounded-full ${activeSection === "hero" ? activeDotClass : dotClass} transition-colors ${hoverDotClass}`}
          initial={{ scale: 0 }}
          animate={{ scale: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        />
        <span className={`absolute left-0 transform -translate-x-full -translate-y-1/4 px-2 py-1 ${tooltipBg} ${tooltipText} text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap mr-2`}>
          HOME
        </span>
      </button>
      {sections.map((section, i) => (
        <button key={section.id} onClick={() => scrollToSection(section.ref)} className="group relative">
          <motion.div
            className={`w-3 h-3 rounded-full ${activeSection === section.id ? activeDotClass : dotClass} transition-colors ${hoverDotClass}`}
            initial={{ scale: 0 }}
            animate={{ scale: isLoaded ? 1 : 0 }}
            transition={{ duration: 0.4, delay: 0.6 + (i + 1) * 0.1 }}
          />
          <span className={`absolute left-0 transform -translate-x-full -translate-y-1/4 px-2 py-1 ${tooltipBg} ${tooltipText} text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap mr-2`}>
            {section.name}
          </span>
        </button>
      ))}
      <button onClick={() => scrollToSection(contactRef)} className="group relative">
        <motion.div
          className={`w-3 h-3 rounded-full ${activeSection === "contact" ? activeDotClass : dotClass} transition-colors ${hoverDotClass}`}
          initial={{ scale: 0 }}
          animate={{ scale: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.4, delay: 0.6 + sections.length * 0.1 }}
        />
        <span className={`absolute left-0 transform -translate-x-full -translate-y-1/4 px-2 py-1 ${tooltipBg} ${tooltipText} text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap mr-2`}>
          CONTACT
        </span>
      </button>
    </div>
  )
}
