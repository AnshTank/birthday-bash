'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Heart {
  id: number
  x: number
  y: number
}

export default function FloatingHearts({ trigger }: { trigger: boolean }) {
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    if (!trigger) return

    const createHeart = () => ({
      id: Math.random(),
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 50,
    })

    const interval = setInterval(() => {
      setHearts(prev => [...prev, createHeart()])
    }, 200)

    const cleanup = setTimeout(() => {
      clearInterval(interval)
      setTimeout(() => setHearts([]), 3000)
    }, 2000)

    return () => {
      clearInterval(interval)
      clearTimeout(cleanup)
    }
  }, [trigger])

  return (
    <div className="floating-hearts">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ x: heart.x, y: heart.y, opacity: 1, scale: 0 }}
            animate={{ 
              y: -100, 
              opacity: 0, 
              scale: [0, 1, 0.8, 0],
              rotate: [0, 15, -15, 0]
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="absolute text-red-500 text-2xl pointer-events-none"
            onAnimationComplete={() => {
              setHearts(prev => prev.filter(h => h.id !== heart.id))
            }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}