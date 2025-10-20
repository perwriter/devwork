"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import type { RefObject } from "react"
import { AnimatedCircles } from "@/components/ui/AnimatedCircles"
import heroData from "@/data/hero.json"

interface Section {
  id: string
  name: string
  ref: RefObject<HTMLDivElement>
}

interface HeroSectionProps {
  isLoaded: boolean
  navSections: Section[]
  scrollToSection: (ref: RefObject<HTMLDivElement>) => void
  heroRef: RefObject<HTMLDivElement>
}

export function HeroSection({ isLoaded, navSections, scrollToSection, heroRef }: HeroSectionProps) {
  return (
    <section
      ref={heroRef}
      className="relative flex items-center justify-center min-h-screen bg-black dark:bg-black text-white"
    >
      {/* Animated background circles */}
      <AnimatedCircles isLoaded={isLoaded} />

      {/* Central content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Profile image */}
        <motion.div
          className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-white/20 mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.8 }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src={heroData.imageUrl}
            width={200}
            height={200}
            alt={heroData.imageAlt}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Role */}
        <motion.p
          className="text-primary font-medium tracking-widest mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {heroData.subtitle}
        </motion.p>

        {/* Name */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-8 tracking-wider"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {heroData.title}
        </motion.h1>

        {/* Navigation buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {navSections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.ref)}
              className="px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-all uppercase text-sm"
            >
              {section.name}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <span className="text-sm text-gray-400">Scroll to explore</span>
        <motion.div
          className="w-1 h-8 bg-gradient-to-b from-primary to-transparent rounded-full"
          animate={{
            y: [0, 10, 0],
            opacity: [1, 0.5, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </section>
  )
}
