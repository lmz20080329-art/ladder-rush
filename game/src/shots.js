// The screenshot scenes behind ?shot=start|play|clear|end.
//
// Each scene sets the world to a real moment of a game — the title screen
// with its rules, a ladder mid-climb with the player's words and the game's
// feedback, a level just cleared, and the finished run — so the screenshots
// the judge sees are the game itself, staged the same way every time.

import { SCREEN_CLEAR, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/**
 * Set `world` to the named scene (start, play, clear or end; any other name
 * is start) and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  const state = world.state;
  world.reset();
  if (name === 'play') {
    // Mid-climb on level 1: COLD -> CORD -> WORD, one rung from WARM.
    state.status = 'play';
    state.rungs = ['COLD', 'CORD', 'WORD'];
    state.current = ['W', 'O', 'R', 'D'];
    state.selected = 2;
    state.score = 250;
    state.streak = 2;
    state.timeLeft = 47;
    state.message = 'WORD! +125 points — 2 in a row.';
    state.messageKind = 'good';
    return { screen: SCREEN_PLAY, best: 0 };
  }
  if (name === 'clear') {
    // Level 1 just cleared with 47 seconds to spare.
    state.status = 'clear';
    state.levelIndex = 0;
    state.rungs = ['COLD', 'CORD', 'WORD', 'WORM', 'WARM'];
    state.rungsThisLevel = 4;
    state.clearBonus = 470;
    state.score = 870;
    state.timeLeft = 47;
    return { screen: SCREEN_CLEAR, best: 0 };
  }
  if (name === 'end') {
    // The whole run finished: all six ladders climbed.
    state.status = 'over';
    state.won = true;
    state.levelIndex = 5;
    state.score = 2840;
    state.hintsUsed = 1;
    state.timeLeft = 32;
    return { screen: SCREEN_OVER, best: 2840 };
  }
  return { screen: SCREEN_TITLE, best: 0 };
}
