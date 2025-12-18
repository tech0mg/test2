'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { StageProps } from '@/types/game.types';
import { MESSAGES } from '@/lib/constants';

// Elegant decorative elements - hearts, flowers, rings, sparkles
const ELEGANT_DECORATIONS = [
  { emoji: '💕', size: 'text-5xl', glow: 'drop-shadow-[0_0_8px_rgba(255,192,203,0.6)]' },
  { emoji: '🌸', size: 'text-6xl', glow: 'drop-shadow-[0_0_10px_rgba(255,182,193,0.7)]' },
  { emoji: '💎', size: 'text-4xl', glow: 'drop-shadow-[0_0_12px_rgba(200,220,255,0.8)]' },
  { emoji: '🌹', size: 'text-5xl', glow: 'drop-shadow-[0_0_8px_rgba(220,100,120,0.6)]' },
  { emoji: '💍', size: 'text-5xl', glow: 'drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]' },
  { emoji: '✨', size: 'text-4xl', glow: 'drop-shadow-[0_0_10px_rgba(255,255,200,0.9)]' },
  { emoji: '🥂', size: 'text-5xl', glow: 'drop-shadow-[0_0_8px_rgba(255,230,180,0.7)]' },
  { emoji: '🦋', size: 'text-4xl', glow: 'drop-shadow-[0_0_8px_rgba(180,160,255,0.6)]' },
];

export default function Stage7Celebration({ onComplete }: StageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5 }}
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 50%, #ffd6e8 100%)',
      }}
    >
      {/* Elegant floating decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => {
          const decoration = ELEGANT_DECORATIONS[i % ELEGANT_DECORATIONS.length];
          const startX = Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000);
          const drift = (Math.random() - 0.5) * 100; // Horizontal drift

          return (
            <motion.div
              key={i}
              initial={{
                y: -100,
                x: startX,
                opacity: 0,
                rotate: Math.random() * 360,
                scale: 0.8 + Math.random() * 0.4,
              }}
              animate={{
                y: typeof window !== 'undefined' ? window.innerHeight + 100 : 1000,
                x: startX + drift,
                opacity: [0, 0.9, 0.9, 0],
                rotate: Math.random() * 360 + 180,
              }}
              transition={{
                duration: 5 + Math.random() * 4,
                delay: Math.random() * 3,
                repeat: Infinity,
                repeatDelay: Math.random() * 2,
                ease: 'easeInOut',
              }}
              className={`absolute ${decoration.size} ${decoration.glow}`}
              style={{
                filter: i % 4 === 0 ? 'blur(1px)' : 'none', // Add depth with occasional blur
              }}
            >
              {decoration.emoji}
            </motion.div>
          );
        })}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-10 md:px-16 max-w-5xl">
        {/* Elegant cursive title */}
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-[family-name:var(--font-great-vibes)] text-7xl md:text-9xl mb-12"
          style={{
            color: '#d4145a',
            textShadow: '0 2px 20px rgba(212, 20, 90, 0.3), 0 0 40px rgba(255, 192, 203, 0.2)',
            letterSpacing: '0.05em',
          }}
        >
          {MESSAGES.CELEBRATION.TITLE}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-2xl md:text-3xl text-gray-700 mb-16 font-light px-4"
          style={{
            textShadow: '0 1px 2px rgba(0,0,0,0.1)',
          }}
        >
          {MESSAGES.CELEBRATION.SUBTITLE}
        </motion.p>

        {/* Congratulations illustration with glow */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5, type: 'spring' }}
          className="mb-16 flex justify-center"
        >
          <div
            style={{
              filter: 'drop-shadow(0 0 20px rgba(255, 192, 203, 0.6)) drop-shadow(0 0 40px rgba(255, 182, 193, 0.4))',
            }}
          >
            <Image
              src="/assets/congra.png"
              alt="Congratulations"
              width={300}
              height={300}
              className="w-64 h-64 md:w-80 md:h-80 object-contain"
              priority
            />
          </div>
        </motion.div>

        {/* Luxurious button with enhanced styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="relative"
        >
          {/* Animated glow ring */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400 rounded-full blur-xl"
          />

          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: '0 25px 50px rgba(212, 20, 90, 0.5)',
            }}
            whileTap={{ scale: 0.97 }}
            onClick={onComplete}
            className="relative px-16 py-7 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white text-3xl md:text-4xl font-bold rounded-full shadow-2xl transition-all border-2 border-white/30"
            style={{
              boxShadow: '0 15px 40px rgba(212, 20, 90, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
            }}
          >
            <motion.span
              animate={{
                textShadow: [
                  '0 0 10px rgba(255, 255, 255, 0.5)',
                  '0 0 20px rgba(255, 255, 255, 0.7)',
                  '0 0 10px rgba(255, 255, 255, 0.5)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {MESSAGES.CELEBRATION.BUTTON}
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
