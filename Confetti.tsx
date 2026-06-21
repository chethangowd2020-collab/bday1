import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from '../shared/Sparkles';
import { FloatingHearts } from '../shared/FloatingHearts';
import { FloatingBalloons } from '../shared/FloatingBalloons';
import { Confetti } from '../shared/Confetti';
import { Fireworks } from '../shared/Fireworks';

const lines = [
  "ಮಿಂಚಿನಂತ ಆ ನಿನ್ನ ಕಣೋಟ....",
  "ಮುಳುಗಿಸುವ ಆ ನಿನ್ನ ಮುಗುಳುನಗೆಯ ಹೂದೋಟ....",
  "ಪದೇ ಪದೇ ಮರಳು ಮಾಡುವ ಆ ನಿನ್ನ ಮುಂಗುರುಳಿನ ಚಂದದ ಸೆಣಸಾಟ....",
  "ಇವುಗಳನ್ನು ನೋಡುತ್ತ ನಾನೆ ಕಳೆದುಹೋದೆ....",
  "ಕೇವಲ ಎರಡಕ್ಷರದ ಹೆಸರು....",
  "ಆದರೆ ಮನದಲ್ಲಿ ನಾಟಿದ್ದು ಮಾತ್ರ ಆ ಹೆಸರಿನ ಉಸಿರು....💖",
];

export function FinalLevel() {
  const [currentLineIndex, setCurrentLineIndex] = useState(-1);
  const [showOnceAgain, setShowOnceAgain] = useState(false);
  const [showFinalTitle, setShowFinalTitle] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    // Start showing lines one by one
    const lineInterval = setInterval(() => {
      setCurrentLineIndex((prev) => {
        if (prev < lines.length - 1) {
          return prev + 1;
        }
        clearInterval(lineInterval);
        return prev;
      });
    }, 1200);

    // Show "Once Again" after all lines
    const onceAgainTimer = setTimeout(() => {
      setShowOnceAgain(true);
    }, lines.length * 1200 + 1500);

    // Show final title
    const finalTitleTimer = setTimeout(() => {
      setShowFinalTitle(true);
    }, lines.length * 1200 + 3500);

    // Start celebration
    const celebrationTimer = setTimeout(() => {
      setShowCelebration(true);
    }, lines.length * 1200 + 5000);

    return () => {
      clearInterval(lineInterval);
      clearTimeout(onceAgainTimer);
      clearTimeout(finalTitleTimer);
      clearTimeout(celebrationTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 flex flex-col items-center justify-center relative overflow-hidden">
      <Sparkles />
      <FloatingHearts count={30} />
      <FloatingBalloons />
      {showCelebration && <Confetti />}
      {showCelebration && <Fireworks />}

      <div className="relative z-20 text-center px-6 max-w-3xl">
        {lines.slice(0, currentLineIndex + 1).map((line, index) => (
          <AnimatePresence key={index}>
            <motion.p
              className="text-lg sm:text-xl md:text-2xl text-white/90 mb-4 font-medium leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {line}
            </motion.p>
          </AnimatePresence>
        ))}

        {showOnceAgain && (
          <motion.p
            className="text-xl sm:text-2xl md:text-3xl text-pink-200 font-bold mt-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            Once Again Happy Birthday 🥳🤗🩷
          </motion.p>
        )}

        {showFinalTitle && (
          <motion.div
            className="mt-12"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring', damping: 10 }}
          >
            <h1
              className="text-4xl sm:text-5xl md:text-7xl font-bold text-white drop-shadow-2xl"
              style={{
                textShadow: '0 0 40px rgba(255, 105, 180, 0.8), 0 0 80px rgba(255, 105, 180, 0.4)',
              }}
            >
              Happy Birthday Preethi ❤️
            </h1>
            <motion.div
              className="mt-8 text-6xl"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎂
            </motion.div>
          </motion.div>
        )}

        {showCelebration && (
          <motion.div
            className="mt-12 flex flex-wrap justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {['🎉', '🎊', '🥳', '✨', '🎈', '💖', '🌟', '🎁'].map((emoji, index) => (
              <motion.span
                key={index}
                className="text-3xl md:text-4xl"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent" />
    </div>
  );
}
