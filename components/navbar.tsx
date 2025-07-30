"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Moon, Sun, Menu, X } from "lucide-react"
import { useTheme } from "./theme-provider"

export function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const { theme, setTheme } = useTheme()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ]

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        if (navRef.current) {
          gsap.fromTo(
            navRef.current,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 },
          )
        }
      })
    }
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined" && isMobileMenuOpen) {
      import("gsap").then(({ gsap }) => {
        if (mobileMenuRef.current) {
          gsap.fromTo(
            mobileMenuRef.current,
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" },
          )
          gsap.fromTo(
            mobileMenuRef.current.querySelectorAll(".mobile-menu-item"),
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, delay: 0.1, ease: "power2.out" },
          )
        }
      })
    }
  }, [isMobileMenuOpen])

  // Active section detection
  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) => link.href.substring(1))
      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Check initial position

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)

    const sectionId = href.substring(1)
    setActiveSection(sectionId)

    // Smooth scroll to section
    const element = document.querySelector(href)
    if (element) {
      const offsetTop = element.offsetTop - 80 // Account for fixed navbar height
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  }

  const scrollToContact = () => {
    setIsMobileMenuOpen(false)
    setActiveSection("contact")
    const element = document.querySelector("#contact")
    if (element) {
      const offsetTop = element.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  }

  const isActive = (href: string) => {
    const sectionId = href.substring(1)
    return activeSection === sectionId
  }

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {/* <img className="img-fluid" width="80px" height="80px" src="/images/icons/Remy-Logo.png" alt="Logo" /> */}
                Fred
              </div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            </div>

            {/* Desktop Navigation */}
            <ul className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative font-medium cursor-pointer transition-colors duration-300 ${
                      isActive(link.href)
                        ? "text-yellow-400"
                        : "text-gray-700 dark:text-gray-300 hover:text-yellow-400 dark:hover:text-yellow-400"
                    }`}
                  >
                    {link.name}
                    {isActive(link.href) && (
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-yellow-400 rounded-full"></span>
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop Controls */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full bg-white dark:bg-black text-gray-700 dark:text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300 border border-gray-200 dark:border-gray-800"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={scrollToContact}
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-md shadow-yellow-400/50"
              >
                Hire Me
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="lg:hidden flex items-center space-x-3">
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full bg-white dark:bg-black text-gray-700 dark:text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300 border border-gray-200 dark:border-gray-800"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={scrollToContact}
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-105 shadow-md shadow-yellow-400/50"
              >
                Hire Me
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-full bg-white dark:bg-black text-gray-700 dark:text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300 border border-gray-200 dark:border-gray-800"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div ref={mobileMenuRef} className="fixed inset-0 flex items-center justify-center bg-white dark:bg-black">
            <div className="text-center space-y-8">
              {navLinks.map((link) => (
                <div key={link.name} className="mobile-menu-item">
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`block text-3xl font-bold transition-colors duration-300 cursor-pointer ${
                      isActive(link.href) ? "text-yellow-400" : "text-gray-900 dark:text-white hover:text-yellow-400"
                    }`}
                  >
                    {link.name}
                  </a>
                </div>
              ))}
              <div className="mobile-menu-item pt-8">
                <button
                  onClick={scrollToContact}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-md shadow-yellow-400/50"
                >
                  Hire Me
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
