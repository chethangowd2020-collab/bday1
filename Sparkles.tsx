import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from '../shared/Sparkles';
import { Confetti } from '../shared/Confetti';

interface Heart {
  id: number;
  x: number;
  y: number;
  speed: number;
}

const TARGET_SCORE = 10;

export function Level5() {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [gameWon, setGameWon] = useState(false);
  const [basketX, setBasketX] = useState(50);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!gameAreaRef.current || gameWon) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(10, Math.min(90, x)));
  }, [gameWon]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!gameAreaRef.current || gameWon) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(10, Math.min(90, x)));
  }, [gameWon]);

  useEffect(() => {
    if (gameWon) return;

    const interval = setInterval(() => {
      const newHeart: Heart = {
        id: Date.now() + Math.random(),
        x: Math.random() * 80 + 10,
        y: -5,
        speed: 2 + Math.random() * 2,
      };
      setHearts((prev) => [...prev.slice(-8), newHeart]);
    }, 800);

    return () => clearInterval(interval);
  }, [gameWon]);

  useEffect(() => {
    if (gameWon) return;

    const gameLoop = setInterval(() => {
      setHearts((prevHearts) => {
        const newHearts: Heart[] = [];
        let caught = false;

        for (const heart of prevHearts) {
          const newY = heart.y + heart.speed;

          if (newY > 90 && newY < 100) {
            const basketLeft = basketX - 15;
            const basketRight = basketX + 15;

            if (heart.x > basketLeft && heart.x < basketRight) {
              caught = true;
              setScore((s) => {
                const newScore = s + 1;
                if (newScore >= TARGET_SCORE) {
                  setGameWon(true);
                }
                return newScore;
              });
            }
          }

          if (newY < 105) {
            newHearts.push({ ...heart, y: newY });
          }
        }

        return newHearts;
      });
    }, 50);

    return () => clearInterval(gameLoop);
  }, [basketX, gameWon]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 relative overflow-hidden">
      <Sparkles />
      <Confetti active={gameWon} />

      <div className="relative z-10 h-screen flex flex-col">
        <div className="text-center py-4">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Catch the Hearts!</h1>
          <div className="flex items-center justify-center gap-4">
            <span className="text-white text-lg">Score: {score}/{TARGET_SCORE}</span>
            <div className="w-32 h-3 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-pink-400 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${(score / TARGET_SCORE) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>

        <div
          ref={gameAreaRef}
          className="flex-1 relative cursor-none touch-none"
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          {hearts.map((heart) => (
            <motion.div
              key={heart.id}
              className="absolute text-3xl"
              style={{
                left: `${heart.x}%`,
                top: `${heart.y}%`,
              }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              ❤️
            </motion.div>
          ))}

          <motion.div
            className="absolute bottom-4 text-4xl"
            style={{ left: `${basketX}%` }}
            animate={{ x: '-50%' }}
          >
            🧺
          </motion.div>
        </div>

        <AnimatePresence>
          {gameWon && (
            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="text-center"
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15 }}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Yay 🎉 You unlocked the gifts!
                </h2>
                <motion.button
                  onClick={() => navigate('/level6')}
                  className="px-10 py-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white text-xl font-semibold shadow-xl hover:bg-white/30 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Open Gifts
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
