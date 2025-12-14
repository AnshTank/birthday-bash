'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const memories = [
  { year: "School Days", text: "Football fields where UV always outplayed me ⚽", delay: 0 },
  { year: "Year 2-3", text: "From Pochinki to Georgopol - PUBG squad formed 🎮", delay: 0.2 },
  { year: "Year 4-5", text: "Gaming sessions turned into life conversations 👫", delay: 0.4 },
  { year: "Year 6-8", text: "Silent support through every challenge 💪", delay: 0.6 },
  { year: "Year 10+", text: "Samarth Tiwari = UV = My Forever Brother ❤️", delay: 0.8 },
]

export default function MemoryTimeline() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-light text-center mb-16"
      >
        Our Journey
      </motion.h2>
      
      <div className="max-w-3xl mx-auto space-y-6">
        {memories.map((memory, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: memory.delay }}
            className={`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
          >
            <div className={`glass-card p-6 rounded-2xl max-w-md ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
              <motion.h3
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: memory.delay + 0.3 }}
                className="text-indigo-400 font-semibold text-lg mb-2"
              >
                {memory.year}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: memory.delay + 0.5 }}
                className="text-gray-300"
              >
                {memory.text}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}