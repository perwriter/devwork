"use client"

import type { RefObject } from "react"
import { useTheme } from "@/contexts/ThemeContext"

interface BackToTopProps {
  scrollToSection: (ref: RefObject<HTMLDivElement>) => void
  heroRef: RefObject<HTMLDivElement>
}

export function BackToTop({ scrollToSection, heroRef }: BackToTopProps) {
  const { theme } = useTheme();
  return (
    <button
      onClick={() => scrollToSection(heroRef)}
      className={`fixed bottom-8 right-8 w-10 h-10 rounded-full ${theme === 'dark' ? 'bg-white/10' : 'bg-black/10'} flex items-center justify-center hover:bg-primary transition-colors z-50`}
      aria-label="Back to top"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    </button>
  )
}
