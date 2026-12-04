// Tunables for Ladder Rush: one place to change the feel of the game.

// The canvas is drawn at this logical size and scaled to the window.
export const VIEW = { width: 1280, height: 720 };

// One fixed step of game time, in seconds.
export const STEP = 1 / 60;

// localStorage key for the best score.
export const BEST_KEY = 'ladder-rush-best';

// Scoring.
export const POINTS_PER_RUNG = 100; // a valid rung up the ladder
export const POINTS_PER_STREAK = 25; // extra per rung while the streak runs
export const POINTS_PER_SECOND_LEFT = 10; // level-clear time bonus
export const HINT_COST = 25; // points a hint takes

// Look and feel.
export const COLORS = {
  paper: '#f6efdd',
  paperDark: '#efe4c8',
  ink: '#2b2620',
  inkSoft: '#6b6156',
  accent: '#c65d3b',
  accentDark: '#a34a2e',
  green: '#3f7d53',
  greenSoft: '#dceadf',
  gold: '#c99a2e',
  tile: '#fffaf0',
  tileEdge: '#d8cbb0',
  tileSelected: '#ffe9b8',
  tileGood: '#cfe8d4',
  tileBad: '#f2c9bd',
  bar: '#e3d6b8',
  barFill: '#c65d3b',
  key: '#fffaf0',
  keyEdge: '#d8cbb0',
};

export const FONT = '"Trebuchet MS", "Segoe UI", Verdana, sans-serif';
export const FONT_MONO = '"Courier New", Courier, monospace';
