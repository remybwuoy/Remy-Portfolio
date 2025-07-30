"use client"

import { useEffect, useState } from "react"
import { useLazyLoad } from "@/hooks/use-lazy-load"
import { ExternalLink } from "lucide-react"

const projects = [
  // E-commerce projects
  {
    id: 1,
    title: "Navisnaturals",
    category: "E-commerce",
    image: "/images/backgrounds/Navisnaturals-website.png",
    rating: 5,
    url: "https://navisnaturals.com/",
    description: "Online marketplace for gift hampers and specialty items",
  },
  {
    id: 2,
    title: "HamperMarket Shop",
    category: "E-commerce",
    image: "/images/backgrounds/Hampermarket-Website.png",
    rating: 5,
    url: "https://hampermarket.shop/",
    description: "Online marketplace for gift hampers and specialty items",
  },
  {
    id: 3,
    title: "ZuluDesks",
    category: "E-commerce",
    image: "/images/backgrounds/Zuludesk-Website.png",
    rating: 4,
    url: "https://zuludesks.com/",
    description: "Premium office and workspace solutions",
  },
  {
    id: 4,
    title: "Remy's Kitchen",
    category: "E-commerce",
    image: "/images/backgrounds/Remy's-Kitchen.png",
    rating: 3,
    url: "https://remykitchen.netlify.app/",
    description: "Modern restaurant and catering service website",
  },
  {
    id: 5,
    title: "MC Cars",
    category: "E-commerce",
    image: "/images/backgrounds/projectMcars.png",
    rating: 5,
    url: "https://mc-cars.netlify.app/",
    description: "Automotive sales and services platform",
  },

  // Web Apps projects
  {
    id: 6,
    title: "Tenant Management App",
    category: "Web Apps",
    image: "/images/backgrounds/TenantPulse-Landing-Page.png",
    rating: 5,
    url: "https://tenant-app-xi.vercel.app/",
    description: "Property management and tenant portal application",
  },
  {
    id: 7,
    title: "Capetra Team Platform",
    category: "Web Apps",
    image: "/images/backgrounds/Capetra-Website.png",
    rating: 4,
    url: "https://capetra.teamalfy.co.uk/",
    description: "Team collaboration and project management tool",
  },
  {
    id: 8,
    title: "Tuaneka Platform",
    category: "Web Apps",
    image: "/images/backgrounds/tuaneka-webapp.png",
    rating: 4,
    url: "https://tuaneka.com/",
    description: "Business management and analytics platform",
  },
  {
    id: 9,
    title: "Rankit",
    category: "Web Apps",
    image: "/images/backgrounds/Rankit-WebApp.png",
    rating: 5,
    url: "https://rankit.it",
    description: "Plan social media campaigns",
  },
  {
    id: 10,
    title: "Tuaneka AI",
    category: "Web Apps",
    image: "/images/backgrounds/Tuaneka-AI-Landing page.png",
    rating: 5,
    url: "https://tuaneka.ai",
    description: "AI-powered business intelligence solution",
  },
    {
    id: 11,
    title: "Spectron Energy",
    category: "Web Apps",
    image: "/images/backgrounds/Spectronenergy-Website.png",
    rating: 5,
    url: "https://spectronenergysolution.com/",
    description: "high-quality solutions in the oil & gas industry and renewable energy sectors",
  },
  {
    id: 12,
    title: "PacSwitch",
    category: "Web Apps",
    image: "/images/backgrounds/Pacswitch.png",
    rating: 4,
    url: "https://pacswitch.com/",
    description: "A global service provider offering telecommunications services across Asia, and Europe",
  },

  // Corporate & Business websites
  {
    id: 13,
    title: "Enable IT Ghana",
    category: "Web Apps",
    image: "/images/backgrounds/enableit.png",
    rating: 4,
    url: "https://www.enableitgh.com/",
    description: "IT services and digital transformation platform",
  },
  
  {
    id: 14,
    title: "VastPoint UK",
    category: "Corporate",
    image: "/images/backgrounds/Vastpoint-website.png",
    rating: 5,
    url: "https://vastpoint.co.uk/",
    description: "Business consulting and strategic solutions",
  },
  {
    id: 15,
    title: "LynnexV",
    category: "Corporate",
    image: "/images/backgrounds/Lynnexv-website.png",
    rating: 4,
    url: "https://lynnexv.com/",
    description: "Professional services and business solutions",
  },
  {
    id: 16,
    title: "K2 Property Developers",
    category: "Corporate",
    image: "/images/backgrounds/K2Property-Developers-Website.png",
    rating: 5,
    url: "https://k2propertydevelopers.com/",
    description: "Real estate development and property management",
  },
  {
    id: 17,
    title: "Health4All Mission",
    category: "Corporate",
    image: "/images/backgrounds/Health4all-Website.png",
    rating: 5,
    url: "https://health4allmission.org/",
    description: "Healthcare mission and community outreach organization",
  },
  {
    id: 18,
    title: "Brighton & Hove Adventist Church",
    category: "Corporate",
    image: "/images/backgrounds/ebsdac-Website.png",
    rating: 5,
    url: "https://ebsdac.org/",
    description: "Brighton & Hove Adventist Church",
  },
  {
    id: 19,
    title: "Worthing Seventh-Day Adventist Church",
    category: "Corporate",
    image: "/images/backgrounds/Worsdac-Website.png",
    rating: 5,
    url: "https://www.worsdac.org/",
    description: "Worthing Seventh-Day Adventist Church",
  },
  {
    id: 20,
    title: "IOTA Digital",
    category: "Corporate",
    image: "/images/backgrounds/iota-digital-website.png",
    rating: 5,
    url: "https://iotadigital.co/",
    description: "Real estate development and property management",
  },
  // {
  //   id: 15,
  //   title: "FOEGH Organization",
  //   category: "Corporate",
  //   image: "/images/backgrounds/.png",
  //   rating: 4,
  //   url: "https://foegh.org/",
  //   description: "Non-profit organization and community development",
  // },
  {
    id: 21,
    title: "Juba Group Ltd",
    category: "Corporate",
    image: "/images/backgrounds/jubagroup.webp",
    rating: 5,
    url: "https://jubagroupltd.com/",
    description: "Multi-sector business group and investments",
  },
  {
    id: 22,
    title: "Supernet UK",
    category: "Corporate",
    image: "/images/backgrounds/supernet.png",
    rating: 4,
    url: "https://supernet.uk/",
    description: "Telecommunications and internet services",
  },
  {
    id: 23,
    title: "GAB Ghana",
    category: "Corporate",
    image: "/images/backgrounds/GAB-website.png",
    rating: 5,
    url: "https://gab.com.gh/",
    description: "Provide a platform for bank-to-bank networking among members",
  },
  {
    id: 24,
    title: "Experience Ghana's Culture",
    category: "Corporate",
    image: "/images/backgrounds/Ghanacologist-website.png",
    rating: 4,
    url: "https://ghanacologist.com/",
    description: "Experience Ghana's Culture",
  },
  {
    id: 25,
    title: "Adinkra University",
    category: "Corporate",
    image: "/images/backgrounds/Adinkra-Uni-Concept.png",
    rating: 5,
    url: "https://adinkrauniversity.netlify.app/",
    description: "Educational institution and learning platform",
  },
]

const categories = ["All Projects", "E-commerce", "Web Apps", "Corporate"]

export function ProjectsSection() {
  const { ref: sectionRef, isVisible } = useLazyLoad()
  const [activeFilter, setActiveFilter] = useState("All Projects")
  const [filteredProjects, setFilteredProjects] = useState(projects)
  const [visibleCount, setVisibleCount] = useState(6)
  const [isLoading, setIsLoading] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    if (isVisible && typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        gsap.fromTo(
          sectionRef.current?.querySelectorAll(".animate-on-scroll") || [],
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
        )
      })
    }
  }, [isVisible])

  useEffect(() => {
    setIsTransitioning(true)

    // Small delay to allow for smooth transition
    const timer = setTimeout(() => {
      const filtered =
        activeFilter === "All Projects" ? projects : projects.filter((project) => project.category === activeFilter)

      setFilteredProjects(filtered)
      setVisibleCount(6) // Reset to initial count when filter changes
      setIsTransitioning(false)
    }, 150)

    return () => clearTimeout(timer)
  }, [activeFilter])

  const loadMore = async () => {
    setIsLoading(true)
    // Simulate loading delay
    await new Promise((resolve) => setTimeout(resolve, 800))
    setVisibleCount((prev) => Math.min(prev + 6, filteredProjects.length))
    setIsLoading(false)
  }

  const showLess = () => {
    setVisibleCount(6)
    // Smooth scroll back to projects section
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const handleFilterChange = (category: string) => {
    if (category !== activeFilter && !isTransitioning) {
      setActiveFilter(category)
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <div
        key={i}
        className={`w-2 h-2 rounded-full transition-colors duration-300 ${
          i < rating ? "bg-yellow-400" : "bg-gray-300 dark:bg-gray-600"
        }`}
      />
    ))
  }

  const displayedProjects = filteredProjects.slice(0, visibleCount)
  const hasMoreProjects = visibleCount < filteredProjects.length
  const canShowLess = visibleCount > 6

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12 animate-on-scroll opacity-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg font-body text-gray-600 dark:text-gray-400 mb-2">
            Explore my latest work across different categories
          </p>
          <p className="text-sm font-body text-gray-500 dark:text-gray-500">
            {filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""} in {activeFilter}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-on-scroll opacity-0">
          {categories.map((category) => {
            const categoryCount =
              category === "All Projects" ? projects.length : projects.filter((p) => p.category === category).length

            return (
              <button
                key={category}
                onClick={() => handleFilterChange(category)}
                disabled={isTransitioning}
                className={`px-6 py-2 rounded-full font-heading font-medium transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
                  activeFilter === category
                    ? "bg-yellow-400 text-gray-900 shadow-md shadow-yellow-400/50"
                    : "bg-white dark:bg-black text-gray-700 dark:text-gray-300 hover:bg-yellow-400 hover:text-gray-900 shadow-md shadow-yellow-400/20 border border-gray-200 dark:border-gray-800"
                }`}
              >
                {category} ({categoryCount})
              </button>
            )
          })}
        </div>

        {/* Projects Grid Container with minimum height */}
        <div className="min-h-[600px] relative">
          {/* Loading State */}
          {isTransitioning && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce"></div>
                <div
                  className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          )}

          {/* Projects Grid */}
          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 transition-opacity duration-300 ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          >
            {displayedProjects.map((project, index) => (
              <a
                key={`${activeFilter}-${project.id}`}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white dark:bg-black rounded-2xl overflow-hidden shadow-md shadow-yellow-400/20 hover:shadow-lg hover:shadow-yellow-400/30 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-gray-200 dark:border-gray-800 block animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-video bg-gray-200 dark:bg-gray-900 relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-300"></div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                      <ExternalLink size={16} className="text-gray-900" />
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 font-body text-sm mb-2">{project.description}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-body text-gray-600 dark:text-gray-400">{project.category}</span>
                    <div className="flex space-x-1">{renderStars(project.rating)}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* No Projects Message */}
          {!isTransitioning && displayedProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg font-body text-gray-600 dark:text-gray-400">No projects found in this category.</p>
            </div>
          )}
        </div>

        {/* Load More / Show Less Buttons */}
        {!isTransitioning && displayedProjects.length > 0 && (
          <div className="text-center animate-on-scroll opacity-0">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {hasMoreProjects && (
                <button
                  onClick={loadMore}
                  disabled={isLoading}
                  className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-400 disabled:cursor-not-allowed text-gray-900 px-8 py-4 rounded-full font-heading font-semibold text-lg transition-all duration-300 transform hover:scale-105 disabled:transform-none shadow-md shadow-yellow-400/50 min-w-[200px]"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
                      <span>Loading...</span>
                    </div>
                  ) : (
                    `Load More (${filteredProjects.length - visibleCount} remaining)`
                  )}
                </button>
              )}

              {canShowLess && (
                <button
                  onClick={showLess}
                  className="bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-900 dark:text-white px-8 py-4 rounded-full font-heading font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-md shadow-yellow-400/30 border border-gray-200 dark:border-gray-800 min-w-[200px]"
                >
                  Show Less
                </button>
              )}
            </div>

            {/* Progress Indicator */}
            {filteredProjects.length > 6 && (
              <div className="mt-6">
                <div className="text-sm font-body text-gray-500 dark:text-gray-500 mb-2">
                  Showing {Math.min(visibleCount, filteredProjects.length)} of {filteredProjects.length} projects
                </div>
                <div className="w-full max-w-xs mx-auto bg-gray-200 dark:bg-gray-800 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${(Math.min(visibleCount, filteredProjects.length) / filteredProjects.length) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
