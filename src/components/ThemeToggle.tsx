import { useState } from "react"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

const LIGHT_THEME_COLOR = "#fafafa"
const DARK_THEME_COLOR = "#0a0d12"

/** Light by default. index.html applies a saved "dark" choice before first paint. */
export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))

  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle("dark", next)
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? DARK_THEME_COLOR : LIGHT_THEME_COLOR)
    try {
      if (next) localStorage.setItem("theme", "dark")
      else localStorage.removeItem("theme")
    } catch {
      // Storage can be blocked (private mode); the choice then lasts for this page view only.
    }
    setDark(next)
  }

  const Icon = dark ? Sun : Moon
  return (
    <button type="button" onClick={toggle} aria-pressed={dark} aria-label="Dark mode" title={dark ? "Switch to light mode" : "Switch to dark mode"} className={cn(className)}>
      <Icon className="size-5" aria-hidden="true" />
    </button>
  )
}
