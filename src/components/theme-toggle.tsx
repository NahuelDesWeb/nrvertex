"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { useThemeTransition } from "@/components/theme-transition"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const { toggleTheme } = useThemeTransition()
  
  // Pre-fetch la hoja de estilos del otro tema
  React.useEffect(() => {
    const isDark = theme === 'dark';
    const link = document.createElement('link')
    link.rel = 'prefetch'
    link.as = 'style'
    link.href = `/_next/static/css/app/layout.css?v=${Date.now()}&theme=${isDark ? 'light' : 'dark'}`
    document.head.appendChild(link)
    return () => {
      document.head.removeChild(link)
    }
  }, [theme])

  const handleThemeChange = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    toggleTheme(newTheme, () => {
      setTheme(newTheme);
    });
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleThemeChange} className="h-11 w-11 rounded-full">
      <Sun className="h-6 w-6 rotate-0 scale-100 transition-all duration-500 dark:-rotate-180 dark:scale-0" />
      <Moon className="absolute h-6 w-6 rotate-180 scale-0 transition-all duration-500 dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
