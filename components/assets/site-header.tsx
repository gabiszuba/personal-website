"use client"

import { useEffect, useState } from "react"

export function SiteHeader() {
  const fullTitle = "guest@host:~$ welcome"
  const [visibleTitle, setVisibleTitle] = useState("")

  useEffect(() => {
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setVisibleTitle(fullTitle.slice(0, index))
      if (index >= fullTitle.length) {
        window.clearInterval(timer)
      }
    }, 70)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <header id="home" className="text-center py-8">
      <div className="w-full border-2 border-border bg-card px-4 py-8 shadow-[8px_8px_0_0_rgba(255,111,181,0.2)]">
        <h1 className="text-lg! md:text-2xl! font-bold font-mono tracking-wide">
          {visibleTitle}
          <span className="animate-blink text-primary">_</span>
        </h1>
      </div>
    </header>
  )
}
