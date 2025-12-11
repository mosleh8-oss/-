import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronRight, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

import FloatingHearts from './components/FloatingHearts';
import MusicPlayer from './components/MusicPlayer';
import AiPoemCard from './components/AiPoemCard';
import { HERO_NAME, INTRO_TEXT, CONFESSION_TEXT, MEMORIES } from './constants';
import { AppStage } from './types';

function App() {
  const [stage, setStage] = useState<AppStage>(AppStage.LANDING);
  const [showButton, setShowButton] = useState(false);

  // Typewriter effect trigger
  useEffect(() => {
    if (stage === AppStage.CONFESSION) {
      const timer = setTimeout(() => setShowButton(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const handleConfetti = () => {
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    setStage(AppStage.SUCCESS);
  };

  return (
    <div className="min-h-screen relative overflow-hidden text-gray-800">
      <FloatingHearts />
      <MusicPlayer />

      <AnimatePresence mode="wait">
        
        {/* STAGE 1: LANDING */}
        {stage === AppStage.LANDING && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            className="h-screen flex flex-col items-center justify-center p-6 text-center z-10 relative"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="bg-white/80 p-8 rounded-full shadow-2xl mb-8"
            >
              <Heart className="text-red-500 fill-red-500 w-24 h-24 animate-pulse" />
            </motion.div>
            
            <motion.h1 
              className="text-4xl md:text-6xl font-chinese-art mb-4 text-pink-700"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {HERO_NAME}
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-600 font-handwriting mb-12"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {INTRO_TEXT}
            </motion.p>

            <motion.button
              onClick={() => setStage(AppStage.GALLERY)}
              className="group flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              开启旅程 <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        )}

        {/* STAGE 2: GALLERY / MEMORIES */}
        {stage === AppStage.GALLERY && (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="min-h-screen py-12 px-4 flex flex-col items-center z-10 relative"
          >
            <h2 className="text-3xl font-chinese-art text-pink-800 mb-12 mt-8">我们的点点滴滴</h2>
            
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {MEMORIES.map((mem, index) => (
                <motion.div
                  key={mem.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white p-4 rounded-2xl shadow-xl transform hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl mb-4 bg-gray-100">
                    <img src={mem.image} alt={mem.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-pink-500 text-sm font-bold mb-1">{mem.date}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{mem.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{mem.description}</p>
                </motion.div>
              ))}
            </div>

            <AiPoemCard />

            <motion.button
              onClick={() => setStage(AppStage.CONFESSION)}
              className="mt-12 bg-white text-pink-600 border-2 border-pink-200 px-8 py-3 rounded-full text-lg font-bold hover:bg-pink-50 transition-colors shadow-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              还有话对你说...
            </motion.button>
          </motion.div>
        )}

        {/* STAGE 3: CONFESSION */}
        {stage === AppStage.CONFESSION && (
          <motion.div
            key="confession"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-6 z-10 relative bg-pink-50/80 backdrop-blur-sm"
          >
            <motion.div 
              className="max-w-2xl bg-white/90 p-8 md:p-12 rounded-3xl shadow-2xl border border-pink-100"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="prose prose-pink prose-lg font-chinese-art text-xl md:text-2xl leading-loose text-gray-700 whitespace-pre-line text-center">
                {CONFESSION_TEXT}
              </div>

              {showButton && (
                <motion.div 
                  className="mt-12 flex flex-col items-center gap-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="text-sm text-gray-500 font-sans mb-2">Are you ready?</p>
                  <div className="flex gap-4">
                    <motion.button
                      onClick={handleConfetti}
                      className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full text-xl font-bold shadow-lg flex items-center gap-2"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Heart className="fill-white" /> 我愿意
                    </motion.button>
                    
                    {/* "No" button that runs away - a classic playful trope */}
                    <motion.button
                      className="bg-gray-200 text-gray-500 px-8 py-4 rounded-full text-xl font-bold shadow-inner"
                      whileHover={{ 
                        x: Math.random() * 200 - 100, 
                        y: Math.random() * 200 - 100,
                        opacity: 0.5 
                      }}
                    >
                      再想想
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}

        {/* STAGE 4: SUCCESS */}
        {stage === AppStage.SUCCESS && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-screen flex flex-col items-center justify-center text-center p-6 z-20 relative"
          >
            <div className="bg-white/90 p-10 rounded-full shadow-2xl mb-8">
              <Check className="text-green-500 w-32 h-32" strokeWidth={3} />
            </div>
            <h1 className="text-4xl md:text-6xl font-chinese-art text-red-600 mb-4">
              谢谢你！
            </h1>
            <p className="text-2xl text-pink-700 font-handwriting">
              余生请多指教，{HERO_NAME}。
            </p>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

export default App;