'use client';

import { motion } from 'framer-motion';

interface GlitchTransitionProps {
  onComplete: () => void;
}

export default function GlitchTransition({ onComplete }: GlitchTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0, 1, 0],
        x: [-10, 10, -10, 10, 0],
        y: [10, -10, 10, -10, 0],
      }}
      transition={{
        duration: 0.5,
        times: [0, 0.5, 1],
      }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
    >
      <motion.div
        animate={{
          textShadow: [
            '0 0',
            '-3px 0 #ff0000, 3px 0 #00ffff',
            '3px 0 #ff0000, -3px 0 #00ffff',
            '0 0',
          ],
        }}
        transition={{ duration: 0.5, times: [0, 0.33, 0.66, 1] }}
        className="text-4xl font-mono text-white"
      >
        LOADING...
      </motion.div>
    </motion.div>
  );
}
