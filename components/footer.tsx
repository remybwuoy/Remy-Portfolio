"use client"

import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"

export function Footer() {
  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Mail, href: "mailto:fred4dev@gmail.com", label: "Email" },
  ]

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <footer className="relative bg-black text-white">
      {/* Curved Top Border with Yellow Shadow */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-16 drop-shadow-lg"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{
            filter: "drop-shadow(0 -4px 8px rgba(251, 191, 36, 0.3))",
          }}
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-white dark:fill-black"
          ></path>
        </svg>
      </div>

      <div className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="text-2xl font-heading font-bold text-white">Fred Fafa</div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              </div>
              <p className="font-body text-gray-400 mb-6 max-w-md">
                Passionate web developer creating exceptional digital experiences with modern technologies and
                innovative design solutions.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 rounded-full flex items-center justify-center hover:from-yellow-500 hover:via-yellow-600 hover:to-yellow-700 text-gray-900 transition-all duration-300 shadow-lg shadow-yellow-400/30 transform hover:scale-110 hover:animate-pulse"
                    aria-label={social.label}
                    style={{
                      backgroundSize: "200% 200%",
                      animation: "gradientShift 3s ease infinite",
                    }}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="font-body text-gray-400 hover:text-yellow-400 transition-colors duration-300 hover:translate-x-1 transform inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-heading font-semibold text-white mb-4">Contact Info</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 group">
                  <Mail size={16} className="text-yellow-400 group-hover:animate-pulse" />
                  <Link href="mailto:fred4dev@gmail.com" className="font-body text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                    fred4dev@gmail.com
                  </Link>
                </div>
                <div className="flex items-center space-x-3 group">
                  <Phone size={16} className="text-yellow-400 group-hover:animate-pulse" />
                  <Link href={"tel:0279761912"} className="font-body text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                    +233 279 761 912
                  </Link>
                </div>
                <div className="flex items-center space-x-3 group">
                  <MapPin size={16} className="text-yellow-400 group-hover:animate-pulse" />
                  <span className="font-body text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                    San Francisco, CA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="text-lg font-heading font-bold text-yellow-400">Fred Fafa</div>
            </div>
            <p className="font-body text-gray-400 text-sm">
              © {new Date().getFullYear()} Fred Fafa. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
