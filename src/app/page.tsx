'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeToggle from '@/components/ThemeToggle'
import FloatingHearts from '@/components/FloatingHearts'
import InteractiveMessage from '@/components/InteractiveMessage'
import MemoryTimeline from '@/components/MemoryTimeline'
import PubgElements from '@/components/PubgElements'
import SpecialEntrance from '@/components/SpecialEntrance'
import FinalMessage from '@/components/FinalMessage'
import UVAnimation from '@/components/UVAnimation'

export default function Home() {
  const [showHearts, setShowHearts] = useState(false)
  const [currentSection, setCurrentSection] = useState(0)
  const [showPubgEaster, setShowPubgEaster] = useState(false)
  const [showEntrance, setShowEntrance] = useState(true)

  // PUBG Easter Egg - Show after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowPubgEaster(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  const sections = [
    // Hero Section with Personal Touch
    <motion.section
      key="hero"
      className="min-h-screen flex items-center justify-center px-6 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="text-center max-w-4xl">
        {/* PUBG Easter Egg */}
        <AnimatePresence>
          {showPubgEaster && (
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="absolute top-10 right-10 text-6xl"
            >
              🎮
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-8xl font-light leading-tight">
            <motion.span 
              className="block"
              animate={{ 
                textShadow: [
                  "0 0 20px rgba(99, 102, 241, 0.5)",
                  "0 0 40px rgba(99, 102, 241, 0.8)",
                  "0 0 20px rgba(99, 102, 241, 0.5)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Hey UV! 🎯
            </motion.span>
            <span className="block text-indigo-400">Samarth Tiwari.</span>
            <span className="block">Still Unbeatable.</span>
          </h1>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-xl md:text-2xl text-gray-300 mb-12"
        >
          Happy Birthday to my gaming partner, my brother, my best friend.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 3 }}
          onClick={() => setCurrentSection(1)}
          className="glass-card px-8 py-4 rounded-full text-lg hover:animate-glow transition-all duration-300 relative overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.span
            animate={{ 
              background: [
                "linear-gradient(45deg, #6366f1, #8b5cf6)",
                "linear-gradient(45deg, #f59e0b, #ef4444)",
                "linear-gradient(45deg, #6366f1, #8b5cf6)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 opacity-20"
          />
          Ready Player One? 🎮
        </motion.button>
      </div>
    </motion.section>,

    // Timeline Section
    <motion.section
      key="timeline"
      className="min-h-screen px-6 relative"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex items-center justify-center min-h-screen">
        <MemoryTimeline />
      </div>
      
      {/* Fixed position button on right side */}
      <motion.div
        className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, type: "spring" }}
      >
        <motion.button
          onClick={() => setCurrentSection(2)}
          className="glass-card px-8 py-4 rounded-full hover:animate-glow bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-2xl text-lg font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              "0 10px 30px rgba(99, 102, 241, 0.4)",
              "0 15px 40px rgba(139, 92, 246, 0.6)",
              "0 10px 30px rgba(99, 102, 241, 0.4)"
            ]
          }}
          transition={{ 
            boxShadow: { duration: 2, repeat: Infinity }
          }}
        >
          Next Level 🎮
        </motion.button>
      </motion.div>
    </motion.section>,

    // Gaming & Sports Memories Section
    <motion.section
      key="pubg"
      className="min-h-screen flex items-center justify-center px-6 relative"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.8 }}
    >
      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 text-4xl"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 10, -10, 0]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        ⚽
      </motion.div>
      <motion.div
        className="absolute top-20 right-10 text-4xl"
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, -10, 10, 0]
        }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
      >
        🪂
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-10 text-3xl"
        animate={{ 
          x: [0, 20, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
      >
        🎯
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-10 text-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: [0, 360]
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
      >
        🏆
      </motion.div>

      <div className="text-center max-w-3xl">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-6xl font-light mb-16"
        >
          <span className="text-green-400">Football</span> & <span className="text-yellow-400">PUBG</span> Days
        </motion.h2>
        
        {[
          "School football fields - you were always the better player ⚽",
          "From Pochinki drops to Georgopol city runs 🏃‍♂️",
          "Remember our first victory royale? 🏆",
          "'UV, revive me!' - became our friendship anthem.",
          "Late-night PUBG sessions that turned into life talks.",
          "You dominated football, I tried to keep up in PUBG 😄"
        ].map((text, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + index * 0.3, type: "spring" }}
            className="text-lg md:text-xl mb-4 text-gray-300 glass-card p-4 rounded-2xl"
          >
            {text}
          </motion.p>
        ))}

      </div>
      
      {/* Fixed position button outside the div */}
      <motion.div
        className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3.5, type: "spring" }}
      >
        <motion.button
          onClick={() => setCurrentSection(3)}
          className="glass-card px-8 py-4 rounded-full hover:animate-glow bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-2xl text-lg font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              "0 10px 30px rgba(251, 191, 36, 0.4)",
              "0 15px 40px rgba(239, 68, 68, 0.6)",
              "0 10px 30px rgba(251, 191, 36, 0.4)"
            ]
          }}
          transition={{ 
            boxShadow: { duration: 2, repeat: Infinity }
          }}
        >
          Winner! 🏆
        </motion.button>
      </motion.div>
    </motion.section>,

    // Personal Birthday Letter
    <motion.section
      key="letter"
      className="min-h-screen flex items-center justify-center px-6 relative"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.2 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated Background Elements */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)"
          ]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <motion.div
        className="glass-card p-8 md:p-12 rounded-3xl max-w-4xl text-center relative z-10"
        animate={{ 
          boxShadow: [
            "0 0 20px rgba(99, 102, 241, 0.3)",
            "0 0 40px rgba(99, 102, 241, 0.5)",
            "0 0 60px rgba(139, 92, 246, 0.4)",
            "0 0 20px rgba(99, 102, 241, 0.3)"
          ]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <motion.h2
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", bounce: 0.4 }}
          className="text-3xl md:text-5xl font-medium mb-8"
        >
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Happy Birthday, UV! 🎂
          </span>
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-lg md:text-xl leading-relaxed space-y-6"
        >
          <motion.p
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            From school football fields where you always won,<br/>
            <span className="text-green-400">to Pochinki-Georgopol PUBG runs,</span><br/>
            <span className="text-yellow-400">you've been my constant teammate.</span>
          </motion.p>
          
          <motion.p
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.6 }}
          >
            No trophies or victory screenshots needed,<br/>
            <span className="text-purple-400">our bond is legendary.</span>
          </motion.p>
          
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2 }}
            className="text-indigo-300 font-medium text-2xl"
          >
            Samarth Tiwari = UV = My Brother Forever 💙
          </motion.p>
        </motion.div>

      </motion.div>
      
      {/* Fixed position button outside the card */}
      <motion.div
        className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.5, type: "spring" }}
      >
        <motion.button
          onClick={() => setCurrentSection(4)}
          className="glass-card px-8 py-4 rounded-full hover:animate-glow bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl text-lg font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              "0 10px 30px rgba(168, 85, 247, 0.4)",
              "0 15px 40px rgba(236, 72, 153, 0.6)",
              "0 10px 30px rgba(168, 85, 247, 0.4)"
            ]
          }}
          transition={{ 
            boxShadow: { duration: 2, repeat: Infinity }
          }}
        >
          Final Surprise 🎁
        </motion.button>
      </motion.div>
    </motion.section>,

    // Interactive Surprise Section
    <motion.section
      key="surprise"
      className="min-h-screen flex items-center justify-center px-6 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-6xl font-light mb-12"
        >
          Final Boss Level 🎮
        </motion.h2>
        
        <InteractiveMessage onReveal={() => setShowHearts(true)} />
        
        {/* Floating celebration elements */}
        <motion.div
          className="absolute top-10 left-10 text-5xl"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🎂
        </motion.div>
        
        <motion.div
          className="absolute bottom-10 right-10 text-4xl"
          animate={{ 
            y: [0, -30, 0],
            rotate: [0, 15, -15, 0]
          }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        >
          🎉
        </motion.div>
      </div>
      
      {/* Next button to final message */}
      <motion.div
        className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 5, type: "spring" }}
      >
        <motion.button
          onClick={() => setCurrentSection(5)}
          className="glass-card px-8 py-4 rounded-full hover:animate-glow bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-2xl text-lg font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              "0 10px 30px rgba(34, 197, 94, 0.4)",
              "0 15px 40px rgba(20, 184, 166, 0.6)",
              "0 10px 30px rgba(34, 197, 94, 0.4)"
            ]
          }}
          transition={{ 
            boxShadow: { duration: 2, repeat: Infinity }
          }}
        >
          One Last Thing... 🎁
        </motion.button>
      </motion.div>
    </motion.section>,

    // Final Birthday Message
    <motion.section
      key="final"
      className="min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <FinalMessage />
    </motion.section>
  ]

  return (
    <main className="relative">
      <SpecialEntrance onComplete={() => setShowEntrance(false)} />
      
      {!showEntrance && (
        <>
          <ThemeToggle />
          <FloatingHearts trigger={showHearts} />
          <PubgElements />
          <UVAnimation />
      
      <AnimatePresence mode="wait">
        {sections[currentSection]}
      </AnimatePresence>

      {/* Navigation dots */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-40">
        {sections.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSection(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSection 
                ? 'bg-indigo-500 scale-125' 
                : 'bg-gray-600 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Footer */}
      <motion.footer
        className="fixed bottom-4 right-4 text-sm text-gray-400 z-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
      >
        <motion.span
          animate={{ 
            color: [
              "#9ca3af",
              "#fbbf24", 
              "#8b5cf6",
              "#9ca3af"
            ]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          For UV (Samarth) - From your gaming buddy, Ansh 🎮❤️
        </motion.span>
      </motion.footer>
        </>
      )}
    </main>
  )
}