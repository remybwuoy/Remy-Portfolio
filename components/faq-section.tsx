"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
  {
    id: 1,
    question: "What technologies do you specialize in?",
    answer:
      "I specialize in modern front-end technologies including React, TypeScript, Tailwind CSS, Bootstrap CSS and various animation libraries. I have experience with Wordpress (Ecommerce, , SEO, Mobile Responsiveness and debugging). I also have experience with back-end technologies like PHP and databases.",
  },
  {
    id: 2,
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary depending on complexity and scope. A simple website might take a day, CMS takes 4 days, while a complex web application could take 2-4 months. I provide detailed timelines during the initial consultation.",
  },
  {
    id: 3,
    question: "Do you offer ongoing maintenance?",
    answer:
      "Yes, I offer ongoing maintenance and support packages to ensure your website stays updated, secure, and performs optimally. This includes regular updates, security monitoring, and performance optimization.",
  },
  {
    id: 4,
    question: "What is your development process?",
    answer:
      "My development process includes discovery and planning, design and prototyping, development and testing, client review and feedback, and finally deployment and launch. I maintain clear communication throughout each phase.",
  },
  {
    id: 5,
    question: "Do you work with international clients?",
    answer:
      "I work with clients worldwide and am comfortable with different time zones. I use modern communication tools to ensure smooth collaboration regardless of location.",
  },
]

export function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [openFAQ, setOpenFAQ] = useState<number | null>(1)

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

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id)
  }

  return (
    <section id="faq" ref={sectionRef} className="py-20 bg-white dark:bg-black scroll-snap-start">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4">FAQ's</h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-12">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden animate-on-scroll opacity-0 translate-y-8 shadow-md shadow-yellow-400/20"
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300"
              >
                <span className="text-lg font-heading font-semibold text-gray-900 dark:text-white">{faq.question}</span>
                {openFAQ === faq.id ? (
                  <ChevronUp className="text-yellow-400" size={24} />
                ) : (
                  <ChevronDown className="text-yellow-400" size={24} />
                )}
              </button>
              {openFAQ === faq.id && (
                <div className="px-8 pb-6">
                  <p className="text-gray-600 dark:text-gray-300 font-body leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center animate-on-scroll opacity-0 translate-y-8" style={{ animationDelay: "0.8s" }}>
          <p className="text-gray-400 font-body mb-6">Still have questions? Let's discuss your project!</p>
          <a
            href="#contact"
            className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-full font-heading font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-md shadow-yellow-400/50"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
