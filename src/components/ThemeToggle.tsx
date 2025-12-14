'use client'
import { motion } from 'framer-motion'
import { useTheme } from '@/hooks/useTheme'
import { useState, useEffect } from 'react'

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  return (
    <motion.button
      onClick={toggleTheme}
      className={`fixed z-50 glass-card rounded-full p-3 transition-transform ${
        isMobile 
          ? 'top-4 right-4' 
          : 'top-6 right-6 hover:scale-110'
      }`}
      whileHover={!isMobile ? { scale: 1.1 } : {}}
      whileTap={{ scale: 0.95 }}
    >
      <motion.span
        initial={false}
        animate={!isMobile ? { rotate: isDark ? 0 : 180 } : {}}
        transition={{ duration: 0.3 }}
        className="text-2xl block"
      >
        {isDark ? '🌙' : '☀️'}
      </motion.span>
    </motion.button>
  )
}