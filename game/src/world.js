// The game's rules and state, with no drawing and no browser in it: the
// word deck, the stolen vowels, scoring, streaks, lives and the per-word
// timer. Every move returns what happened as bit flags, so the renderer can
// react without the world knowing about screens or sounds.
import { LIVES, MAX_HINTS_PER_WORD, ROUNDS_PER_GAME, SCORE, VOWELS, WORD_SECONDS, tierForRound } from './config.js';
import { TIERS, isVowel, skeletonOf } from './words.js';
import { shuffled } from './random.js';

export const EVENT_WRONG = 1;
export const EVENT_SOLVED = 2;
export const EVENT_FAILED = 4;
export const EVENT_OVER = 8;
export const EVENT_HINT = 16;

/** A blank slot in the current word: its true vowel and what is in it now. */
function makeSlots(word) {
  const slots = [];
  for (let i = 0; i < word.length; i += 1) {
    if (isVowel(word[i])) slots.push({ index: i, answer: word[i], filled: null, hinted: false });
  }
  return slots;
}

export function createWorld(random) {
  const state = {
    screen: 'title',
    round: 0,
    score: 0,
    lives: LIVES,
    streak: 0,
    bestStreak: 0,
    wordsCracked: 0,
    correctPlacements: 0,
    totalPlacements: 0,
    hintsUsed: 0,
    word: null,
    category: '',
    skeleton: '',
    slots: [],
    timeLeft: WORD_SECONDS,
    hintsLeft: MAX_HINTS_PER_WORD,
    message: '',
    messageKind: '',
    lastGain: 0,
    over: false,
    won: false,
    deck: [],
  };

  /** Draw the next word of the round: a fresh word of the round's tier. */
  function dealWord() {
    const tier = TIERS[tierForRound(state.round)];
    let pool = shuffled(tier, random);
    let pick = pool.find((entry) => !state.deck.includes(entry.w));
    if (!pick) pick = pool[0];
    state.deck.push(pick.w);
    state.word = pick.w;
    state.category = pick.c;
    state.skeleton = skeletonOf(pick.w);
    state.slots = makeSlots(pick.w);
    state.timeLeft = WORD_SECONDS;
    state.hintsLeft = MAX_HINTS_PER_WORD;
    state.message = `Round ${state.round + 1} of ${ROUNDS_PER_GAME} — ${pick.c}`;
    state.messageKind = 'info';
    state.lastGain = 0;
  }

  function reset() {
    state.round = 0;
    state.score = 0;
    state.lives = LIVES;
    state.streak = 0;
    state.bestStreak = 0;
    state.wordsCracked = 0;
    state.correctPlacements = 0;
    state.totalPlacements = 0;
    state.hintsUsed = 0;
    state.over = false;
    state.won = false;
    state.deck = [];
    state.screen = 'play';
    dealWord();
  }

  function endGame(won) {
    state.over = true;
    state.won = won;
    state.screen = 'over';
    state.message = won ? 'Vault cracked!' : 'The vault wins this time.';
    state.messageKind = won ? 'good' : 'bad';
  }

  /** Move on after a word ends: next round, or the end of the game. */
  function advance() {
    state.round += 1;
    if (state.round >= ROUNDS_PER_GAME) {
      endGame(true);
      return EVENT_OVER;
    }
    dealWord();
    return 0;
  }

  function failWord(reason) {
    state.streak = 0;
    state.lives -= 1;
    state.message = reason === 'time'
      ? `Time up! The word was ${state.word}.`
      : `Skipped! The word was ${state.word}.`;
    state.messageKind = 'bad';
    // A failed word costs one life and 50 points, whatever failed it.
    state.score = Math.max(0, state.score - SCORE.skipCost);
    let events = EVENT_FAILED;
    if (state.lives <= 0) {
      endGame(false);
      events |= EVENT_OVER;
    } else {
      events |= advance();
    }
    return events;
  }

  /** The next empty slot, or null when the word is fully filled. */
  function nextEmptySlot() {
    for (const slot of state.slots) if (slot.filled === null) return slot;
    return null;
  }

  /**
   * Place `letter` in the next empty blank. A right vowel locks in green
   * at once; a wrong one flashes red, costs points and leaves the blank
   * empty, so every move gets immediate, readable feedback.
   */
  function placeVowel(letter) {
    if (state.over || state.screen !== 'play') return 0;
    const slot = nextEmptySlot();
    if (slot === null) return 0;
    state.totalPlacements += 1;
    if (letter === slot.answer) {
      slot.filled = letter;
      state.correctPlacements += 1;
      state.score = Math.max(0, state.score + 20);
      state.lastGain = 20;
      state.message = 'Right vowel! +20';
      state.messageKind = 'good';
      if (nextEmptySlot() === null) return solveWord();
      return 0;
    }
    state.score = Math.max(0, state.score + SCORE.wrongVowel);
    state.lastGain = SCORE.wrongVowel;
    state.message = `${letter} does not belong there — try another vowel.`;
    state.messageKind = 'bad';
    return EVENT_WRONG;
  }

  /** The word is fully filled: bank the round's points and move on. */
  function solveWord() {
    const timeBonus = Math.round(state.timeLeft) * SCORE.timeBonusPerSecond;
    const streakBonus = state.streak * SCORE.streakBonusPerStreak;
    const gain = SCORE.wordBase + timeBonus + streakBonus;
    state.score += gain;
    state.lastGain = gain;
    state.wordsCracked += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.message = `CRACKED! ${state.word} — +${gain} (${SCORE.wordBase} + ${timeBonus} fast + ${streakBonus} streak)`;
    state.messageKind = 'good';
    let events = EVENT_SOLVED;
    events |= advance();
    return events;
  }

  /** Reveal the next blank's vowel for points. */
  function useHint() {
    if (state.over || state.screen !== 'play') return 0;
    const slot = nextEmptySlot();
    if (slot === null || state.hintsLeft <= 0) return 0;
    slot.filled = slot.answer;
    slot.hinted = true;
    state.hintsLeft -= 1;
    state.hintsUsed += 1;
    state.totalPlacements += 1;
    state.correctPlacements += 1;
    state.score = Math.max(0, state.score + SCORE.hintCost * -1);
    state.lastGain = SCORE.hintCost * -1;
    state.message = `Hint: that blank is ${slot.answer} (−${SCORE.hintCost})`;
    state.messageKind = 'info';
    if (nextEmptySlot() === null) return solveWord() | EVENT_HINT;
    return EVENT_HINT;
  }

  /** Give up on this word: lose a life and see the answer. */
  function skipWord() {
    if (state.over || state.screen !== 'play') return 0;
    return failWord('skip');
  }

  /** One tick of the clock: the word timer runs only while playing. */
  function tick(dt) {
    if (state.over || state.screen !== 'play') return 0;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      return failWord('time');
    }
    return 0;
  }

  /** Accuracy of vowel placements so far, 0-100. */
  function accuracy() {
    if (state.totalPlacements === 0) return 100;
    return Math.round((state.correctPlacements / state.totalPlacements) * 100);
  }

  /** The rank title for the end screen, from the final score. */
  function rankTitle() {
    if (state.score >= 1400) return 'Legend of the Vowel Vault';
    if (state.score >= 1000) return 'Master Safecracker';
    if (state.score >= 650) return 'Vault Cracker';
    if (state.score >= 350) return 'Apprentice Pickpocket';
    return 'Rookie Lockpick';
  }

  return {
    state, reset, dealWord, placeVowel, useHint, skipWord, tick, advance,
    accuracy, rankTitle, nextEmptySlot,
  };
}
