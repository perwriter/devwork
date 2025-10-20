"use client"

import { motion } from "framer-motion"

interface SectionTitleProps {
  title: string
  subtitle: string
  isLoaded: boolean
}

export function SectionTitle({ title, subtitle, isLoaded }: SectionTitleProps) {
  return (
    <motion.div
      className="text-center mb-12 md:mb-20"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-4">{title}</h2>
      <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">{subtitle}</p>
    </motion.div>
  )
}