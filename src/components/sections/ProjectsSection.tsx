"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { SectionTitle } from "@/components/ui/SectionTitle"
import projectData from "@/data/projects.json"

type Project = (typeof projectData.projects)[0]

interface ProjectsSectionProps {
  isLoaded: boolean
  projectsRef: React.RefObject<HTMLDivElement>
}

export function ProjectsSection({ isLoaded, projectsRef }: ProjectsSectionProps) {
  const [projects, setProjects] = useState<Project[]>([])
  const [isProjectsLoading, setIsProjectsLoading] = useState(true)
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [activeFilter, setActiveFilter] = useState("all")
  const [currentFeaturedIndex, setCurrentFeaturedIndex] = useState(0)

  useEffect(() => {
    // In a real app, you might fetch this data. For now, we use the imported JSON.
    setProjects(projectData.projects)
    setFilteredProjects(projectData.projects)
    setIsProjectsLoading(false)
  }, [])

  useEffect(() => {
    if (activeFilter === "all") {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(
        projects.filter((project) =>
          project.stack.some((tag) => tag.tagItem.toLowerCase().includes(activeFilter.toLowerCase()))
        )
      )
    }
  }, [activeFilter, projects])

  const featuredProjects = projects.filter((project) => project.featured === "active")

  const handlePrevFeatured = () => {
    setCurrentFeaturedIndex((prev) => (prev === 0 ? featuredProjects.length - 1 : prev - 1))
  }

  const handleNextFeatured = () => {
    setCurrentFeaturedIndex((prev) => (prev === featuredProjects.length - 1 ? 0 : prev + 1))
  }

  const filters = projectData.filters

  return (
    <section ref={projectsRef} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <SectionTitle title={projectData.title} subtitle={projectData.subtitle} isLoaded={isLoaded} />

        <motion.div
          className="relative overflow-hidden rounded-2xl h-[70vh] card-bg mb-24 shadow-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {featuredProjects.length > 0 ? (
            <>
              <motion.div
                className="absolute inset-0 z-10 bg-black/60 flex flex-col justify-end p-8 md:p-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={featuredProjects[currentFeaturedIndex].title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl text-white"
                  >
                    <div className="flex gap-2 mb-4">
                      {featuredProjects[currentFeaturedIndex].stack.slice(0, 4).map((tag, index) => (
                        <span key={index} className="text-xs px-3 py-1 rounded-full bg-primary/20 text-primary">
                          {tag.tagItem}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                      {featuredProjects[currentFeaturedIndex].title}
                    </h2>
                    <p className="text-gray-300 text-lg mb-6">{featuredProjects[currentFeaturedIndex].description}</p>
                    <Link
                      href={featuredProjects[currentFeaturedIndex].url}
                      className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
                    >
                      View Project <ArrowUpRight size={18} />
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              <AnimatePresence>
                <motion.div
                  key={featuredProjects[currentFeaturedIndex].projectImage.url}
                  className="absolute inset-0 z-0"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                >
                  <Image
                    src={featuredProjects[currentFeaturedIndex].projectImage.url}
                    alt={featuredProjects[currentFeaturedIndex].title}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-8 right-8 z-20 flex gap-2">
                <button
                  onClick={handlePrevFeatured}
                  className="w-12 h-12 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                  aria-label="Previous project"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={handleNextFeatured}
                  className="w-12 h-12 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                  aria-label="Next project"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>

              <div className="absolute bottom-8 left-8 md:left-16 z-20 flex gap-2">
                {featuredProjects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentFeaturedIndex(index)}
                    className={`w-3 h-3 rounded-full ${
                      index === currentFeaturedIndex ? "bg-primary" : "bg-white/30"
                    } transition-colors`}
                    aria-label={`Go to project ${index + 1}`}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-t-primary border-muted rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading featured projects...</p>
              </div>
            </div>
          )}
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full border ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border hover:bg-accent"
              } transition-all`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isProjectsLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <motion.div
                key={`skeleton-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="bg-muted rounded-xl aspect-[4/3] animate-pulse"
              />
            ))
          ) : filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <motion.div
                key={`${project.title}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="group"
              >
                <Link href={project.url} className="block">
                  <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-4 card-bg shadow-sm">
                    <Image
                      src={project.projectImage.url}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-6">
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                          View details <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.stack.slice(0, 3).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {tag.tagItem}
                      </span>
                    ))}
                  </div>
                  <p className="text-muted-foreground line-clamp-2">{project.description}</p>
                </Link>
              </motion.div>
            ))
          ) : (
            <motion.div
              className="text-center py-20 col-span-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-xl text-muted-foreground">No projects found with the selected filter.</p>
              <button
                onClick={() => setActiveFilter("all")}
                className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
              >
                Show all projects
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
