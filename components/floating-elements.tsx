"use client"

import { useEffect, useRef } from "react"

export function FloatingElements() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        const elements = containerRef.current?.querySelectorAll(".floating-element")

        if (elements) {
          elements.forEach((element, index) => {
            // Random initial position
            gsap.set(element, {
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              rotation: Math.random() * 360,
            })

            // Floating animation
            gsap.to(element, {
              y: `+=${Math.random() * 100 + 50}`,
              x: `+=${Math.random() * 100 - 50}`,
              rotation: `+=${Math.random() * 180}`,
              duration: Math.random() * 10 + 10,
              ease: "none",
              repeat: -1,
              yoyo: true,
              delay: index * 0.5,
            })

            // Mouse interaction
            element.addEventListener("mouseenter", () => {
              gsap.to(element, {
                scale: 1.2,
                duration: 0.3,
                ease: "power2.out",
              })
            })

            element.addEventListener("mouseleave", () => {
              gsap.to(element, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out",
              })
            })
          })
        }
      })
    }
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Circles */}
      <div className="floating-element absolute w-4 h-4 bg-yellow-400 rounded-full opacity-60 pointer-events-auto cursor-pointer"></div>
      <div className="floating-element absolute w-6 h-6 border-2 border-yellow-400 rounded-full opacity-40 pointer-events-auto cursor-pointer"></div>
      <div className="floating-element absolute w-3 h-3 bg-blue-400 rounded-full opacity-50 pointer-events-auto cursor-pointer"></div>
      <div className="floating-element absolute w-5 h-5 border-2 border-blue-400 rounded-full opacity-30 pointer-events-auto cursor-pointer"></div>

      {/* Squares */}
      <div className="floating-element absolute w-4 h-4 bg-purple-400 opacity-40 rotate-45 pointer-events-auto cursor-pointer"></div>
      <div className="floating-element absolute w-6 h-6 border-2 border-purple-400 opacity-30 rotate-12 pointer-events-auto cursor-pointer"></div>
      <div className="floating-element absolute w-3 h-3 bg-pink-400 opacity-50 rotate-45 pointer-events-auto cursor-pointer"></div>

      {/* Triangles */}
      <div className="floating-element absolute w-0 h-0 border-l-3 border-r-3 border-b-6 border-l-transparent border-r-transparent border-b-green-400 opacity-40 pointer-events-auto cursor-pointer"></div>
      <div className="floating-element absolute w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-red-400 opacity-30 pointer-events-auto cursor-pointer"></div>

      {/* More elements */}
      <div className="floating-element absolute w-2 h-2 bg-yellow-400 rounded-full opacity-70 pointer-events-auto cursor-pointer"></div>
      <div className="floating-element absolute w-8 h-8 border-2 border-yellow-400 rounded-full opacity-20 pointer-events-auto cursor-pointer"></div>
      <div className="floating-element absolute w-5 h-5 bg-indigo-400 opacity-40 rotate-45 pointer-events-auto cursor-pointer"></div>
    </div>
  )
}
