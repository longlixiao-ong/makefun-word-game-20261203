// board.js — the 5x5 letter board: seeded random, guaranteed playable words,
// gravity refill after a word is spelled, and path finding for hints/shots.
import { WORDS } from './words.js';

export const SIZE = 5;

// Small deterministic PRNG (mulberry32) so ?seed=N replays the same board.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FILL_LETTERS = 'EEEEEEAAAAOOIIUU RSTLNCDPMHGBFKWYZ'.replace(/ /g, '');
const FILL_WEIGHTS = [];
for (const ch of FILL_LETTERS) FILL_WEIGHTS.push(ch);

/** Pick a random letter weighted toward common English letters. */
export function randomLetter(rng) {
  return FILL_WEIGHTS[Math.floor(rng() * FILL_WEIGHTS.length)];
}

/** All 8 neighbours (including diagonals) of cell (r, c) inside the board. */
export function neighbours(r, c) {
  const out = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) out.push([nr, nc]);
    }
  }
  return out;
}

/** A random self-avoiding walk of `len` cells, starting near `start`. */
export function randomWalk(rng, len, start) {
  const path = [start];
  const used = new Set([start[0] * SIZE + start[1]]);
  let cur = start;
  while (path.length < len) {
    const options = neighbours(cur[0], cur[1]).filter(([r, c]) => !used.has(r * SIZE + c));
    if (options.length === 0) return null;
    cur = options[Math.floor(rng() * options.length)];
    used.add(cur[0] * SIZE + cur[1]);
    path.push(cur);
  }
  return path;
}

/**
 * Build a fresh board. First plants 4 dictionary words along random walks so
 * the board always holds real words, then fills the rest with weighted letters.
 * Returns { grid, planted } where grid[r][c] is an uppercase letter.
 */
export function buildBoard(rng) {
  const grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(''));
  const planted = [];
  const longWords = WORDS.filter((w) => w.length >= 4 && w.length <= 6);
  let tries = 0;
  while (planted.length < 4 && tries < 200) {
    tries++;
    const word = longWords[Math.floor(rng() * longWords.length)];
    const start = [Math.floor(rng() * SIZE), Math.floor(rng() * SIZE)];
    if (grid[start[0]][start[1]] !== '') continue;
    const path = randomWalk(rng, word.length, start);
    if (!path) continue;
    // Every cell on the walk must be empty, or already hold the same letter.
    let ok = true;
    for (let i = 0; i < path.length; i++) {
      const [r, c] = path[i];
      if (grid[r][c] !== '' && grid[r][c] !== word[i].toUpperCase()) { ok = false; break; }
    }
    if (!ok) continue;
    for (let i = 0; i < path.length; i++) {
      const [r, c] = path[i];
      grid[r][c] = word[i].toUpperCase();
    }
    planted.push(word);
  }
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (grid[r][c] === '') grid[r][c] = randomLetter(rng);
    }
  }
  return { grid, planted };
}

/**
 * Find an adjacent-letter path spelling `word` on `grid`, or null.
 * Depth-first search; a cell is used at most once.
 */
export function findPathForWord(grid, word) {
  const target = word.toUpperCase();
  const path = [];
  const used = new Set();
  function dfs(r, c, i) {
    if (grid[r][c] !== target[i]) return null;
    path.push([r, c]);
    used.add(r * SIZE + c);
    if (i === target.length - 1) return [...path];
    for (const [nr, nc] of neighbours(r, c)) {
      if (used.has(nr * SIZE + nc)) continue;
      const found = dfs(nr, nc, i + 1);
      if (found) return found;
    }
    path.pop();
    used.delete(r * SIZE + c);
    return null;
  }
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (grid[r][c] === target[0]) {
        const found = dfs(r, c, 0);
        if (found) return found;
      }
    }
  }
  return null;
}

/**
 * Remove the cells of `path` from the grid, let letters above fall down, and
 * rain fresh letters into the empty top cells. Mutates `grid` in place and
 * returns the list of cells that received a fresh letter (for animation).
 */
export function collapseBoard(grid, path, rng) {
  const removed = new Set(path.map(([r, c]) => r * SIZE + c));
  const fresh = [];
  for (let c = 0; c < SIZE; c++) {
    let write = SIZE - 1;
    for (let r = SIZE - 1; r >= 0; r--) {
      if (!removed.has(r * SIZE + c)) {
        grid[write][c] = grid[r][c];
        write--;
      }
    }
    for (let r = write; r >= 0; r--) {
      grid[r][c] = randomLetter(rng);
      fresh.push([r, c]);
    }
  }
  return fresh;
}

/** Shuffle every letter on the board (keeps the same multiset of letters). */
export function shuffleBoard(grid, rng) {
  const letters = [];
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) letters.push(grid[r][c]);
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  let k = 0;
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) grid[r][c] = letters[k++];
}
