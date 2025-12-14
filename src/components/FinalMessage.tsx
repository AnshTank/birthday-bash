'use client'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function FinalMessage() {
  const [showParts, setShowParts] = useState([false, false, false, false])

  useEffect(() => {
    const timers = [
      setTimeout(() => setShowParts(prev => [true, ...prev.slice(1)]), 500),
      setTimeout(() => setShowParts(prev => [prev[0], true, ...prev.slice(2)]), 1500),
      setTimeout(() => setShowParts(prev => [...prev.slice(0, 2), true, prev[3]]), 2500),
      setTimeout(() => setShowParts(prev => [...prev.slice(0, 3), true]), 3500)
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Subtle floating particles */}
      <motion.div
        className="absolute top-20 left-20 w-2 h-2 bg-yellow-400 rounded-full"
        animate={{ 
          y: [0, -100, 0],
          opacity: [0.3, 1, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 0 }}
      />
      <motion.div
        className="absolute top-40 right-32 w-3 h-3 bg-blue-400 rounded-full"
        animate={{ 
          x: [0, 50, 0],
          opacity: [0.4, 1, 0.4]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-32 left-32 w-2 h-2 bg-green-400 rounded-full"
        animate={{ 
          scale: [1, 2, 1],
          opacity: [0.3, 0.8, 0.3]
        }}
        transition={{ duration: 3, repeat: Infinity, delay: 2 }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-light mb-4">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Happy Birthday, brother. 🎂
            </span>
          </h1>
        </motion.div>

        {/* Message cards */}
        <div className="grid gap-8 max-w-4xl mx-auto">
          {/* Blessing */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ 
              opacity: showParts[0] ? 1 : 0,
              x: showParts[0] ? 0 : -60
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass-card p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-300/20"
          >
            <p className="text-lg text-white leading-relaxed">
              May God bless you with everything you deserve—and maybe a little extra luck too. 🙏
            </p>
          </motion.div>

          {/* Nostalgia */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ 
              opacity: showParts[1] ? 1 : 0,
              x: showParts[1] ? 0 : 60
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass-card p-8 rounded-2xl bg-gradient-to-br from-green-500/10 to-teal-500/10 border border-green-300/20 ml-auto max-w-3xl"
          >
            <p className="text-lg text-green-100 font-medium mb-4">
              Hopefully life lets us relive those days again:
            </p>
            <p className="text-white leading-relaxed">
              football till we're tired, ⚽<br/>
              and those legendary afternoon PUBG fights where Pochinki and Georgopol were always too hot to survive. 🎮🔥
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ 
              opacity: showParts[2] ? 1 : 0,
              y: showParts[2] ? 0 : 60
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass-card p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-300/20"
          >
            <p className="text-lg text-purple-100 font-semibold mb-4">
              Jokes aside, let's not forget the real mission— 🎯
            </p>
            <p className="text-white leading-relaxed">
              to earn our freedom,<br/>
              make our families proud,<br/>
              and be the ones who change the family line forever.
            </p>
          </motion.div>

          {/* Final message */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: showParts[3] ? 1 : 0,
              scale: showParts[3] ? 1 : 0.9
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mt-8"
          >
            <motion.p
              className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"
              animate={showParts[3] ? {
                textShadow: [
                  "0 0 20px rgba(251, 191, 36, 0.3)",
                  "0 0 30px rgba(251, 191, 36, 0.5)",
                  "0 0 20px rgba(251, 191, 36, 0.3)"
                ]
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              No pressure… but yeah, full pressure 😄💪
            </motion.p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}