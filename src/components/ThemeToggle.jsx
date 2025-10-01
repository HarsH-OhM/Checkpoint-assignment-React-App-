import React, { useEffect, useState } from 'react'

const STORAGE_KEY = 'theme-preference'

export default function ThemeToggle(){
  const [dark, setDark] = useState(() => {
    try {
      const selectedTheme = localStorage.getItem(STORAGE_KEY)
      if (selectedTheme) return selectedTheme === 'dark'
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    } catch { return false }
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  }, [dark])

  return (
    <button
      onClick={() => setDark(d => !d)}
      aria-pressed={dark}
      className="px-3 py-1 border border-black rounded-md text-sm focus:outline-none focus:ring text-black"
      >
      Theme: {dark ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  )
}
