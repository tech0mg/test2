'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/lib/store';
import { GameStage } from '@/types/game.types';

// Stage components
import Stage1Terminal from '@/components/stages/Stage1Terminal';
import Stage6Hacking from '@/components/stages/Stage6Hacking';
import Stage7Celebration from '@/components/stages/Stage7Celebration';
import Stage8GiftSelection from '@/components/stages/Stage8GiftSelection';

// Transition components
import GlitchTransition from '@/components/transitions/GlitchTransition';

export default function Home() {
  const { currentStage, completeStage, nextStage, setTransitioning, isTransitioning } = useGameStore();
  const [showTransition, setShowTransition] = useState(false);

  const handleStageComplete = () => {
    completeStage(currentStage);

    // Show transition before moving to next stage (except for Terminal -> Hacking)
    if (currentStage === GameStage.Terminal) {
      // Go directly to Hacking stage without transition
      nextStage();
    } else {
      setTransitioning(true);
      setShowTransition(true);
    }
  };

  const handleTransitionComplete = () => {
    setShowTransition(false);
    setTransitioning(false);
    nextStage();
  };

  return (
    <main className="relative">
      <AnimatePresence mode="wait">
        {showTransition ? (
          <GlitchTransition key="transition" onComplete={handleTransitionComplete} />
        ) : (
          <>
            {currentStage === GameStage.Terminal && (
              <Stage1Terminal key="terminal" onComplete={handleStageComplete} />
            )}

            {currentStage === GameStage.Hacking && (
              <Stage6Hacking key="hacking" onComplete={handleStageComplete} />
            )}

            {currentStage === GameStage.Celebration && (
              <Stage7Celebration key="celebration" onComplete={handleStageComplete} />
            )}

            {currentStage === GameStage.GiftSelection && (
              <Stage8GiftSelection key="gift" />
            )}
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
