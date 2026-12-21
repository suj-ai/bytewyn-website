"use client"

import * as React from "react"

type Theme = "light" | "dark"
type ThemeCtx = { theme: Theme; setTheme: (t: Theme) => void; toggle: () => void }

const ThemeContext = React.createContext<ThemeCtx | null>(null)

function initialTheme(): Theme {
  if (typeof window === "undefined") return "light"
  try {
    const stored = localStorage.getItem("bw-theme")
    if (stored === "light" || stored === "dark") return stored
  } catch {
    /* storage can throw in sandboxed contexts */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>(initialTheme)

  const setTheme = React.useCallback((t: Theme) => {
    // Swap without animating every colour on the page (avoids a 200ms smear).
    const root = document.documentElement
    const style = document.createElement("style")
    style.textContent = "*,*::before,*::after{transition:none!important}"
    document.head.appendChild(style)
    root.classList.toggle("dark", t === "dark")
    // Force a style flush before re-enabling transitions.
    void getComputedStyle(root).opacity
    requestAnimationFrame(() => style.remove())
    try {
      localStorage.setItem("bw-theme", t)
    } catch {
      /* ignore */
    }
    setThemeState(t)
  }, [])

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  const value = React.useMemo(
    () => ({ theme, setTheme, toggle: () => setTheme(theme === "dark" ? "light" : "dark") }),
    [theme, setTheme]
  )
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>")
  return ctx
}
