/**
 * Game Type Definitions for Wedding Gift App
 */

// Game stages
export const GameStage = {
  Terminal: 'terminal',
  CodeBlocks: 'code-blocks',
  Decoder: 'decoder',
  LogicGates: 'logic-gates',
  BugHunt: 'bug-hunt',
  Hacking: 'hacking', // ★ New stage for hacking effect
  Celebration: 'celebration',
  GiftSelection: 'gift-selection',
} as const;

export type GameStageType = (typeof GameStage)[keyof typeof GameStage];

// Transition types
export const TransitionType = {
  Glitch: 'glitch',
  Fade: 'fade',
  None: 'none',
} as const;

export type TransitionTypeValue = (typeof TransitionType)[keyof typeof TransitionType];

// Game state interface
export interface GameState {
  currentStage: GameStageType;
  progress: {
    stage1Complete: boolean;
    stage2Complete: boolean;
    stage3Complete: boolean;
    stage4Complete: boolean;
    stage5Complete: boolean;
  };
  giftSelection: {
    coffeeSelected: boolean;
    penSelected: boolean;
  };
  isTransitioning: boolean;
}

// Stage component props
export interface StageProps {
  onComplete: () => void;
}

// Stage 2: Code blocks
export interface CodeBlock {
  id: number;
  value: string;
  isCorrect: boolean;
}

export interface CodeSlot {
  id: number;
  selectedValue: string | null;
}

// Stage 3: Decoder types
export const DecoderType = {
  CaesarShiftMinus1: 'caesar-shift-minus-1',
  ReverseString: 'reverse-string',
  Base64: 'base64',
  XOR: 'xor',
} as const;

export type DecoderTypeValue = (typeof DecoderType)[keyof typeof DecoderType];

// Stage 4: Logic gates
export interface LogicState {
  userAuthenticated: boolean;
  systemHealthy: boolean;
  moduleLoaded: boolean | null;
}

// Stage 5: Bug hunt
export interface BugLocation {
  lineNumber: number;
  description: string;
}
