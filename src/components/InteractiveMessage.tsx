"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onReveal: () => void;
}

export default function InteractiveMessage({ onReveal }: Props) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount >= 3) {
      setIsRevealed(true);
      onReveal();
    }
  };

  const messages = [
    "Click if you remember dominating me in football, UV... ⚽",
    "Click if Pochinki to Georgopol runs were epic... 🎮",
    "Click if this friendship is LEGENDARY... 🏆",
  ];

  return (
    <div className="text-center space-y-8">
      {!isRevealed && (
        <motion.button
          onClick={handleClick}
          className="glass-card px-8 py-4 rounded-full text-lg font-medium hover:animate-glow transition-all duration-300 relative overflow-hidden h-16 flex items-center justify-center"
          style={{ width: "clamp(280px, 90vw, 540px)" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              `0 0 20px rgba(99, 102, 241, ${0.3 + clickCount * 0.2})`,
              `0 0 40px rgba(139, 92, 246, ${0.4 + clickCount * 0.2})`,
              `0 0 20px rgba(99, 102, 241, ${0.3 + clickCount * 0.2})`,
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: clickCount * 0.1 }}
          />
          <span className="relative z-10 text-center">
            {messages[Math.min(clickCount, 2)]}
          </span>

          {/* Click progress indicator */}
          <div
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-yellow-400 to-red-500 transition-all duration-300"
            style={{ width: `${(clickCount / 3) * 100}%` }}
          />
        </motion.button>
      )}

      {/* Click counter */}
      {clickCount > 0 && !isRevealed && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-gray-400"
        >
          {clickCount}/3 clicks - Keep going, UV! 💪
        </motion.p>
      )}

      <AnimatePresence>
        {isRevealed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              boxShadow: [
                "0 0 30px rgba(251, 191, 36, 0.5)",
                "0 0 60px rgba(239, 68, 68, 0.5)",
                "0 0 30px rgba(251, 191, 36, 0.5)",
              ],
            }}
            transition={{
              duration: 1,
              delay: 0.5,
              boxShadow: { duration: 2, repeat: Infinity },
            }}
            className="glass-card p-8 rounded-3xl max-w-2xl mx-auto relative overflow-hidden"
          >
            {/* Celebration particles */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              animate={{
                background: [
                  "radial-gradient(circle at 20% 20%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)",
                  "radial-gradient(circle at 80% 80%, rgba(239, 68, 68, 0.1) 0%, transparent 50%)",
                  "radial-gradient(circle at 20% 20%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.h3
              initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
              animate={{
                opacity: 1,
                scale: [0.5, 1.2, 1],
                rotate: [180, 0, 10, 0],
              }}
              transition={{
                delay: 1,
                type: "spring",
                bounce: 0.6,
                duration: 1.5,
              }}
              className="text-3xl font-bold mb-6 relative z-10"
            >
              <span className="bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
                VICTORY ROYALE! 🏆
              </span>
              <motion.div
                className="absolute -top-2 -right-2 text-2xl"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.3, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🏆
              </motion.div>
            </motion.h3>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="text-lg leading-relaxed space-y-4 relative z-10"
            >
              <motion.p
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 2.2 }}
              >
                From football fields to PUBG battlefields - you've always been
                the champion.
              </motion.p>

              <motion.p
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 2.6 }}
              >
                This friendship doesn't need trophies or screenshots to prove
                it's real.
              </motion.p>

              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 3 }}
                className="text-indigo-300 font-bold text-xl"
              >
                UV + Ansh = Unbeatable Squad Forever! 💪
              </motion.p>

              <motion.p
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 3.4, type: "spring", bounce: 0.5 }}
                className="text-yellow-400 font-bold text-2xl"
              >
                Happy Birthday, Samarth! 🎂✨
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
