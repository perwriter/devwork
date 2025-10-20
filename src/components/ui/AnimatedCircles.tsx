"use client"

import type React from "react"
import { motion } from "framer-motion"
import { useTheme } from "@/contexts/ThemeContext"

interface AnimatedCirclesProps {
  isLoaded: boolean
}

export function AnimatedCircles({ isLoaded }: AnimatedCirclesProps) {
  const { theme } = useTheme()

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${
              theme === "dark" ? "border border-white/40" : "border border-black/40"
            } wave-circle ${i % 2 === 0 ? "wave-circle-normal" : "wave-circle-reverse"}`}
            style={
              {
                width: `${i * 200}px`,
                height: `${i * 200}px`,
                top: `-${i * 100}px`,
                left: `-${i * 100}px`,
                "--duration": `${8 + i * 2}s`,
              } as React.CSSProperties
            }
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: isLoaded ? 0.1 + i * 0.02 : 0, scale: isLoaded ? 1 : 0.8 }}
            transition={{
              opacity: { duration: 1.5, delay: 0.2 * i },
              scale: { duration: 1.5, delay: 0.2 * i },
            }}
          />
        ))}
      </div>
    </div>
  )
}