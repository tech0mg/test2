/**
 * Application Constants
 */

// Environment variables
export const GIFT_URL = process.env.NEXT_PUBLIC_GIFT_URL || 'https://example.com/gift';

// Stage 1: Terminal commands
export const TERMINAL_COMMANDS = {
  VALID: ['DEBUG', 'ANALYZE', 'FIX', 'DIAGNOSTIC'],
  SUCCESS_COMMAND: 'FIX',
};

// Stage colors
export const COLORS = {
  TERMINAL: {
    bg: '#0a0e27',
    text: '#00ff41',
    prompt: '#00cc33',
    error: '#ff3366',
  },
  CELEBRATION: {
    bg: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    title: '#d4145a',
    text: '#333333',
  },
  HACKING: {
    warning: '#ff0000',
    matrix: '#00ff00',
    error: '#ff3366',
  },
};

// Stage messages
export const MESSAGES = {
  TERMINAL: {
    WELCOME: 'SYSTEM DIAGNOSTIC TERMINAL',
    PROMPT: '> ',
    INVALID: 'Invalid command. Try: DEBUG, ANALYZE, FIX, DIAGNOSTIC',
    SUCCESS: 'System repair initiated...',
  },
  HACKING: {
    COMPROMISED: 'SYSTEM COMPROMISED',
    UNAUTHORIZED: 'UNAUTHORIZED ACCESS DETECTED',
    ERROR_PREFIX: 'ERROR 0x',
  },
  CELEBRATION: {
    TITLE: 'Congratulations',
    SUBTITLE: '新しい人生の始まりを心から祝福します',
    BUTTON: 'NEXT',
  },
  GIFT: {
    TITLE: 'Acht-Labから ささやかな贈り物です！',
    INSTRUCTION: 'リラックスと仕事、どちらも大切に！',
    COFFEE_SELECTED: '☕ コーヒーで一息つきましょう！',
    PEN_SELECTED: '📝 仕事に集中する時間ですね！',
    BOTH_SELECTED: '仕事も家庭も、ますます充実した毎日になりますように!',
    DOUBLE_CHANCE: 'ギフトを受け取る',
  },
};
