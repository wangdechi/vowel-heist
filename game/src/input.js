// Keyboard input. Vowel keys place a vowel, H hints, S skips, P pauses,
// Enter confirms (start / play again). One-shot presses are queued as bit
// flags and taken once by the loop, so a press between two frames is never
// lost and never counted twice.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_HINT = 4;
export const ACTION_SKIP = 8;

const VOWEL_KEYS = new Set(['KeyA', 'KeyE', 'KeyI', 'KeyO', 'KeyU']);
const CONFIRM = new Set(['Space', 'Enter']);
const PAUSE = new Set(['KeyP', 'Escape']);

export function createInput() {
  let actions = 0;
  let vowel = null;

  window.addEventListener('keydown', (event) => {
    if (VOWEL_KEYS.has(event.code)) {
      if (!event.repeat) vowel = event.code.slice(3);
    } else if (CONFIRM.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CONFIRM;
    } else if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
    } else if (event.code === 'KeyH') {
      if (!event.repeat) actions |= ACTION_HINT;
    } else if (event.code === 'KeyS') {
      if (!event.repeat) actions |= ACTION_SKIP;
    } else {
      return;
    }
    event.preventDefault();
  });

  return {
    /** The vowel key pressed since the last call, or null. */
    takeVowel() {
      const taken = vowel;
      vowel = null;
      return taken;
    },
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
  };
}
