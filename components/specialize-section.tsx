"use client"

import { useEffect, useRef } from "react"

const specializations = [
  {
    title: "Front-End Development",
    description:
      "Creating responsive, interactive user interfaces with modern frameworks and best practices for optimal user experience.",
    technologies: ["Reactjs", "Next.js", "TypeScript", "Bootstrap", "Tailwind"],
  },
  {
    title: "WordPress Mastery",
    description:
      "Custom WordPress theme development, plugin creation, and optimization for performance and SEO excellence.",
    technologies: ["Custom Themes", "SEO", "Elementor", "WooCommerce"],
  },
  {
    title: "Team Player",
    description:
      "Collaborative approach to development with excellent communication skills and experience in agile methodologies.",
    technologies: ["Git", "Agile", "Communication", "Mentoring"],
  },
]

export function SpecializeSection() {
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
    <section id="specialize" ref={sectionRef} className="py-20 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">I specialize in</h2>
          <div className="flex justify-center space-x-2 mt-6">
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
          </div>
        </div>

        {/* Specialization Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specializations.map((spec, index) => (
            <div
              key={spec.title}
              className="bg-white dark:bg-black rounded-2xl p-8 shadow-md shadow-yellow-400/20 hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-300 animate-on-scroll opacity-0 translate-y-8 border border-gray-200 dark:border-gray-800"
              style={{ animationDelay: `${0.2 + index * 0.2}s` }}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{spec.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">{spec.description}</p>
              <div className="flex flex-wrap gap-3">
                {spec.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium border border-gray-200 dark:border-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
