// The state of a Ladder Rush run and the rules that move it.
//
// A level is one ladder: change START into TARGET one letter at a time,
// every step a real word. The world holds the rungs climbed so far, the
// word the player is building, the clock, the score and the message the
// player sees. It knows nothing about drawing or keys; render.js paints
// this state and input.js feeds it letters.

import { LEVEL_SECONDS, LEVELS, WORDS, letterDistance, shortestPath } from './words.js';
import { HINT_COST, POINTS_PER_RUNG, POINTS_PER_SECOND_LEFT, POINTS_PER_STREAK } from './config.js';

export const EVENT_CLEAR = 1; // a level was finished
export const EVENT_OVER = 2; // the run ended (clock ran out, or all levels done)
export const EVENT_WRONG = 4; // the last try was not a valid rung
export const EVENT_GOOD = 8; // the last try climbed a rung

export function createWorld() {
  const state = {
    levelIndex: 0,
    rungs: [], // words climbed this level, start word first
    current: [], // the four letters the player is building
    selected: 0, // which tile the next letter goes into
    score: 0,
    streak: 0,
    hintsUsed: 0,
    timeLeft: LEVEL_SECONDS,
    time: 0,
    message: '',
    messageKind: '', // '' | 'good' | 'bad' | 'info'
    status: 'title', // title | play | clear | over
    won: false, // the whole run was finished (all six levels)
    clearBonus: 0, // time bonus banked on the level just cleared
    rungsThisLevel: 0,
  };

  function level() {
    return LEVELS[state.levelIndex];
  }

  function lastWord() {
    return state.rungs[state.rungs.length - 1];
  }

  function resetLevel() {
    const lv = level();
    state.rungs = [lv.start];
    state.current = lv.start.split('');
    state.selected = 0;
    state.timeLeft = LEVEL_SECONDS;
    state.streak = 0;
    state.message = `Turn ${lv.start} into ${lv.target} — one letter at a time.`;
    state.messageKind = 'info';
    state.clearBonus = 0;
    state.rungsThisLevel = 0;
  }

  function reset() {
    state.levelIndex = 0;
    state.score = 0;
    state.hintsUsed = 0;
    state.time = 0;
    state.won = false;
    state.status = 'title';
    resetLevel();
  }

  // The word the player has typed, as one string.
  function typedWord() {
    return state.current.join('');
  }

  // Type a letter into the selected tile, then move one tile right.
  function typeLetter(letter) {
    if (state.status !== 'play') return;
    state.current[state.selected] = letter;
    state.selected = Math.min(state.selected + 1, 3);
  }

  function selectTile(index) {
    if (state.status !== 'play') return;
    state.selected = Math.max(0, Math.min(3, index));
  }

  function moveSelection(delta) {
    if (state.status !== 'play') return;
    state.selected = Math.max(0, Math.min(3, state.selected + delta));
  }

  // Try the typed word as the next rung. Returns an event flag.
  function submit() {
    if (state.status !== 'play') return 0;
    const word = typedWord();
    const last = lastWord();
    if (word === last) {
      state.message = `${word} is where you already stand — change a letter.`;
      state.messageKind = 'bad';
      state.streak = 0;
      return EVENT_WRONG;
    }
    if (letterDistance(word, last) !== 1) {
      state.message = `Change exactly ONE letter of ${last}.`;
      state.messageKind = 'bad';
      state.streak = 0;
      return EVENT_WRONG;
    }
    if (!WORDS.has(word)) {
      state.message = `${word} is not in the word list — try another.`;
      state.messageKind = 'bad';
      state.streak = 0;
      return EVENT_WRONG;
    }
    if (state.rungs.includes(word)) {
      state.message = `You already stood on ${word} this level.`;
      state.messageKind = 'bad';
      state.streak = 0;
      return EVENT_WRONG;
    }
    state.rungs.push(word);
    state.rungsThisLevel += 1;
    const gained = POINTS_PER_RUNG + state.streak * POINTS_PER_STREAK;
    state.score += gained;
    state.streak += 1;
    state.current = word.split('');
    state.selected = 0;
    if (word === level().target) {
      state.clearBonus = Math.ceil(state.timeLeft) * POINTS_PER_SECOND_LEFT;
      state.score += state.clearBonus;
      state.status = 'clear';
      state.message = '';
      return EVENT_CLEAR;
    }
    state.message = `${word}! +${gained} points — ${state.streak} in a row.`;
    state.messageKind = 'good';
    return EVENT_GOOD;
  }

  // Step back one rung (never below the start word).
  function undo() {
    if (state.status !== 'play') return;
    if (state.rungs.length <= 1) {
      state.message = 'Nothing to undo — you are still on the start word.';
      state.messageKind = 'info';
      return;
    }
    state.rungs.pop();
    state.current = lastWord().split('');
    state.selected = 0;
    state.streak = 0;
    state.message = `Back to ${lastWord()}.`;
    state.messageKind = 'info';
  }

  // Reveal the next rung on the shortest route to the target. Costs points.
  function hint() {
    if (state.status !== 'play') return;
    const path = shortestPath(lastWord(), level().target);
    if (!path || path.length < 2) return;
    const next = path[1];
    if (state.score >= HINT_COST) state.score -= HINT_COST;
    else state.score = 0;
    state.hintsUsed += 1;
    state.streak = 0;
    state.current = next.split('');
    state.selected = 0;
    state.message = `Hint (−${HINT_COST}): ${next} is one letter away. Press Enter to climb it.`;
    state.messageKind = 'info';
  }

  // Restart the current level, keeping the score.
  function restartLevel() {
    if (state.status !== 'play' && state.status !== 'over') return;
    resetLevel();
    state.status = 'play';
  }

  // Move to the next level, or finish the run when the last one is done.
  function nextLevel() {
    if (state.status !== 'clear') return 0;
    if (state.levelIndex + 1 >= LEVELS.length) {
      state.won = true;
      state.status = 'over';
      return EVENT_OVER;
    }
    state.levelIndex += 1;
    resetLevel();
    state.status = 'play';
    return 0;
  }

  // Advance the clock by dt seconds. Returns an event flag.
  function step(dt) {
    state.time += dt;
    if (state.status !== 'play') return 0;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.won = false;
      state.status = 'over';
      return EVENT_OVER;
    }
    return 0;
  }

  reset();
  return {
    state,
    level,
    lastWord,
    typedWord,
    typeLetter,
    selectTile,
    moveSelection,
    submit,
    undo,
    hint,
    restartLevel,
    nextLevel,
    reset,
    step,
  };
}
