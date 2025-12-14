'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface Props {
  onComplete: () => void
}

export default function SpecialEntrance({ onComplete }: Props) {
  const [currentStep, setCurrentStep] = useState(0)
  const [showContent, setShowContent] = useState(true)

  const steps = [
    { text: "Loading...", emoji: "⏳" },
    { text: "Connecting to PUBG servers...", emoji: "🌐" },
    { text: "Finding UV...", emoji: "🔍" },
    { text: "Player found: Samarth Tiwari", emoji: "✅" },
    { text: "Preparing birthday surprise...", emoji: "🎁" },
    { text: "Ready!", emoji: "🚀" }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1
        } else {
          setTimeout(() => {
            setShowContent(false)
            setTimeout(onComplete, 800)
          }, 2000)
          clearInterval(timer)
          return prev
        }
      })
    }, 1500)

    return () => clearInterval(timer)
  }, [onComplete, steps.length])

  return (
    <AnimatePresence>
      {showContent && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 bg-black z-50 flex items-center justify-center overflow-hidden"
        >
          <div className="text-center max-w-md mx-auto px-4">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-6xl mb-6"
              >
                {steps[currentStep].emoji}
              </motion.div>
              <motion.p
                className="text-lg text-white font-mono leading-relaxed"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {steps[currentStep].text}
              </motion.p>
            </motion.div>

            {/* Loading bar */}
            <div className="w-80 h-2 bg-gray-800 rounded-full overflow-hidden mb-4 mx-auto">
              <motion.div
                className="h-full bg-gradient-to-r from-yellow-400 to-red-500"
                initial={{ width: "0%" }}
                animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>

            <motion.p
              className="text-sm text-gray-400"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}