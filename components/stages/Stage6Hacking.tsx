'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { StageProps } from '@/types/game.types';
import { MESSAGES } from '@/lib/constants';

type HackingPhase = 'glitch' | 'warning' | 'matrix' | 'errors' | 'blackout' | 'complete';

// Matrix column component
interface MatrixColumn {
  chars: string[];
  speed: number;
  delay: number;
}

export default function Stage6Hacking({ onComplete }: StageProps) {
  const [phase, setPhase] = useState<HackingPhase>('glitch');
  const [matrixColumns, setMatrixColumns] = useState<MatrixColumn[]>([]);
  const [errorCodes, setErrorCodes] = useState<string[]>([]);

  useEffect(() => {
    const sequence = async () => {
      // Phase 1: Glitch (0.8s)
      setPhase('glitch');
      await wait(800);

      // Phase 2: Warning (1.2s)
      setPhase('warning');
      await wait(1200);

      // Phase 3: Matrix Rain (2.5s) - LONGER AND DENSER
      setPhase('matrix');
      // Generate dense matrix columns (50 columns)
      const columns: MatrixColumn[] = Array.from({ length: 50 }, () => ({
        chars: Array.from({ length: 30 }, () =>
          Math.random() > 0.5
            ? String.fromCharCode(0x30a0 + Math.random() * 96) // Japanese chars
            : String.fromCharCode(0x0021 + Math.random() * 94)  // ASCII chars
        ),
        speed: 0.8 + Math.random() * 1.2, // Random speed
        delay: Math.random() * 1.5, // Random delay
      }));
      setMatrixColumns(columns);
      await wait(2500);

      // Phase 4: Error Codes (1.0s)
      setPhase('errors');
      const errors = [
        '0x404',
        '0xDEADBEEF',
        '0x8BADF00D',
        '0xCAFEBABE',
        '0xFEEDFACE',
      ];
      setErrorCodes(errors);
      await wait(1000);

      // Phase 5: Blackout (0.5s)
      setPhase('blackout');
      await wait(500);

      // Complete - trigger next stage
      setPhase('complete');
      await wait(500);
      onComplete();
    };

    sequence();
  }, [onComplete]);

  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  return (
    <div className="min-h-screen overflow-hidden relative bg-black">
      <AnimatePresence mode="wait">
        {/* Phase 1: Glitch Effect */}
        {phase === 'glitch' && (
          <motion.div
            key="glitch"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              x: [-5, 5, -5, 5, 0],
              y: [5, -5, 5, -5, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              animate={{
                textShadow: [
                  '0 0',
                  '-2px 0 #ff0000, 2px 0 #00ffff',
                  '2px 0 #ff0000, -2px 0 #00ffff',
                  '0 0',
                ],
              }}
              transition={{ duration: 0.5, times: [0, 0.33, 0.66, 1] }}
              className="text-6xl font-bold text-white font-mono"
            >
              SYSTEM ERROR
            </motion.div>
          </motion.div>
        )}

        {/* Phase 2: Warning Messages */}
        {phase === 'warning' && (
          <motion.div
            key="warning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black flex flex-col items-center justify-center text-red-500 font-mono"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-4xl font-bold mb-8"
            >
              ⚠️ {MESSAGES.HACKING.COMPROMISED} ⚠️
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl"
            >
              {MESSAGES.HACKING.UNAUTHORIZED}
            </motion.div>
          </motion.div>
        )}

        {/* Phase 3: Matrix Rain - DENSE AND COOL */}
        {phase === 'matrix' && (
          <motion.div
            key="matrix"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black overflow-hidden"
          >
            {/* Glow overlay for atmosphere */}
            <div className="absolute inset-0 bg-gradient-radial from-green-900/20 via-transparent to-transparent" />

            {/* Matrix columns */}
            <div className="flex w-full h-full">
              {matrixColumns.map((column, colIndex) => (
                <div
                  key={colIndex}
                  className="flex-1 relative overflow-hidden"
                  style={{
                    minWidth: '20px',
                    filter: colIndex % 3 === 0 ? 'blur(0.5px)' : 'none' // Random blur for depth
                  }}
                >
                  {column.chars.map((char, charIndex) => (
                    <motion.div
                      key={`${colIndex}-${charIndex}`}
                      initial={{ y: -100, opacity: 0 }}
                      animate={{
                        y: window.innerHeight + 100,
                        opacity: [0, 1, 0.8, 0]
                      }}
                      transition={{
                        duration: column.speed,
                        delay: column.delay + charIndex * 0.05,
                        times: [0, 0.1, 0.8, 1],
                        ease: 'linear',
                      }}
                      className="absolute font-mono text-center w-full"
                      style={{
                        fontSize: `${12 + Math.random() * 8}px`,
                        color: charIndex === 0
                          ? '#ffffff' // First char is white (brightest)
                          : charIndex < 3
                          ? '#00ff00' // Next few are bright green
                          : '#00aa00', // Rest are darker green
                        textShadow: charIndex < 3
                          ? `0 0 ${8 + Math.random() * 4}px #00ff00, 0 0 ${12 + Math.random() * 6}px #00ff00`
                          : 'none',
                        top: `${charIndex * 20}px`,
                      }}
                    >
                      {char}
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>

            {/* Additional glow effects */}
            <motion.div
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-transparent pointer-events-none"
            />
          </motion.div>
        )}

        {/* Phase 4: Error Codes - Less flashy with glow */}
        {phase === 'errors' && (
          <motion.div
            key="errors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black flex flex-col items-center justify-center font-mono"
          >
            {/* Subtle red glow background */}
            <div className="absolute inset-0 bg-gradient-radial from-red-950/30 via-transparent to-transparent" />

            {errorCodes.map((code, index) => (
              <motion.div
                key={code}
                initial={{ opacity: 0, x: -50, filter: 'blur(4px)' }}
                animate={{
                  opacity: [0, 1, 0.9],
                  x: 0,
                  filter: 'blur(0px)'
                }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.4,
                }}
                className="text-red-400 text-3xl mb-4 relative"
                style={{
                  textShadow: '0 0 10px rgba(239, 68, 68, 0.5), 0 0 20px rgba(239, 68, 68, 0.3)',
                }}
              >
                <span className="relative z-10">
                  {MESSAGES.HACKING.ERROR_PREFIX}{code.slice(2)}
                </span>
                {/* Glow effect */}
                <span
                  className="absolute inset-0 text-red-500 opacity-50 blur-sm"
                  style={{ filter: 'blur(8px)' }}
                >
                  {MESSAGES.HACKING.ERROR_PREFIX}{code.slice(2)}
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Phase 5: Blackout */}
        {phase === 'blackout' && (
          <motion.div
            key="blackout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-black"
          />
        )}

        {/* Phase 6: Soft White Flash before complete */}
        {phase === 'complete' && (
          <motion.div
            key="complete"
            initial={{ opacity: 0, backgroundColor: '#000000' }}
            animate={{ opacity: 1, backgroundColor: '#ffffff' }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute inset-0"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
