"use client"

import { useState, useEffect } from "react"
import { Preloader } from "@/components/preloader"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SpecializeSection } from "@/components/specialize-section"
import { ProjectsSection } from "@/components/projects-section"
// import { CustomerReviewsSection } from "@/components/customer-reviews-section"
import { FAQSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { FloatingElements } from "@/components/floating-elements"
import { ScrollManager } from "@/components/scroll-manager"
import { Toaster } from "@/components/ui/toaster"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time and ensure minimum display time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000) // Minimum 3 seconds for preloader

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {isLoading && <Preloader />}
      <div
        className={`min-h-screen bg-white dark:bg-black transition-opacity duration-500 ${isLoading ? "opacity-0" : "opacity-100"}`}
      >
        <ScrollManager />
        <FloatingElements />
        <Navbar />

        <main>
          <section id="home">
            <HeroSection />
          </section>

          <section id="about">
            <AboutSection />
          </section>

          <section id="specialize">
            <SpecializeSection />
          </section>

          <section id="projects">
            <ProjectsSection />
          </section>

          {/* <section id="reviews">
            <CustomerReviewsSection />
          </section> */}

          <section id="faq">
            <FAQSection />
          </section>

          <section id="contact">
            <ContactSection />
          </section>
        </main>

        <Footer />
        <BackToTop />
        <Toaster />
      </div>
    </>
  )
}
