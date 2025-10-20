"use client"

import { Copyright, Github, Linkedin, Mail, Twitter } from "lucide-react"
import layoutData from "@/data/layout.json"

const iconComponents: { [key: string]: React.ElementType } = {
  Github,
  Linkedin,
  Mail,
  Twitter,
}

export function Footer() {
  return (
    <footer className="py-8 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 mb-4 md:mb-0 flex items-center gap-2">
            <Copyright size={16} /> {new Date().getFullYear()} {layoutData.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            {layoutData.socials.map((social) => {
               const Icon = iconComponents[social.icon]
               return (
                <a
                  key={social.name}
                  href={social.url}
                  className="text-gray-400 hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  {Icon && <Icon size={20} />}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
