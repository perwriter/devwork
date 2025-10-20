"use client"

import { useState, useEffect, type RefObject } from "react"

export function useScrollDetection(
  heroRef: RefObject<HTMLElement>,
  navSections: { id: string; ref: RefObject<HTMLElement> }[],
  contactRef: RefObject<HTMLElement>
) {
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2

      if (heroRef.current && scrollPosition < heroRef.current.offsetTop + heroRef.current.offsetHeight) {
        setActiveSection("hero")
        return
      }

      for (const section of navSections) {
        if (section.ref.current) {
          const { offsetTop, offsetHeight } = section.ref.current
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id)
            return
          }
        }
      }

      if (contactRef.current && scrollPosition >= contactRef.current.offsetTop) {
        setActiveSection("contact")
        return
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Initial check

    return () => window.removeEventListener("scroll", handleScroll)
  }, [heroRef, navSections, contactRef])

  return activeSection
}
