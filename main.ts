// Ladder Rush — a make.fun best-word-game entry (Node 22, standard library
// only). The game is this directory's game/ folder: plain static files a
// desktop browser loads offline (game/index.html and its ES modules, no
// library and no network request). This program hands it in: it copies
// game/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, with the vendored
// make.fun library.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files in game/ or 48 MiB of game
// files, in all, or a path under game/ over 1000 bytes: game/ counts beside /output's own 1000-entry cap, its
// screenshots/ and dossier.json).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(
    join(out, 'dossier.json'),
    buildDossier(out, caps),
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at its first refusal; print every one, each path with the cap it is over, and exit 1. The
  // grader keeps a run's output from you, so a local run (above) is where you read this before you submit.
  console.error(refusalReport(out, 'game', caps, err));
  process.exitCode = 1;
}

// ---- dossier refusals: this block is the same in every make.fun game and app kit's main.ts ----

/**
 * Every refusal buildDossier would make of `dir` under `caps`, one line each, where buildDossier itself stops at the
 * first: a cap (`dossier cap:`) with the path over it and what was measured, a count or bytes, or another rule a file
 * breaks (`dossier:`). `root` is the directory the kit hands in, game or app. It reads only directory listings and
 * each screenshot's first 8 bytes.
 */
function refusalReport(dir: string, root: string, caps: DossierCaps, first: DossierError): string {
  const lines: string[] = [`dossier: ${first.message}`];
  const seen = new Set<string>([first.message]);
  function walk(path: string, rel: string): void {
    let names: string[];
    try {
      names = readdirSync(path);
    } catch {
      return;
    }
    for (const name of names) {
      const child = join(path, name);
      const childRel = rel ? `${rel}/${name}` : name;
      let stat;
      try {
        stat = lstatSync(child);
      } catch {
        continue;
      }
      if (stat.isDirectory()) {
        walk(child, childRel);
        continue;
      }
      if (!stat.isFile()) continue;
      const over = checkFile(child, childRel, stat.size);
      if (over && !seen.has(over)) {
        seen.add(over);
        lines.push(over);
      }
    }
  }
  function checkFile(path: string, rel: string, size: number): string | null {
    if (rel.startsWith('screenshots/')) {
      if (size > caps.screenshots.max_bytes) return `dossier cap: ${rel} is ${size} bytes, over the ${caps.screenshots.max_bytes} byte screenshot cap`;
      const fd = openSync(path, 'r');
      const buf = Buffer.alloc(8);
      try {
        readSync(fd, buf, 0, 8, 0);
      } finally {
        closeSync(fd);
      }
      const png = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
      const jpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
      if (!png && !jpg) return `dossier: ${rel} is not a whole PNG or JPEG`;
      return null;
    }
    if (rel === 'game/index.html' && size > INDEX_HTML_MAX_BYTES) {
      return `dossier cap: game/index.html is ${size} bytes, over the ${INDEX_HTML_MAX_BYTES} byte cap`;
    }
    if (Buffer.byteLength(rel, 'utf8') > caps.game_path_max_bytes) {
      return `dossier cap: ${rel} is over the ${caps.game_path_max_bytes} byte path cap`;
    }
    return null;
  }
  walk(join(dir, root), root);
  const shotCount = (() => {
    try {
      return readdirSync(join(dir, 'screenshots')).filter((n) => !n.startsWith('.')).length;
    } catch {
      return 0;
    }
  })();
  if (shotCount > caps.screenshots.max) lines.push(`dossier cap: ${shotCount} screenshots, over the ${caps.screenshots.max} cap`);
  if (shotCount > DOSSIER_MAX_IMAGES) lines.push(`dossier cap: ${shotCount} screenshots, over the ${DOSSIER_MAX_IMAGES} dossier image cap`);
  return lines.join('\n');
}
