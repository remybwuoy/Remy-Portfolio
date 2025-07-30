"use client"

import { useEffect, useRef } from "react"

const innovations = [
  {
    title: "Development Environment",
    subtitle: "Modern setup",
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    title: "Clean Code Architecture",
    subtitle: "Scalable solutions",
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    title: "Team Collaboration",
    subtitle: "Agile methodologies",
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    title: "Advanced Solutions",
    subtitle: "Complex problem solving",
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    title: "Innovation Lab",
    subtitle: "Future technologies",
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    title: "Modern Workspace",
    subtitle: "Productivity focused",
    image: "/placeholder.svg?height=200&width=300",
  },
]

export function InnovativeSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="innovative" ref={sectionRef} className="py-20 bg-white dark:bg-black scroll-snap-start">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4">
            Innovative Ideas
          </h2>
          <p className="text-xl font-body text-gray-600 dark:text-gray-400">for all the systems & business</p>
        </div>

        {/* Innovation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {innovations.map((innovation, index) => (
            <div
              key={innovation.title}
              className="relative group overflow-hidden rounded-2xl animate-on-scroll opacity-0 translate-y-8 shadow-md shadow-yellow-400/20 hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="aspect-video bg-gray-200 dark:bg-gray-800 relative">
                <img
                  src={innovation.image || "/placeholder.svg"}
                  alt={innovation.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-300"></div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-xl font-heading font-bold text-white mb-1">{innovation.title}</h3>
                  <p className="text-gray-300 font-body text-sm">{innovation.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
