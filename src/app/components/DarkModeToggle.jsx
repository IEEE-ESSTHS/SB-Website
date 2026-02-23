// src/components/DarkModeToggle.jsx
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline'
import { useState, useEffect } from 'react'

export default function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(
    document.documentElement.classList.contains('dark')
  )

  useEffect(() => {
    // Update state when dark mode changes
    const updateDarkMode = () => {
      setDarkMode(document.documentElement.classList.contains('dark'))
    }
    
    window.addEventListener('storage', updateDarkMode)
    return () => window.removeEventListener('storage', updateDarkMode)
  }, [])

  return (
    <button
      onClick={() => {
        window.toggleDarkMode()
        setDarkMode(!darkMode)
      }}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
      aria-label="Toggle dark mode"
    >
      {darkMode ? (
        <SunIcon className="w-5 h-5 text-yellow-500" />
      ) : (
        <MoonIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
      )}
    </button>
  )
}