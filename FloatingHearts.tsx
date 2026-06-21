import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from '../shared/Sparkles';
import { FloatingBalloons } from '../shared/FloatingBalloons';
import { Confetti } from '../shared/Confetti';

export function Level3() {
  const navigate = useNavigate();
  const [displayText, setDisplayText] = useState('');
  const [showButton, setShowButton] = useState(false);
  const fullText = 'Happy Birthday Preethi';
  const typingCompleteRef = useRef(false);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
        typingCompleteRef.current = true;
        setTimeout(() => setShowButton(true), 2000);
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-400 to-indigo-500 flex flex-col items-center justify-center relative overflow-hidden">
      <Sparkles />
      <FloatingBalloons />
      <Confetti active={typingCompleteRef.current} />

      <div className="relative z-20 text-center px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white drop-shadow-2xl">
            <span className="inline-block relative">
              {displayText}
              <span className="animate-pulse">|</span>
              <motion.span
                className="absolute -right-8 top-0 text-4xl md:text-6xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                ❤️
              </motion.span>
            </span>
          </h1>

          <motion.div
            className="absolute inset-0 blur-xl opacity-50 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        <motion.p
          className="text-white/80 text-lg md:text-xl mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          ✨ Another year of beautiful moments ✨
        </motion.p>

        {showButton && (
          <motion.button
            onClick={() => navigate('/level4')}
            className="mt-12 px-10 py-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white text-xl font-semibold shadow-xl hover:bg-white/30 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Next
          </motion.button>
        )}
      </div>
    </div>
  );
}
