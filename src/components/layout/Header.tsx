"use client"

import { Github, Linkedin, Mail } from "lucide-react"
import { useTheme } from "@/contexts/ThemeContext"
import layoutData from "@/data/layout.json"

const iconComponents: { [key: string]: React.ElementType } = {
  Github,
  Linkedin,
  Mail,
}

interface HeaderProps {
  onContactClick: () => void
}

export function Header({ onContactClick }: HeaderProps) {
  const { theme } = useTheme()

  const socialLinks = layoutData.socials.filter(s => s.name === 'GitHub' || s.name === 'LinkedIn')

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 py-8 md:px-4 transition-colors duration-300 ${
        theme === "dark" ? "bg-black/80 text-white" : "bg-white/80 text-black"
      } backdrop-blur-sm`}
    >
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex gap-4">
          {socialLinks.map(social => {
            const Icon = iconComponents[social.icon]
            return (
              <a
                key={social.name}
                href={social.url}
                className={`w-10 h-10 rounded-full ${
                  theme === "dark" ? "bg-white/10 hover:bg-primary" : "bg-black/10 hover:bg-primary"
                } flex items-center justify-center transition-colors`}
                aria-label={social.name}
              >
                {Icon && <Icon size={20} />}
              </a>
            )
          })}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onContactClick}
            className={`flex items-center gap-2 ${
              theme === "dark" ? "hover:text-primary" : "hover:text-primary"
            } transition-colors`}
          >
            <Mail size={18} />
            <span className="uppercase tracking-wider text-sm">Get in touch</span>
          </button>
        </div>
      </div>
    </header>
  )
}
