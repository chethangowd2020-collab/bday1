import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { Sparkles } from '../shared/Sparkles';

export function Level2() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isWrong, setIsWrong] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const correctPassword = '2220';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password === correctPassword) {
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/level3');
      }, 1500);
    } else {
      setIsWrong(true);
      setTimeout(() => setIsWrong(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center relative overflow-hidden p-4">
      <Sparkles />

      <AnimatePresence>
        {!isSuccess && (
          <motion.div
            className="relative z-20 w-full max-w-md"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl">
              <motion.div
                className="text-center mb-8"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Lock className="w-12 h-12 text-white/80 mx-auto mb-4" />
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Enter the password to unlock this <span className="inline-block">👀</span>
                </h2>
              </motion.div>

              <form onSubmit={handleSubmit}>
                <div className="relative mb-6">
                  <motion.div
                    animate={isWrong ? { x: [-10, 10, -10, 10, 0] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password..."
                      className="w-full px-6 py-4 bg-white/10 border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-lg text-center tracking-widest font-mono"
                      autoFocus
                    />
                  </motion.div>

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {isWrong && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-300 text-center mb-4 text-sm"
                  >
                    Wrong password! Try again
                  </motion.p>
                )}

                <motion.button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl text-white font-semibold text-lg shadow-lg hover:from-pink-400 hover:to-purple-400 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Unlock
                </motion.button>
              </form>
            </div>
          </motion.div>
        )}

        {isSuccess && (
          <motion.div
            className="relative z-20 text-center"
            initial={{ opacity: 0, scale: 2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-6xl md:text-8xl">🎉</div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">Unlocked!</h2>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
