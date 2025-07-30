"use client"

import { useEffect } from "react"

export function ScrollManager() {
  useEffect(() => {
    const handleNavClick = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.tagName === "A" && target.getAttribute("href")?.startsWith("#")) {
        // Enable scroll snap temporarily
        document.documentElement.style.scrollSnapType = "y mandatory"

        // Disable after scroll completes
        setTimeout(() => {
          document.documentElement.style.scrollSnapType = "none"
        }, 1000)
      }
    }

    // Listen for navigation clicks
    document.addEventListener("click", handleNavClick)

    return () => {
      document.removeEventListener("click", handleNavClick)
    }
  }, [])

  return null
}
