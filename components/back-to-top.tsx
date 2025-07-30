"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  if (typeof window !== "undefined") {
    import("gsap").then(({ gsap }) => {
      if (isVisible) {
        gsap.fromTo(
          ".back-to-top",
          { scale: 0, rotation: -180 },
          { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)" },
        )
      }
    })
  }

  return (
    <button
      onClick={scrollToTop}
      className={`back-to-top fixed bottom-24 right-8 z-50 w-14 h-14 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 hover:from-yellow-500 hover:via-yellow-600 hover:to-yellow-700 text-gray-900 rounded-full shadow-lg dark:shadow-yellow-400/30 transition-all duration-300 transform hover:scale-110 hover:shadow-xl ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
      style={{
        background: "linear-gradient(45deg, #fbbf24, #f59e0b, #d97706)",
        backgroundSize: "200% 200%",
        animation: isVisible ? "gradientShift 3s ease infinite" : "none",
      }}
    >
      <ArrowUp size={24} className="mx-auto animate-bounce" />
    </button>
  )
}
