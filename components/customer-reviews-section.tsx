"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"
import { useLazyLoad } from "@/hooks/use-lazy-load"

const testimonials = [
  {
    id: 1,
    name: "Michael Chen",
    position: "Founder",
    company: "InnovateLab",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Fred's expertise in modern web technologies is impressive. He transformed our outdated website into a modern, responsive platform that our users love.",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    position: "CTO",
    company: "TechFlow",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Working with Fred was a game-changer for our project. His attention to detail and technical skills exceeded our expectations.",
  },
  {
    id: 3,
    name: "David Rodriguez",
    position: "Product Manager",
    company: "StartupHub",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Fred delivered exceptional results on time and within budget. His communication throughout the project was outstanding.",
  },
]

export function CustomerReviewsSection() {
  const { ref: sectionRef, isVisible } = useLazyLoad()
  const cardRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isRotating, setIsRotating] = useState(false)

  useEffect(() => {
    if (isVisible && typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        gsap.fromTo(
          sectionRef.current?.querySelectorAll(".animate-on-scroll") || [],
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" },
        )
      })
    }
  }, [isVisible])

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      changeTestimonial((currentIndex + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPlaying, currentIndex])

  const changeTestimonial = (newIndex: number) => {
    if (isRotating) return

    setIsRotating(true)

    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        const tl = gsap.timeline()

        tl.to(cardRef.current, {
          opacity: 0,
          rotationZ: 360,
          scale: 0.8,
          duration: 0.6,
          ease: "power2.inOut",
          onComplete: () => setCurrentIndex(newIndex),
        }).to(cardRef.current, {
          opacity: 1,
          rotationZ: 0,
          scale: 1,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => setIsRotating(false),
        })
      })
    }
  }

  const nextTestimonial = () => {
    changeTestimonial((currentIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    changeTestimonial((currentIndex - 1 + testimonials.length) % testimonials.length)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-2xl transition-colors duration-300 ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
      >
        ★
      </span>
    ))
  }

  return (
    <section id="reviews" ref={sectionRef} className="py-20 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 animate-on-scroll opacity-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4">
            What Customers Think of Me
          </h2>
          <p className="text-lg sm:text-xl font-body text-gray-600 dark:text-gray-400">
            Real feedback from satisfied clients across various industries
          </p>
        </div>

        {/* Testimonial Card with External Arrows */}
        <div className="relative max-w-5xl mx-auto animate-on-scroll opacity-0">
          {/* Left Arrow */}
          <button
            onClick={prevTestimonial}
            disabled={isRotating}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-10 p-4 rounded-full bg-yellow-400 hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900 transition-all duration-300 shadow-md shadow-yellow-400/50 transform hover:scale-110 group"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} className="group-hover:animate-pulse" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextTestimonial}
            disabled={isRotating}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-10 p-4 rounded-full bg-yellow-400 hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900 transition-all duration-300 shadow-md shadow-yellow-400/50 transform hover:scale-110 group"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} className="group-hover:animate-pulse" />
          </button>

          {/* Rotating Testimonial Card */}
          <div
            ref={cardRef}
            className="relative bg-white dark:bg-black rounded-3xl p-6 sm:p-8 md:p-12 shadow-md shadow-yellow-400/20 border border-gray-200 dark:border-gray-800"
          >
            {/* Quote Icon */}
            <div className="absolute top-6 sm:top-8 right-6 sm:right-8 text-4xl sm:text-6xl text-yellow-400 opacity-20 animate-pulse">
              "
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
              {/* Client Image */}
              <div className="flex-shrink-0">
                <img
                  src={testimonials[currentIndex].image || "/placeholder.svg"}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shadow-md shadow-yellow-400/20 ring-4 ring-yellow-400/20"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                {/* Client Info */}
                <div className="mb-4">
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 dark:text-white">
                    {testimonials[currentIndex].name}
                  </h3>
                  <p className="font-body text-gray-600 dark:text-gray-400">
                    {testimonials[currentIndex].position}, {testimonials[currentIndex].company}
                  </p>
                </div>

                {/* Rating */}
                <div className="flex justify-center md:justify-start mb-6">
                  {renderStars(testimonials[currentIndex].rating)}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-base sm:text-lg md:text-xl font-body text-gray-700 dark:text-gray-300 leading-relaxed">
                  "{testimonials[currentIndex].text}"
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        {/* Play/Pause Control */}
        <div className="flex justify-center mt-8 animate-on-scroll opacity-0">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-3 px-6 py-3 rounded-full bg-white dark:bg-black hover:bg-yellow-400 hover:text-gray-900 transition-all duration-300 shadow-md shadow-yellow-400/20 transform hover:scale-105 group border border-gray-200 dark:border-gray-800"
            aria-label={isPlaying ? "Pause testimonials" : "Play testimonials"}
          >
            {isPlaying ? (
              <Pause size={20} className="group-hover:animate-pulse" />
            ) : (
              <Play size={20} className="group-hover:animate-pulse" />
            )}
            <span className="font-heading font-medium">{isPlaying ? "Pause" : "Play"}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
