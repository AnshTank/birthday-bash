'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function PubgElements() {
  const [showElements, setShowElements] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
    const timer = setTimeout(() => setShowElements(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  // No elements on mobile for performance
  const pubgItems = isMobile ? [] : [
    { emoji: '🎯', delay: 0, position: { top: '10%', left: '10%' } },
    { emoji: '🪂', delay: 0.5, position: { top: '20%', right: '15%' } },
    { emoji: '🔫', delay: 1, position: { bottom: '30%', left: '20%' } },
    { emoji: '🏆', delay: 1.5, position: { bottom: '20%', right: '10%' } },
  ]

  if (!showElements || isMobile) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {pubgItems.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 1, 0.7, 1],
            scale: [0, 1.2, 0.8, 1],
            rotate: [180, 0, 10, 0],
            y: [0, -10, 0]
          }}
          transition={{ 
            duration: 2,
            delay: item.delay || 0,
            repeat: Infinity,
            repeatDelay: 8,
            ease: "easeInOut"
          }}
          className="absolute text-4xl"
          style={item.position}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  )
}