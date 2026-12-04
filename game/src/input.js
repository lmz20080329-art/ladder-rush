// Keyboard and mouse input for Ladder Rush.
//
// Keyboard: letters type into the selected tile, arrows or 1–4 move the
// selection, Enter climbs, Backspace undoes a rung, H hints, R restarts.
// Mouse: click a tile to select it, click a keyboard key to type it, click
// a button to use it. A click anywhere confirms on the title and over
// screens. Actions are queued and read once per frame by main.js.

import { HOTSPOTS } from './render.js';

export const ACTION_CONFIRM = 1;
export const ACTION_HINT = 2;
export const ACTION_UNDO = 4;
export const ACTION_RESTART = 8;

function hit(hotspots, x, y) {
  for (const h of hotspots) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function createInput(canvas, world) {
  let actions = 0;
  let direction = 0;

  function toGameCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (1280 / rect.width),
      y: (event.clientY - rect.top) * (720 / rect.height),
    };
  }

  function onKey(event) {
    const key = event.key;
    if (key === 'Enter') {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
      return;
    }
    if (key === 'Backspace') {
      actions |= ACTION_UNDO;
      event.preventDefault();
      return;
    }
    // Note: H and R are NOT shortcuts — they are letters a player must be
    // able to type. Hint and Restart live on the buttons below the keyboard.
    if (key === 'ArrowLeft') {
      direction = -1;
      event.preventDefault();
      return;
    }
    if (key === 'ArrowRight') {
      direction = 1;
      event.preventDefault();
      return;
    }
    if (key >= '1' && key <= '4') {
      world.selectTile(Number(key) - 1);
      return;
    }
    if (/^[a-zA-Z]$/.test(key)) {
      world.typeLetter(key.toUpperCase());
    }
  }

  function onClick(event) {
    const { x, y } = toGameCoords(event);
    const key = hit(HOTSPOTS.keys, x, y);
    if (key) {
      world.typeLetter(key.letter);
      return;
    }
    const tile = hit(HOTSPOTS.tiles, x, y);
    if (tile) {
      world.selectTile(tile.index);
      return;
    }
    const btn = hit(HOTSPOTS.buttons, x, y);
    if (btn) {
      if (btn.id === 'hint') actions |= ACTION_HINT;
      else if (btn.id === 'undo') actions |= ACTION_UNDO;
      else if (btn.id === 'restart') actions |= ACTION_RESTART;
      else if (btn.id === 'enter') actions |= ACTION_CONFIRM;
      return;
    }
    actions |= ACTION_CONFIRM;
  }

  window.addEventListener('keydown', onKey);
  canvas.addEventListener('pointerdown', onClick);

  return {
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    takeDirection() {
      const taken = direction;
      direction = 0;
      return taken;
    },
  };
}
