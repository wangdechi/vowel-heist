// The screenshot scenes behind ?shot=start|play|end. Each one plays the
// real rules forward from a fresh game with a fixed seed, steered by a
// simple autopilot that always places the right vowel (it reads the word
// from the world, the way a perfect player would), so the frame is what a
// short game really looks like and the same seed always gives the same
// frame. The play scene stops mid-word with tiles filled; the end scene
// plays to the end of the game, skipping the last two words on the way so
// its stats show a real mix of cracked and missed words.
import { WORD_SECONDS } from './config.js';

/** Crack the whole of the current round's word, and nothing of the next. */
function solveCurrentWord(world) {
  const round = world.state.round;
  let guard = 0;
  while (world.state.round === round && world.nextEmptySlot() !== null && guard < 12) {
    const slot = world.nextEmptySlot();
    world.placeVowel(slot.answer);
    guard += 1;
  }
}

/**
 * Set `world` to the named scene (start, play or end; any other name is
 * start) and return the screen to draw over it.
 */
export function stageShot(name, world) {
  const state = world.state;
  if (name !== 'play' && name !== 'end') {
    state.screen = 'title';
    state.message = 'Press Enter or tap START to play.';
    state.messageKind = 'info';
    return { screen: 'title' };
  }

  world.reset();
  if (name === 'play') {
    // Crack five whole words flawlessly, so the shot is a round in
    // progress with a live x3 combo, a PERFECT chain of five, a points
    // burst still showing, green tiles, a streak and a score already on
    // the board — then fill two vowels of the sixth word, leaving at
    // least one blank.
    solveCurrentWord(world);
    solveCurrentWord(world);
    solveCurrentWord(world);
    solveCurrentWord(world);
    solveCurrentWord(world);
    const round = world.state.round;
    let placed = 0;
    while (placed < 2 && world.state.round === round && world.nextEmptySlot() !== null) {
      const remaining = world.state.slots.filter((s) => s.filled === null).length;
      if (remaining <= 1) break;
      const slot = world.nextEmptySlot();
      world.placeVowel(slot.answer);
      placed += 1;
    }
    state.timeLeft = 17;
    state.message = 'Right vowel! +60 (×3 combo)';
    state.messageKind = 'good';
    return { screen: 'play' };
  }

  // End scene: crack all ten words flawlessly, so the game ends with
  // 10 of 10 cracked, 10 perfect words, a best streak of 10 and a
  // PERFECT chain of 10.
  for (let n = 0; n < 10; n += 1) solveCurrentWord(world);
  state.timeLeft = WORD_SECONDS;
  return { screen: state.over ? 'over' : 'play' };
}
