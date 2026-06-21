import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from '../shared/Sparkles';
import { FloatingHearts } from '../shared/FloatingHearts';

export function Level1() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-500 flex items-center justify-center relative overflow-hidden">
      <Sparkles />
      <FloatingHearts count={20} />

      <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />

      <motion.div
        className="relative z-20 text-center px-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <motion.h1
          className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-12 drop-shadow-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Hey <span className="inline-block">👀</span>...
          <br />
          <span className="text-pink-100">Are you ready for something special?</span>
        </motion.h1>

        <motion.button
          onClick={() => navigate('/level2')}
          className="px-12 py-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white text-xl font-semibold shadow-xl hover:bg-white/30 transition-all duration-300"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            animation: 'pulse 2s infinite',
          }}
        >
          Start
        </motion.button>
      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4); }
          50% { box-shadow: 0 0 0 15px rgba(255, 255, 255, 0); }
        }
      `}</style>
    </div>
  );
}
