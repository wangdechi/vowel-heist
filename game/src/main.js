// Boot and the one loop: input is read every frame, the word timer ticks
// in real time, and the renderer paints what is there. The game moves
// between four screens: title, play, paused and game over.
//
// ?seed=N fixes the word order. ?shot=start|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_WRONG } from './world.js';
import { ACTION_CONFIRM, ACTION_HINT, ACTION_PAUSE, ACTION_SKIP, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const root = document.getElementById('app');
const status = document.getElementById('status');
const world = createWorld(createRandom(seed));
const renderer = createRenderer(root);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let best = readBest();
  if (world.state.over && world.state.score > best) best = world.state.score;
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, best, world.accuracy(), world.rankTitle());
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput();
  let screen = SCREEN_TITLE;
  let best = readBest();
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen
  // changes and each cracked word.
  function announce(message) {
    status.textContent = message;
  }

  function startGame(mode = 'classic') {
    world.reset(mode);
    screen = SCREEN_PLAY;
    announce(mode === 'blitz'
      ? 'Blitz! 60 seconds. Crack words to add 5 seconds each.'
      : `Playing. Crack ${world.state.word.length}-letter word 1 of 10.`);
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    announce(`Game over. Score ${world.state.score}. Best ${best}.`);
  }

  function place(letter) {
    if (screen !== SCREEN_PLAY) return;
    const before = world.state.slots.findIndex((s) => s.filled === null);
    const events = world.placeVowel(letter);
    if (events & EVENT_WRONG) {
      const slot = world.state.slots[before];
      renderer.flashWrong(slot ? slot.index : -1);
    }
    if (world.state.over) endGame();
    else announce(world.state.message);
  }

  renderer.onVowel((letter) => place(letter));
  renderer.onHint(() => {
    if (screen !== SCREEN_PLAY) return;
    world.useHint();
    if (world.state.over) endGame();
  });
  renderer.onSkip(() => {
    if (screen !== SCREEN_PLAY) return;
    world.skipWord();
    if (world.state.over) endGame();
    else announce(world.state.message);
  });
  renderer.onPause(() => {
    if (screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    } else if (screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
    }
  });
  renderer.onPanelButton((mode) => {
    if (screen === SCREEN_TITLE || screen === SCREEN_OVER) startGame(mode);
    else if (screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
    }
  });

  function handleInput() {
    const vowel = input.takeVowel();
    if (vowel !== null) place(vowel);
    const actions = input.takeActions();
    if (actions & ACTION_CONFIRM && (screen === SCREEN_TITLE || screen === SCREEN_OVER)) startGame(renderer.selectedMode());
    else if (actions & ACTION_PAUSE && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    } else if (actions & (ACTION_PAUSE | ACTION_CONFIRM) && screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
    } else if (actions & ACTION_HINT && screen === SCREEN_PLAY) {
      world.useHint();
      if (world.state.over) endGame();
    } else if (actions & ACTION_SKIP && screen === SCREEN_PLAY) {
      world.skipWord();
      if (world.state.over) endGame();
      else announce(world.state.message);
    }
  }

  // A solved word's points burst over the tiles, then fade after 1.2s.
  let lastBurst = null;
  let burstSince = 0;

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    handleInput();
    if (world.state.burst !== lastBurst) {
      lastBurst = world.state.burst;
      burstSince = now;
    }
    if (world.state.burst !== null && now - burstSince > 1200) {
      world.state.burst = null;
      lastBurst = null;
    }
    if (screen === SCREEN_PLAY) {
      world.tick(dt);
      if (world.state.over) endGame();
    }
    renderer.draw(world.state, screen, best, world.accuracy(), world.rankTitle());
  }

  // Leaving the tab pauses a running game rather than letting the timer run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Vowel Heist. Press Enter or tap START to play.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
