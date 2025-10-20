"use client"

import { type RefObject } from "react"

export function useScrollTo() {
  const scrollToSection = (ref: RefObject<HTMLElement>) => {
    if (ref.current) {
      window.scrollTo({
        top: ref.current.offsetTop,
        behavior: "smooth",
      })
    }
  }
  return scrollToSection
}
