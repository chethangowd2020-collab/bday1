import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from '../shared/Sparkles';

export function Level4() {
  const navigate = useNavigate();
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const fullText = `I don't usually say things like this, but today I'll make an exception. You have the vibe that just makes things feel easy and a bit more fun without even trying. I hope this year gives you a lot of good moments, less stress, and more reasons to smile (even for no reason 😅). You deserve that. And yeah… just know that you're someone I genuinely appreciate having around 🙃

Also, I feel like you don't always realize how much your presence actually matters. Even small things, like a random conversation or a simple message from you, can change the mood completely.

So on your birthday, just take a moment to enjoy everything and do whatever makes you happy. No overthinking, no stress.

And one more thing… don't change the way you are. That's exactly what makes you, you — and it's honestly something I like.

Once again Happy Birthday 🩷✨`;

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;

        if (containerRef.current) {
          containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
      } else {
        clearInterval(interval);
        setIsComplete(true);
      }
    }, 12);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 flex flex-col items-center justify-center relative overflow-hidden p-4">
      <Sparkles />

      <motion.div
        className="relative z-20 w-full max-w-2xl mt-8"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="flex justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        >
          <img
            src="/images/image copy.png"
            alt="Cute panda"
            className="w-40 h-40 md:w-52 md:h-52 object-contain drop-shadow-2xl"
          />
        </motion.div>

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8 shadow-2xl">
          <motion.div
            ref={containerRef}
            className="text-white text-base md:text-lg leading-relaxed max-h-[50vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent"
            style={{
              whiteSpace: 'pre-wrap',
            }}
          >
            {displayedText}
            <span className="animate-pulse text-white/60">|</span>
          </motion.div>
        </div>

        {isComplete && (
          <motion.button
            onClick={() => navigate('/level5')}
            className="mt-8 mx-auto block px-10 py-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white text-xl font-semibold shadow-xl hover:bg-white/30 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Continue
          </motion.button>
        )}
      </motion.div>
    </div>
  );
}
