import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Firework {
  id: number;
  x: number;
  y: number;
  color: string;
  delay: number;
}

const colors = ['#FF69B4', '#FF1493', '#E6E6FA', '#DDA0DD', '#FFC0CB', '#DA70D6', '#FFD700', '#FF6B6B'];

export function Fireworks() {
  const [fireworks, setFireworks] = useState<Firework[]>([]);

  useEffect(() => {
    const newFireworks: Firework[] = [];
    for (let i = 0; i < 20; i++) {
      newFireworks.push({
        id: i,
        x: Math.random() * 80 + 10,
        y: Math.random() * 50 + 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 4,
      });
    }
    setFireworks(newFireworks);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {fireworks.map((firework) => (
        <motion.div
          key={firework.id}
          className="absolute"
          style={{
            left: `${firework.x}%`,
            top: `${firework.y}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: firework.delay,
            ease: 'easeOut',
          }}
        >
          <div className="relative">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  backgroundColor: firework.color,
                  transform: `rotate(${i * 45}deg)`,
                }}
                animate={{
                  y: [0, -30],
                  opacity: [1, 0],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: firework.delay,
                }}
              />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
