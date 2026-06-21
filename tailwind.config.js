import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Balloon {
  id: number;
  x: number;
  delay: number;
  duration: number;
  color: string;
}

const colors = ['#FF69B4', '#FF1493', '#E6E6FA', '#DDA0DD', '#FFC0CB', '#DA70D6', '#FFB6C1'];

export function FloatingBalloons() {
  const [balloons, setBalloons] = useState<Balloon[]>([]);

  useEffect(() => {
    const newBalloons: Balloon[] = [];
    for (let i = 0; i < 12; i++) {
      newBalloons.push({
        id: i,
        x: Math.random() * 90 + 5,
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    setBalloons(newBalloons);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {balloons.map((balloon) => (
        <motion.div
          key={balloon.id}
          className="absolute"
          style={{
            left: `${balloon.x}%`,
            bottom: -80,
          }}
          animate={{
            y: [0, -window.innerHeight - 150],
            x: [0, Math.sin(Math.random()) * 50],
          }}
          transition={{
            duration: balloon.duration,
            repeat: Infinity,
            delay: balloon.delay,
            ease: 'linear',
          }}
        >
          <svg width="40" height="60" viewBox="0 0 40 60">
            <ellipse cx="20" cy="25" rx="18" ry="22" fill={balloon.color} />
            <path
              d="M20 47 L22 60 L18 60 Z"
              fill={balloon.color}
            />
            <line
              x1="20"
              y1="60"
              x2="20"
              y2="80"
              stroke={balloon.color}
              strokeWidth="1"
            />
            <ellipse cx="20" cy="25" rx="8" ry="10" fill="rgba(255,255,255,0.3)" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
