// Boot and the one loop: input is read every frame, the world advances in
// fixed 1/60 s steps, and the renderer paints what is there. The game moves
// between four screens: title, play, level clear and game over.
//
// ?shot=start|play|clear|end (with &seed=N) stages that scene instead of
// running the loop, paints it twice and sets window.__shotReady for a
// screenshot. The scenes are staged by hand, so the seed changes nothing.
import { BEST_KEY, STEP } from './config.js';
import { createWorld, EVENT_CLEAR, EVENT_OVER } from './world.js';
import { ACTION_CONFIRM, ACTION_HINT, ACTION_RESTART, ACTION_UNDO, createInput } from './input.js';
import { createRenderer, SCREEN_CLEAR, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall is dropped. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld();
const renderer = createRenderer(canvas);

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
    // Storage can be off (private windows): the best score then lasts one visit.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, world);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.reset();
    world.state.status = 'play';
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce('Playing. Turn the start word into the target word, one letter at a time.');
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    announce(world.state.won
      ? `Ladder complete. Score ${world.state.score}. Best ${best}.`
      : `Time up. Score ${world.state.score}. Best ${best}.`);
  }

  function handleActions() {
    const actions = input.takeActions();
    const dir = input.takeDirection();
    if (dir !== 0 && screen === SCREEN_PLAY) world.moveSelection(dir);
    if (actions & ACTION_HINT && screen === SCREEN_PLAY) {
      world.hint();
      announce(world.state.message);
    }
    if (actions & ACTION_UNDO && screen === SCREEN_PLAY) {
      world.undo();
      announce(world.state.message);
    }
    if (actions & ACTION_RESTART && (screen === SCREEN_PLAY || screen === SCREEN_OVER)) {
      world.restartLevel();
      screen = SCREEN_PLAY;
      announce('Level restarted.');
    }
    if (actions & ACTION_CONFIRM) {
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) startGame();
      else if (screen === SCREEN_CLEAR) {
        if (world.nextLevel() & EVENT_OVER) endGame();
        else screen = SCREEN_PLAY;
      } else if (screen === SCREEN_PLAY) {
        const events = world.submit();
        if (events & EVENT_CLEAR) {
          screen = SCREEN_CLEAR;
          announce('Level clear.');
        } else if (events) {
          announce(world.state.message);
        }
      }
    }
  }

  function step() {
    if (screen !== SCREEN_PLAY) return;
    const events = world.step(STEP);
    if (events & EVENT_OVER) endGame();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    if (screen === SCREEN_TITLE || screen === SCREEN_PLAY) {
      while (accumulator >= STEP && (screen === SCREEN_TITLE || screen === SCREEN_PLAY)) {
        step();
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(world.state, screen, best);
  }

  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
