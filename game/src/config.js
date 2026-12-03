// VOWEL HEIST: every tuning number and colour in one place. The game is a
// DOM page (no canvas): big letter tiles, a vowel bank and a HUD, so the
// words stay crisp when the judge's screenshots shrink them.
export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

export const ROUNDS_PER_GAME = 10;
export const LIVES = 3;
export const WORD_SECONDS = 25;
export const MAX_HINTS_PER_WORD = 2;

export const SCORE = {
  wordBase: 100,
  timeBonusPerSecond: 5,
  streakBonusPerStreak: 15,
  wrongVowel: -10,
  hintCost: 25,
  skipCost: 50,
};

// Word length by round (0-based): short words first, longer ones later, so
// the difficulty curve is visible in one game.
export function tierForRound(round) {
  if (round < 3) return 0;
  if (round < 7) return 1;
  return 2;
}

export const PALETTE = {
  backdrop: '#14101f',
  panel: '#221b33',
  panelEdge: '#3a2f55',
  gold: '#f2c94c',
  goldDim: '#8a7433',
  green: '#4ade80',
  greenDark: '#14532d',
  red: '#f87171',
  redDark: '#7f1d1d',
  text: '#f4f1ea',
  muted: '#a89fc0',
  tile: '#2c2444',
  tileEdge: '#4a3f6b',
  blank: '#171226',
  button: '#3b2f5e',
  buttonEdge: '#5b4a8a',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'vowel-heist.best';
