"use client"

import { useRef, useEffect } from "react"
import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"
import { FaXTwitter } from "react-icons/fa6";

export const AboutSection = () => {
  const socialLinks = [
      { icon: Github, href: "https://github.com", label: "GitHub" },
      { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
      { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
      { icon: Mail, href: "mailto:fred4dev@gmail.com", label: "Email" },
    ]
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
    <section id="about" ref={sectionRef} className="py-20 bg-white dark:bg-black relative overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 mb-10 lg:mb-0 animate-on-scroll opacity-0 translate-y-8">
            <h2 className="text-3xl font-heading font-bold text-gray-800 dark:text-white mb-4">About Me</h2>
            <p className="text-gray-600 dark:text-gray-300 font-body leading-relaxed mb-6">
              I am a passionate software developer with a strong background in building web applications. I enjoy
              solving complex problems and creating innovative solutions.
            </p>
            <p className="text-gray-600 dark:text-gray-300 font-body leading-relaxed mb-6">
              My expertise includes React, Node.js, and various other technologies. I am always eager to learn new
              things and stay up-to-date with the latest industry trends.
            </p>
            <p className="text-gray-600 dark:text-gray-300 font-body leading-relaxed">
              I am currently looking for new opportunities to contribute my skills and experience to a challenging and
              rewarding project.
            </p>
          </div>
          <div className="lg:col-span-5 animate-on-scroll opacity-0 translate-y-8">
            <div className="flex justify-content-center">
              <img
                src="images/backgrounds/Fred-Profile-Image.webp"
                alt="Fred Fafa - Professional Profile"
                className="rounded-lg shadow-lg object-contain h-96 border-2 shadow-yellow-400/50"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
