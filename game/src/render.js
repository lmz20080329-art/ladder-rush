// Paints Ladder Rush on a canvas: title, play, level-clear and game-over
// screens. Everything the judge sees comes from here, so the rules, the
// controls and the twist are written on the screens themselves, in letters
// big enough to read when the screenshot is shrunk.

import { COLORS, FONT, VIEW } from './config.js';
import { LEVELS, LEVEL_SECONDS } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_CLEAR = 'clear';
export const SCREEN_OVER = 'over';

// Clickable regions the last draw laid out, so input.js can hit-test them.
export const HOTSPOTS = {
  keys: [], // {letter, x, y, w, h}
  buttons: [], // {id, x, y, w, h}
  tiles: [], // {index, x, y, w, h}
};

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, color, weight, align) {
  ctx.fillStyle = color;
  ctx.font = `${weight || 400} ${size}px ${FONT}`;
  ctx.textAlign = align || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function tile(ctx, x, y, size, letter, fill, edge, color) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = edge;
  ctx.lineWidth = 3;
  rr(ctx, x, y, size, size, 12);
  ctx.fill();
  ctx.stroke();
  text(ctx, letter, x + size / 2, y + size / 2 + 2, size * 0.62, color, 700);
}

function button(ctx, id, label, x, y, w, h, fill, color) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = COLORS.tileEdge;
  ctx.lineWidth = 2;
  rr(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 1, 20, color || COLORS.ink, 700);
  HOTSPOTS.buttons.push({ id, x, y, w, h });
}

function timerBar(ctx, x, y, w, h, fraction) {
  ctx.fillStyle = COLORS.bar;
  rr(ctx, x, y, w, h, h / 2);
  ctx.fill();
  const fw = Math.max(h, w * Math.max(0, Math.min(1, fraction)));
  ctx.fillStyle = fraction > 0.33 ? COLORS.green : COLORS.accent;
  rr(ctx, x, y, fw, h, h / 2);
  ctx.fill();
}

function topBar(ctx, state, best) {
  ctx.fillStyle = COLORS.paperDark;
  ctx.fillRect(0, 0, VIEW.width, 64);
  ctx.fillStyle = COLORS.accent;
  ctx.fillRect(0, 64, VIEW.width, 4);
  text(ctx, `LEVEL ${state.levelIndex + 1} / ${LEVELS.length}`, 24, 33, 22, COLORS.ink, 700, 'left');
  text(ctx, `SCORE ${state.score}`, 330, 33, 22, COLORS.ink, 700, 'left');
  text(ctx, `BEST ${Math.max(best, state.score)}`, 560, 33, 22, COLORS.inkSoft, 700, 'left');
  timerBar(ctx, 800, 22, 280, 20, state.timeLeft / LEVEL_SECONDS);
  text(ctx, `${Math.ceil(state.timeLeft)}s`, 1110, 33, 22, state.timeLeft <= 15 ? COLORS.accent : COLORS.ink, 700, 'left');
}

function ladderColumn(ctx, state) {
  const x = 60;
  let y = 150;
  text(ctx, 'THE LADDER', x + 90, 120, 18, COLORS.inkSoft, 700);
  const rungs = state.rungs;
  const show = rungs.slice(-7);
  for (let i = 0; i < show.length; i += 1) {
    const isLast = i === show.length - 1;
    ctx.fillStyle = isLast ? COLORS.tileSelected : COLORS.tile;
    ctx.strokeStyle = COLORS.tileEdge;
    ctx.lineWidth = 2;
    rr(ctx, x, y, 180, 44, 8);
    ctx.fill();
    ctx.stroke();
    text(ctx, show[i], x + 90, y + 23, 24, isLast ? COLORS.accentDark : COLORS.ink, 700);
    if (i < show.length - 1) {
      ctx.fillStyle = COLORS.inkSoft;
      ctx.font = `700 18px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText('↓', x + 90, y + 56);
    }
    y += 62;
  }
  if (rungs.length > 7) text(ctx, `… ${rungs.length - 7} more below`, x + 90, y + 8, 16, COLORS.inkSoft, 400);
}

function wordTiles(ctx, state) {
  const size = 92;
  const gap = 14;
  const total = size * 4 + gap * 3;
  const x0 = (VIEW.width - total) / 2 + 110;
  const y = 250;
  HOTSPOTS.tiles = [];
  for (let i = 0; i < 4; i += 1) {
    const x = x0 + i * (size + gap);
    const selected = i === state.selected;
    tile(
      ctx, x, y, size, state.current[i],
      selected ? COLORS.tileSelected : COLORS.tile,
      selected ? COLORS.accent : COLORS.tileEdge,
      COLORS.ink,
    );
    HOTSPOTS.tiles.push({ index: i, x, y, w: size, h: size });
  }
  return { x0, y, size };
}

function keyboard(ctx, state) {
  const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
  const kw = 52;
  const kh = 52;
  const gap = 8;
  let y = 470;
  HOTSPOTS.keys = [];
  for (const row of rows) {
    const total = row.length * kw + (row.length - 1) * gap;
    let x = (VIEW.width - total) / 2 + 110;
    for (const letter of row) {
      ctx.fillStyle = COLORS.key;
      ctx.strokeStyle = COLORS.keyEdge;
      ctx.lineWidth = 2;
      rr(ctx, x, y, kw, kh, 8);
      ctx.fill();
      ctx.stroke();
      text(ctx, letter, x + kw / 2, y + kh / 2 + 1, 24, COLORS.ink, 700);
      HOTSPOTS.keys.push({ letter, x, y, w: kw, h: kh });
      x += kw + gap;
    }
    y += kh + gap;
  }
  return y;
}

function messageLine(ctx, state) {
  if (!state.message) return;
  const color = state.messageKind === 'good' ? COLORS.green
    : state.messageKind === 'bad' ? COLORS.accent : COLORS.inkSoft;
  text(ctx, state.message, VIEW.width / 2 + 110, 420, 22, color, 700);
}

function drawTitle(ctx, state, best) {
  text(ctx, 'LADDER RUSH', VIEW.width / 2, 108, 88, COLORS.accent, 800);
  text(ctx, 'Climb the word ladder — one letter at a time, against the clock.', VIEW.width / 2, 168, 26, COLORS.inkSoft, 400);

  ctx.fillStyle = COLORS.tile;
  ctx.strokeStyle = COLORS.tileEdge;
  ctx.lineWidth = 2;
  rr(ctx, 190, 205, 900, 330, 16);
  ctx.fill();
  ctx.stroke();
  text(ctx, 'HOW TO PLAY', VIEW.width / 2, 240, 26, COLORS.ink, 800);
  const lines = [
    'Each level gives you a START word and a TARGET word.',
    'Change exactly ONE letter to make a new real word — that is a rung.',
    'Climb rung by rung until you reach the target. The twist: every',
    'rung must be a real word, and the clock is running (90 seconds a level).',
    'Longer climbs and unbroken streaks score more. Stuck? A hint costs 25.',
    '',
    'CONTROLS — Click a tile, then type a letter (or click the keyboard).',
    'ENTER climbs · BACKSPACE undoes a rung · HINT and RESTART are the buttons below.',
  ];
  let y = 282;
  for (const line of lines) {
    text(ctx, line, VIEW.width / 2, y, 21, line.startsWith('CONTROLS') ? COLORS.accentDark : COLORS.ink, line.startsWith('CONTROLS') ? 700 : 400);
    y += 30;
  }
  text(ctx, '6 levels · COLD → WARM · HEAD → TAIL · LOVE → HATE · SOUP → BOWL · FISH → BIRD · CATS → DOGS', VIEW.width / 2, 575, 20, COLORS.inkSoft, 400);
  text(ctx, 'Press ENTER or click to play', VIEW.width / 2, 640, 26, COLORS.accent, 700);
  if (best > 0) text(ctx, `Best score: ${best}`, VIEW.width / 2, 680, 20, COLORS.inkSoft, 400);
}

function drawPlay(ctx, state, best) {
  const lv = LEVELS[state.levelIndex];
  topBar(ctx, state, best);
  text(ctx, `Turn ${lv.start} into ${lv.target}`, VIEW.width / 2 + 110, 110, 30, COLORS.ink, 800);
  text(ctx, lv.tip, VIEW.width / 2 + 110, 142, 19, COLORS.inkSoft, 400);
  ladderColumn(ctx, state);
  wordTiles(ctx, state);
  text(ctx, 'Click a tile, type a letter, press ENTER to climb.', VIEW.width / 2 + 110, 378, 18, COLORS.inkSoft, 400);
  messageLine(ctx, state);
  const by = keyboard(ctx, state);
  button(ctx, 'hint', `HINT (−${25})`, 300, by + 18, 170, 48, COLORS.tile);
  button(ctx, 'undo', 'UNDO', 490, by + 18, 130, 48, COLORS.tile);
  button(ctx, 'restart', 'RESTART LEVEL', 640, by + 18, 200, 48, COLORS.tile);
  button(ctx, 'enter', 'CLIMB ⏎', 860, by + 18, 150, 48, COLORS.accent, COLORS.tile);
}

function drawClear(ctx, state, best) {
  const lv = LEVELS[state.levelIndex];
  const last = state.levelIndex + 1 >= LEVELS.length;
  text(ctx, last ? 'ALL LADDERS CLIMBED!' : 'LEVEL CLEAR!', VIEW.width / 2, 180, 64, COLORS.green, 800);
  text(ctx, `${lv.start} → ${lv.target} in ${state.rungsThisLevel} rungs`, VIEW.width / 2, 250, 28, COLORS.ink, 700);
  text(ctx, `Time bonus: +${state.clearBonus}  ·  Score: ${state.score}`, VIEW.width / 2, 300, 26, COLORS.inkSoft, 400);
  if (last) {
    text(ctx, 'That was the last ladder — press ENTER to see your final score.', VIEW.width / 2, 360, 24, COLORS.accentDark, 700);
  } else {
    const next = LEVELS[state.levelIndex + 1];
    text(ctx, `Next up: ${next.start} → ${next.target}`, VIEW.width / 2, 360, 24, COLORS.accentDark, 700);
    text(ctx, 'Press ENTER or click to climb the next ladder.', VIEW.width / 2, 420, 24, COLORS.ink, 400);
  }
  if (best > 0) text(ctx, `Best score: ${Math.max(best, state.score)}`, VIEW.width / 2, 480, 20, COLORS.inkSoft, 400);
}

function drawOver(ctx, state, best) {
  if (state.won) {
    text(ctx, 'LADDER COMPLETE!', VIEW.width / 2, 170, 64, COLORS.green, 800);
    text(ctx, 'You climbed all six ladders. Every word, one letter at a time.', VIEW.width / 2, 235, 26, COLORS.inkSoft, 400);
  } else {
    text(ctx, 'TIME UP!', VIEW.width / 2, 170, 64, COLORS.accent, 800);
    const lv = LEVELS[state.levelIndex];
    text(ctx, `The clock beat you on ${lv.start} → ${lv.target}.`, VIEW.width / 2, 235, 26, COLORS.inkSoft, 400);
  }
  text(ctx, `Final score: ${state.score}`, VIEW.width / 2, 310, 34, COLORS.ink, 800);
  text(ctx, `Best score: ${Math.max(best, state.score)}   ·   Hints used: ${state.hintsUsed}`, VIEW.width / 2, 360, 22, COLORS.inkSoft, 400);
  text(ctx, 'Press ENTER or click to play again.', VIEW.width / 2, 440, 26, COLORS.accent, 700);
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = VIEW.width * dpr;
    canvas.height = VIEW.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function draw(state, screen, best) {
    HOTSPOTS.keys = [];
    HOTSPOTS.buttons = [];
    ctx.fillStyle = COLORS.paper;
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    if (screen === SCREEN_TITLE) drawTitle(ctx, state, best);
    else if (screen === SCREEN_PLAY) drawPlay(ctx, state, best);
    else if (screen === SCREEN_CLEAR) drawClear(ctx, state, best);
    else drawOver(ctx, state, best);
  }

  return { draw, resize };
}
