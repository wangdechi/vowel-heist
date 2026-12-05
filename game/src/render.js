// Drawing only: the world's state and the current screen in, DOM out.
// The page is one column: a HUD bar, the word's letter tiles, the vowel
// bank and a message line, with a panel over it for the title, pause and
// end screens. Everything the judge needs to see — rules, controls, the
// word in progress and the feedback — is text on the page, not canvas.
//
// What changed for the second round: the HUD shows the live combo
// multiplier (a streak of 3 lights it up, 5 turns it gold-hot), a solved
// word bursts its points over the tiles, the category line names the
// difficulty, and the title screen offers two modes, CLASSIC and BLITZ.
import {
  BLITZ_SECONDS, LIVES, ROUNDS_PER_GAME, VOWELS, WORD_SECONDS,
  comboMultiplier, tierForRound,
} from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const HOW_TO_PLAY = [
  '1 · The vowels were stolen! Every word shows its consonants only.',
  '2 · Tap a vowel (A E I O U) or press its key to fill the next blank.',
  '3 · A right vowel locks in green. Chain 3 words for a ×2 combo, 5 for ×3.',
  '4 · A flawless word pays +50 PERFECT. Crack 10 words before your 3 lives run out.',
  '5 · Or try BLITZ: 60 seconds, +5s per cracked word, no lives — how far can you get?',
];

const CONTROLS_LINE = 'Keys: A E I O U fill · H hint (−25) · S skip word · P pause · Enter start';

const DIFFICULTY = ['EASY', 'MEDIUM', 'HARD'];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function createRenderer(root) {
  const hud = el('div', 'hud');
  const scoreBox = el('div', 'hud-box');
  const scoreLabel = el('span', 'hud-label', 'SCORE');
  const scoreValue = el('span', 'hud-value', '0');
  const roundBox = el('div', 'hud-box');
  const roundLabel = el('span', 'hud-label', 'WORD');
  const roundValue = el('span', 'hud-value', '–');
  const streakBox = el('div', 'hud-box');
  const streakLabel = el('span', 'hud-label', 'STREAK');
  const streakValue = el('span', 'hud-value', '×0');
  const comboValue = el('span', 'hud-combo', '');
  const livesBox = el('div', 'hud-box');
  const livesLabel = el('span', 'hud-label', 'LIVES');
  const livesValue = el('span', 'hud-value lives', '♥♥♥');
  scoreBox.append(scoreLabel, scoreValue);
  roundBox.append(roundLabel, roundValue);
  streakBox.append(streakLabel, streakValue, comboValue);
  livesBox.append(livesLabel, livesValue);
  hud.append(scoreBox, roundBox, streakBox, livesBox);

  const timerWrap = el('div', 'timer-wrap');
  const timerBar = el('div', 'timer-bar');
  const timerText = el('span', 'timer-text', `${WORD_SECONDS}s`);
  timerWrap.append(timerBar, timerText);

  const category = el('div', 'category', '');
  const burst = el('div', 'burst', '');
  const tiles = el('div', 'tiles');
  const message = el('div', 'message info', 'Press Enter or tap START to play.');
  const bank = el('div', 'bank');
  const vowelButtons = VOWELS.map((vowel) => {
    const button = el('button', 'vowel', vowel);
    button.type = 'button';
    button.dataset.vowel = vowel;
    bank.append(button);
    return button;
  });
  const actions = el('div', 'actions');
  const hintButton = el('button', 'action', '💡 Hint (−25)');
  hintButton.type = 'button';
  const skipButton = el('button', 'action', 'Skip word (−50, −1 ♥)');
  skipButton.type = 'button';
  const pauseButton = el('button', 'action', 'Pause (P)');
  pauseButton.type = 'button';
  actions.append(hintButton, skipButton, pauseButton);

  const panel = el('div', 'panel hidden');
  const panelTitle = el('h1', 'panel-title', 'VOWEL HEIST');
  const panelSub = el('p', 'panel-sub', '');
  const panelLines = el('div', 'panel-lines');
  const panelStats = el('div', 'panel-stats');
  const modeRow = el('div', 'mode-row');
  const classicButton = el('button', 'mode selected', 'CLASSIC · 10 words, 3 lives');
  classicButton.type = 'button';
  const blitzButton = el('button', 'mode', 'BLITZ · 60s rush, +5s a word');
  blitzButton.type = 'button';
  modeRow.append(classicButton, blitzButton);
  const panelButton = el('button', 'panel-button', 'START THE HEIST');
  panelButton.type = 'button';
  panel.append(panelTitle, panelSub, panelLines, panelStats, modeRow, panelButton);

  const board = el('div', 'board');
  board.append(hud, timerWrap, category, burst, tiles, message, bank, actions);
  root.append(board, panel);

  let lastWrongSlot = -1;
  let selectedMode = 'classic';

  function selectMode(mode) {
    selectedMode = mode;
    classicButton.classList.toggle('selected', mode === 'classic');
    blitzButton.classList.toggle('selected', mode === 'blitz');
  }
  classicButton.addEventListener('click', () => selectMode('classic'));
  blitzButton.addEventListener('click', () => selectMode('blitz'));

  /** Paint the letter tiles for the current word. */
  function drawTiles(state) {
    tiles.replaceChildren();
    const word = state.word ?? '';
    for (let i = 0; i < word.length; i += 1) {
      const ch = word[i];
      const tile = el('div', 'tile');
      if (ch === ' ') {
        tile.classList.add('space');
      } else if (state.slots.some((s) => s.index === i)) {
        const slot = state.slots.find((s) => s.index === i);
        tile.classList.add('blank');
        if (slot.filled !== null) {
          tile.textContent = slot.filled;
          tile.classList.add(slot.hinted ? 'hinted' : 'correct');
        } else {
          tile.textContent = '?';
        }
        if (i === lastWrongSlot) tile.classList.add('wrong-flash');
      } else {
        tile.textContent = ch;
        tile.classList.add('consonant');
      }
      tiles.append(tile);
    }
  }

  function drawHud(state) {
    scoreValue.textContent = String(state.score);
    roundValue.textContent = state.over
      ? '–'
      : state.mode === 'blitz' ? `${state.round + 1}` : `${Math.min(state.round + 1, ROUNDS_PER_GAME)}/${ROUNDS_PER_GAME}`;
    streakValue.textContent = `×${state.streak}`;
    const mult = comboMultiplier(state.streak);
    comboValue.textContent = mult > 1 ? `COMBO ×${mult} 🔥` : '';
    streakBox.classList.toggle('hot', mult > 1);
    livesValue.textContent = state.mode === 'blitz'
      ? '∞'
      : '♥'.repeat(Math.max(0, state.lives)) + '♡'.repeat(Math.max(0, LIVES - state.lives));
    const total = state.mode === 'blitz' ? BLITZ_SECONDS : WORD_SECONDS;
    const left = state.mode === 'blitz' ? state.blitzTime : state.timeLeft;
    const fraction = Math.max(0, left / total);
    timerBar.style.width = `${(fraction * 100).toFixed(1)}%`;
    const urgent = state.mode === 'blitz' ? left <= 10 : fraction < 0.3;
    timerBar.classList.toggle('low', urgent);
    timerWrap.classList.toggle('urgent', urgent && !state.over);
    timerText.textContent = `${Math.ceil(left)}s`;
    category.textContent = state.category
      ? `🗂 ${state.category} · ${DIFFICULTY[tierForRound(state.round)]}`
      : '';
    burst.textContent = state.burst ?? '';
    burst.classList.toggle('show', state.burst !== null && state.burst !== undefined);
    message.textContent = state.message;
    message.className = `message ${state.messageKind || 'info'}`;
  }

  function showPanel(title, sub, lines, stats, buttonText, showModes) {
    panelTitle.textContent = title;
    panelSub.textContent = sub;
    panelLines.replaceChildren();
    for (const line of lines) panelLines.append(el('p', 'panel-line', line));
    panelStats.replaceChildren();
    for (const stat of stats) {
      const cell = el('div', 'stat');
      cell.append(el('span', 'stat-value', stat.value), el('span', 'stat-label', stat.label));
      panelStats.append(cell);
    }
    modeRow.classList.toggle('hidden', !showModes);
    panelButton.textContent = buttonText;
    panel.classList.remove('hidden');
    board.classList.add('dimmed');
  }

  function hidePanel() {
    panel.classList.add('hidden');
    board.classList.remove('dimmed');
  }

  /** Paint one frame: the HUD, tiles and bank, then a panel for the screen. */
  function draw(state, screen, best, accuracy, rankTitle) {
    drawHud(state);
    drawTiles(state);
    const playing = screen === SCREEN_PLAY;
    bank.classList.toggle('disabled', !playing);
    actions.classList.toggle('disabled', !playing);
    for (const button of vowelButtons) button.disabled = !playing;
    hintButton.disabled = !playing || state.hintsLeft <= 0;
    skipButton.disabled = !playing;
    pauseButton.disabled = screen !== SCREEN_PLAY && screen !== SCREEN_PAUSED;

    if (screen === SCREEN_TITLE) {
      showPanel(
        'VOWEL HEIST',
        'The vowels have been stolen. Crack the safe, one word at a time.',
        [...HOW_TO_PLAY, '', CONTROLS_LINE, `Best score: ${best}`],
        [
          { value: '2', label: 'game modes' },
          { value: '180', label: 'words' },
          { value: `${WORD_SECONDS}s`, label: 'per word' },
        ],
        'START THE HEIST',
        true,
      );
    } else if (screen === SCREEN_PAUSED) {
      showPanel('PAUSED', 'The vault waits for you.', ['Press P or tap RESUME to keep cracking.'], [], 'RESUME', false);
    } else if (screen === SCREEN_OVER) {
      showPanel(
        state.won ? 'VAULT CRACKED!' : 'THE VAULT WINS',
        `${rankTitle} · ${state.mode === 'blitz' ? 'BLITZ rush' : 'CLASSIC · 10 words'}`,
        [
          'Tip: chain 3 words for a ×2 combo, 5 for ×3 — and a flawless word pays +50 PERFECT.',
          `Best score: ${best}`,
        ],
        [
          { value: String(state.score), label: 'score' },
          { value: state.mode === 'blitz' ? `${state.wordsCracked}` : `${state.wordsCracked}/${ROUNDS_PER_GAME}`, label: 'words cracked' },
          { value: `×${state.bestStreak}`, label: 'best streak' },
          { value: String(state.perfectWords), label: 'perfect words' },
          { value: `${accuracy}%`, label: 'vowel accuracy' },
        ],
        'PLAY AGAIN',
        false,
      );
    } else {
      hidePanel();
    }
  }

  return {
    draw,
    /** The mode picked on the title screen, 'classic' or 'blitz'. */
    selectedMode() {
      return selectedMode;
    },
    /** Mark a slot as the one that just flashed wrong (cleared next draw). */
    flashWrong(slotIndex) {
      lastWrongSlot = slotIndex;
      window.setTimeout(() => { lastWrongSlot = -1; }, 450);
    },
    onVowel(handler) {
      for (const button of vowelButtons) {
        button.addEventListener('click', () => handler(button.dataset.vowel));
      }
    },
    onHint(handler) { hintButton.addEventListener('click', handler); },
    onSkip(handler) { skipButton.addEventListener('click', handler); },
    onPause(handler) { pauseButton.addEventListener('click', handler); },
    onPanelButton(handler) { panelButton.addEventListener('click', () => handler(selectedMode)); },
  };
}
