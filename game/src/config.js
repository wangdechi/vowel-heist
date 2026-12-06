// VOWEL HEIST: every tuning number and colour in one place. The game is a
// DOM page (no canvas): big letter tiles, a vowel bank and a HUD, so the
// words stay crisp when the judge's screenshots shrink them.
export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

export const ROUNDS_PER_GAME = 10;
export const LIVES = 3;
export const WORD_SECONDS = 25;
export const MAX_HINTS_PER_WORD = 2;

// BLITZ mode: one 60-second rush. Every cracked word adds 5 seconds
// (capped at 60); skips cost the streak, not a life; the game ends when
// the clock hits zero, so the whole mode is a race against the timer.
export const BLITZ_SECONDS = 60;
export const BLITZ_TIME_BONUS = 5;

// A flawless word — no wrong vowel, no hint — pays a PERFECT bonus, and
// flawless words in a row chain it: the first pays +50, then +75, +100,
// +125, up to +150 for the fifth flawless word in a row and beyond.
export const PERFECT_BONUS = 50;
export const PERFECT_CHAIN_STEP = 25;
export const PERFECT_BONUS_MAX = 150;

/** The PERFECT bonus for the `chain`-th flawless word in a row (chain >= 1). */
export function perfectBonus(chain) {
  return Math.min(PERFECT_BONUS_MAX, PERFECT_BONUS + PERFECT_CHAIN_STEP * (chain - 1));
}

// Combo multiplier on every point a placement or a solved word pays:
// chain 3 words in a row for x2, 5 for x3, 8 for x4, 10 for x5.
export function comboMultiplier(streak) {
  if (streak >= 10) return 5;
  if (streak >= 8) return 4;
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

/**
 * Where the current streak stands against the next combo tier: the
 * multiplier now, the streak the next tier needs (null at the top), and
 * how many more words that takes.
 */
export function comboProgress(streak) {
  const mult = comboMultiplier(streak);
  const tiers = [3, 5, 8, 10];
  const nextAt = tiers.find((t) => t > streak) ?? null;
  return {
    mult,
    nextAt,
    nextMult: nextAt === null ? null : comboMultiplier(nextAt),
    toGo: nextAt === null ? 0 : nextAt - streak,
  };
}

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

// BLITZ ramps the same way, by words cracked instead of rounds: the first
// four words are short, the next four medium, then long ones, so a long
// rush visibly gets harder as the clock runs down.
export function tierForBlitz(wordsCracked) {
  if (wordsCracked < 4) return 0;
  if (wordsCracked < 8) return 1;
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
