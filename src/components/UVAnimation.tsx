'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function UVAnimation() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  if (isMobile) {
    return null // Hide on mobile for performance
  }

  return (
    <motion.div
      className="fixed top-10 left-10 z-30"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.8 }}
    >
      <motion.div
        className="text-4xl font-bold text-yellow-400"
        animate={{ 
          textShadow: [
            "0 0 10px rgba(251, 191, 36, 0.8)",
            "0 0 20px rgba(251, 191, 36, 1)",
            "0 0 10px rgba(251, 191, 36, 0.8)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        UV ⚡
      </motion.div>
    </motion.div>
  )
}