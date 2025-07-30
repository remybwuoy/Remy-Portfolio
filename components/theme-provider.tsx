"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: "dark",
  setTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({ children, defaultTheme = "dark" }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      const root = window.document.documentElement
      root.classList.remove("light", "dark")
      root.classList.add(theme)

      // Set CSS custom properties for theme colors
      if (theme === "dark") {
        root.style.setProperty("--bg-primary", "#000000")
        root.style.setProperty("--bg-secondary", "#111111")
        root.style.setProperty("--text-primary", "#ffffff")
        root.style.setProperty("--text-secondary", "#cccccc")
      } else {
        root.style.setProperty("--bg-primary", "#ffffff")
        root.style.setProperty("--bg-secondary", "#f8f9fa")
        root.style.setProperty("--text-primary", "#000000")
        root.style.setProperty("--text-secondary", "#666666")
      }
    }
  }, [theme, mounted])

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      setTheme(theme)
    },
  }

  if (!mounted) {
    return <div className="dark">{children}</div>
  }

  return <ThemeProviderContext.Provider value={value}>{children}</ThemeProviderContext.Provider>
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
