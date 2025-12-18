/**
 * Zustand Store for Game State Management
 */

import { create } from 'zustand';
import { GameStage, type GameStageType, type GameState } from '@/types/game.types';

interface GameStore extends GameState {
  // Actions
  completeStage: (stage: GameStageType) => void;
  nextStage: () => void;
  selectGift: (gift: 'coffee' | 'pen') => void;
  setTransitioning: (transitioning: boolean) => void;
  reset: () => void;
}

const initialState: GameState = {
  currentStage: GameStage.Terminal,
  progress: {
    stage1Complete: false,
    stage2Complete: false,
    stage3Complete: false,
    stage4Complete: false,
    stage5Complete: false,
  },
  giftSelection: {
    coffeeSelected: false,
    penSelected: false,
  },
  isTransitioning: false,
};

export const useGameStore = create<GameStore>((set) => ({
  ...initialState,

  completeStage: (stage) =>
    set((state) => {
      const newProgress = { ...state.progress };

      // Update progress based on completed stage
      switch (stage) {
        case GameStage.Terminal:
          newProgress.stage1Complete = true;
          break;
        // Add other stages as needed
      }

      return { progress: newProgress };
    }),

  nextStage: () =>
    set((state) => {
      let nextStage: GameStageType = state.currentStage;

      switch (state.currentStage) {
        case GameStage.Terminal:
          nextStage = GameStage.Hacking;
          break;
        case GameStage.Hacking:
          nextStage = GameStage.Celebration;
          break;
        case GameStage.Celebration:
          nextStage = GameStage.GiftSelection;
          break;
        case GameStage.GiftSelection:
          // Final stage
          nextStage = GameStage.GiftSelection;
          break;
      }

      return { currentStage: nextStage };
    }),

  selectGift: (gift) =>
    set((state) => ({
      giftSelection: {
        ...state.giftSelection,
        coffeeSelected: gift === 'coffee' ? true : state.giftSelection.coffeeSelected,
        penSelected: gift === 'pen' ? true : state.giftSelection.penSelected,
      },
    })),

  setTransitioning: (transitioning) =>
    set({ isTransitioning: transitioning }),

  reset: () => set(initialState),
}));
