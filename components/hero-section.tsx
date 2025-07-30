"use client"

import { useEffect, useRef, useState } from "react"
import { Code, ImageIcon, Rocket, MessageCircle } from "lucide-react"

const typingTexts = ["Web Developer", "Frontend Developer", "AI Automations", "Ecommerce Developer", "Web Solutions"]

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        const tl = gsap.timeline({ delay: 0.5 })

        tl.fromTo(titleRef.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" })
          .fromTo(
            subtitleRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
            "-=0.5",
          )
          .fromTo(
            descriptionRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
            "-=0.3",
          )
          .fromTo(
            buttonsRef.current?.children || [],
            { y: 30, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: "back.out(1.7)" },
            "-=0.2",
          )
      })
    }
  }, [])

  useEffect(() => {
    const currentText = typingTexts[currentTextIndex]
    let timeout: NodeJS.Timeout

    if (isTyping) {
      if (displayText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length + 1))
        }, 100)
      } else {
        timeout = setTimeout(() => setIsTyping(false), 2000)
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, 50)
      } else {
        setCurrentTextIndex((prev) => (prev + 1) % typingTexts.length)
        setIsTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, isTyping, currentTextIndex])

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      ref={heroRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white dark:bg-black pt-16 transition-colors duration-300"
    >
      {/* Decorative Elements */}
      <div className="absolute top-32 left-20 w-4 h-4 bg-yellow-400 rounded-full animate-pulse opacity-60"></div>
      <div className="absolute top-40 right-32 w-6 h-6 border-2 border-yellow-400 rounded-full animate-pulse opacity-40"></div>
      <div className="absolute bottom-40 left-32 w-5 h-5 bg-yellow-400 rounded-full animate-pulse opacity-50"></div>
      <div className="absolute bottom-32 right-20 w-3 h-3 border-2 border-yellow-400 rounded-full animate-pulse opacity-30"></div>
      <div className="absolute top-1/2 right-16 w-8 h-8 border-2 border-yellow-400 rounded-full animate-pulse opacity-25"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Accent Line */}
        <div className="flex items-center justify-center mb-8">
          <div className="h-px bg-yellow-400 w-16"></div>
          <div className="w-4 h-4 bg-yellow-400 rounded-full mx-4 animate-pulse"></div>
          <div className="h-px bg-yellow-400 w-16"></div>
        </div>

        {/* Main Title */}
        <div ref={titleRef} className="mb-6 opacity-0">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-heading font-bold text-gray-900 dark:text-white leading-tight">
            Fred{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-black dark:text-white px-6 py-2 font-bold">Fafa</span>
              <div className="absolute inset-0 bg-yellow-400 rounded-lg shadow-md shadow-yellow-400/50"></div>
            </span>
          </h1>
        </div>

        {/* Subtitle with Typing Effect */}
        <div ref={subtitleRef} className="mb-6 opacity-0">
          <div className="flex items-center justify-center space-x-4 text-yellow-400 flex-wrap">
            <Code size={24} className="text-yellow-400" />
            <ImageIcon size={20} className="text-yellow-400" />
            <span className="text-lg sm:text-xl md:text-2xl font-heading font-semibold text-gray-700 dark:text-gray-300 min-h-[2rem] flex items-center">
              {displayText}
              <span className="animate-pulse ml-1">|</span>
            </span>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Description */}
        <p
          ref={descriptionRef}
          className="text-base sm:text-lg md:text-xl font-body text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed opacity-0"
        >
          Crafting exceptional digital experiences with modern technologies and innovative design solutions.
        </p>

        {/* CTA Buttons */}
        <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button
            onClick={() => scrollToSection("#projects")}
            className="group bg-yellow-400 hover:bg-yellow-500 hover:text-white; text-black px-8 py-4 rounded-full font-heading font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-md shadow-yellow-400/50 hover:shadow-lg hover:shadow-yellow-400/60 flex items-center space-x-3 min-w-[200px] justify-center"
            aria-label="View my portfolio projects"
          >
            <span>View My Work</span>
            <Rocket size={20} className="group-hover:animate-bounce hover:border-yellow-400" />
          </button>

          <button
            onClick={() => scrollToSection("#contact")}
            className="group bg-white dark:bg-black hover:bg-yellow-400  border-2 border-gray-300 dark:border-gray-800 hover:border-yellow-400 dark:hover:border-yellow-400 text-gray-900 dark:text-white px-8 py-4 rounded-full font-heading font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-md shadow-yellow-400/30 hover:shadow-lg hover:shadow-yellow-400/50 flex items-center space-x-3 min-w-[200px] justify-center"
            aria-label="Contact me for collaboration"
          >
            <span>Let's Talk</span>
            <MessageCircle size={20} className="group-hover:animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  )
}
