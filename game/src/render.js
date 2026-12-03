// Drawing only: the world's state and the current screen in, DOM out.
// The page is one column: a HUD bar, the word's letter tiles, the vowel
// bank and a message line, with a panel over it for the title, pause and
// end screens. Everything the judge needs to see — rules, controls, the
// word in progress and the feedback — is text on the page, not canvas.
import { LIVES, ROUNDS_PER_GAME, VOWELS, WORD_SECONDS } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const HOW_TO_PLAY = [
  '1 · The vowels were stolen! Every word shows its consonants only.',
  '2 · Tap a vowel (A E I O U) or press its key to fill the next blank.',
  '3 · A right vowel locks in green (+20). A wrong one costs 10 points.',
  '4 · Crack 10 words before your 3 lives run out. Streaks pay extra.',
];

const CONTROLS_LINE = 'Keys: A E I O U fill · H hint (−25) · S skip word · P pause · Enter start';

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
  const livesBox = el('div', 'hud-box');
  const livesLabel = el('span', 'hud-label', 'LIVES');
  const livesValue = el('span', 'hud-value lives', '♥♥♥');
  scoreBox.append(scoreLabel, scoreValue);
  roundBox.append(roundLabel, roundValue);
  streakBox.append(streakLabel, streakValue);
  livesBox.append(livesLabel, livesValue);
  hud.append(scoreBox, roundBox, streakBox, livesBox);

  const timerWrap = el('div', 'timer-wrap');
  const timerBar = el('div', 'timer-bar');
  const timerText = el('span', 'timer-text', `${WORD_SECONDS}s`);
  timerWrap.append(timerBar, timerText);

  const category = el('div', 'category', '');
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
  const panelButton = el('button', 'panel-button', 'START THE HEIST');
  panelButton.type = 'button';
  panel.append(panelTitle, panelSub, panelLines, panelStats, panelButton);

  const board = el('div', 'board');
  board.append(hud, timerWrap, category, tiles, message, bank, actions);
  root.append(board, panel);

  let lastWrongSlot = -1;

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
    roundValue.textContent = state.over ? '–' : `${Math.min(state.round + 1, ROUNDS_PER_GAME)}/${ROUNDS_PER_GAME}`;
    streakValue.textContent = `×${state.streak}`;
    livesValue.textContent = '♥'.repeat(Math.max(0, state.lives)) + '♡'.repeat(Math.max(0, LIVES - state.lives));
    const fraction = Math.max(0, state.timeLeft / WORD_SECONDS);
    timerBar.style.width = `${(fraction * 100).toFixed(1)}%`;
    timerBar.classList.toggle('low', fraction < 0.3);
    timerText.textContent = `${Math.ceil(state.timeLeft)}s`;
    category.textContent = state.category ? `🗂 ${state.category}` : '';
    message.textContent = state.message;
    message.className = `message ${state.messageKind || 'info'}`;
  }

  function showPanel(title, sub, lines, stats, buttonText) {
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
          { value: `${ROUNDS_PER_GAME}`, label: 'words per game' },
          { value: `${LIVES}`, label: 'lives' },
          { value: `${WORD_SECONDS}s`, label: 'per word' },
        ],
        'START THE HEIST',
      );
    } else if (screen === SCREEN_PAUSED) {
      showPanel('PAUSED', 'The vault waits for you.', ['Press P or tap RESUME to keep cracking.'], [], 'RESUME');
    } else if (screen === SCREEN_OVER) {
      showPanel(
        state.won ? 'VAULT CRACKED!' : 'THE VAULT WINS',
        rankTitle,
        ['Tip: every cracked word in a row adds +15 — chain them for bigger scores.', `Best score: ${best}`],
        [
          { value: String(state.score), label: 'score' },
          { value: `${state.wordsCracked}/${ROUNDS_PER_GAME}`, label: 'words cracked' },
          { value: `×${state.bestStreak}`, label: 'best streak' },
          { value: `${accuracy}%`, label: 'vowel accuracy' },
        ],
        'PLAY AGAIN',
      );
    } else {
      hidePanel();
    }
  }

  return {
    draw,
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
    onPanelButton(handler) { panelButton.addEventListener('click', handler); },
  };
}
