'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { MESSAGES, GIFT_URL } from '@/lib/constants';

export default function Stage8GiftSelection() {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleGiftClick = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      window.location.href = GIFT_URL;
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center px-8 md:px-16 py-12 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      }}
    >
      {/* Transition overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-gradient-to-br from-purple-500/90 via-pink-500/90 to-purple-600/90 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="text-center"
            >
              <div className="text-6xl md:text-8xl mb-8">🎁</div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                素敵な選択ですね！
              </h2>
              <p className="text-2xl text-white/90">
                ギフトページへ移動します...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl w-full flex flex-col items-center">
        {/* Title */}
        <motion.h1
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold mb-16 text-center whitespace-nowrap"
          style={{ color: '#d4145a' }}
        >
          {MESSAGES.GIFT.TITLE}
        </motion.h1>

        {/* Instruction */}
        <motion.p
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-700 mb-32 text-center whitespace-nowrap"
        >
          {MESSAGES.GIFT.INSTRUCTION}
        </motion.p>

        {/* Gift Cards */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 my-16 md:my-20 w-full max-w-4xl">
          {/* Coffee Card */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="px-12 md:px-14 py-16 md:py-20 rounded-3xl shadow-xl bg-white"
          >
            <div className="flex justify-center mb-8">
              <Image
                src="/assets/coffee.png"
                alt="Coffee"
                width={280}
                height={280}
                className="w-60 h-60 md:w-64 md:h-64 object-contain drop-shadow-lg"
              />
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 text-center whitespace-nowrap">
              コーヒーで一息
            </h3>
            <p className="text-base md:text-lg text-gray-600 text-center">
              忙しい毎日に、ほっと一息つける時間を
            </p>
          </motion.div>

          {/* Book Card */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.02 }}
            className="px-12 md:px-14 py-16 md:py-20 rounded-3xl shadow-xl bg-white"
          >
            <div className="flex justify-center mb-8">
              <Image
                src="/assets/book.png"
                alt="Book"
                width={280}
                height={280}
                className="w-60 h-60 md:w-64 md:h-64 object-contain drop-shadow-lg"
              />
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 text-center whitespace-nowrap">
              読書で新しい刺激を
            </h3>
            <p className="text-base md:text-lg text-gray-600 text-center">
              知識を広げ、新しい視点を手に入れる
            </p>
          </motion.div>
        </div>

        {/* Gift Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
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
            onClick={handleGiftClick}
            className="relative px-16 py-7 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white text-3xl md:text-4xl font-bold rounded-full shadow-2xl transition-all border-2 border-white/30 whitespace-nowrap"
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
              {MESSAGES.GIFT.DOUBLE_CHANCE}
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
