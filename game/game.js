// game.js — CHAINSPELL's rules and state: the letter chain, scoring,
// the 90-second clock, hints and shuffles. No DOM here; ui.js renders it.
import { SIZE, buildBoard, collapseBoard, findPathForWord, neighbours, shuffleBoard, makeRng } from './board.js';
import { WORDS, basePoints, isWord, wordsStartingWith } from './words.js';

export const ROUND_SECONDS = 90;
export const HINT_COST = 15;
export const SHUFFLE_COST = 10;

/** Chain multiplier from the current streak of consecutive valid words. */
export function chainMultiplier(streak) {
  return 1 + 0.25 * Math.min(streak, 8);
}

export function createGame(seed) {
  const rng = makeRng(seed);
  const { grid, planted } = buildBoard(rng);
  return {
    seed,
    rng,
    grid,
    planted,
    phase: 'howto', // howto | playing | over
    selected: [],   // [[r, c], ...] in pick order
    found: [],      // { word, points } in spell order
    score: 0,
    streak: 0,
    bestStreak: 0,
    secondsLeft: ROUND_SECONDS,
    requiredStart: null, // null = any letter; else the last letter of the last word
    feedback: '',
    feedbackKind: '',
    timerId: null,
    onTick: null,   // ui hooks: called on every state change
    onEnd: null,
  };
}

export function currentWord(game) {
  return game.selected.map(([r, c]) => game.grid[r][c]).join('');
}

/** Can cell (r, c) be picked next? First pick: any cell. Later: a neighbour not already picked. */
export function canPick(game, r, c) {
  if (game.phase !== 'playing') return false;
  if (game.selected.some(([sr, sc]) => sr === r && sc === c)) return false;
  if (game.selected.length === 0) return true;
  const [lr, lc] = game.selected[game.selected.length - 1];
  return neighbours(lr, lc).some(([nr, nc]) => nr === r && nc === c);
}

export function pickTile(game, r, c) {
  if (!canPick(game, r, c)) return false;
  game.selected.push([r, c]);
  game.feedback = '';
  game.feedbackKind = '';
  game.onTick?.();
  return true;
}

export function undoPick(game) {
  game.selected.pop();
  game.onTick?.();
}

export function clearSelection(game) {
  game.selected = [];
  game.onTick?.();
}

/** Validate and score the current selection. Returns a result object for the UI. */
export function submitWord(game) {
  const word = currentWord(game);
  const fail = (message) => {
    game.streak = 0;
    game.feedback = message;
    game.feedbackKind = 'bad';
    game.selected = [];
    game.onTick?.();
    return { ok: false, word, message };
  };
  if (word.length < 3) return fail(`“${word}” is too short — words need 3+ letters.`);
  if (game.requiredStart && word[0] !== game.requiredStart) {
    return fail(`Chain broken! The next word must start with “${game.requiredStart}”.`);
  }
  if (game.found.some((f) => f.word === word)) {
    return fail(`“${word}” was already spelled — find a fresh one!`);
  }
  if (!isWord(word)) {
    return fail(`“${word}” is not in the dictionary — try another path.`);
  }
  const mult = chainMultiplier(game.streak);
  const points = Math.round(basePoints(word.length) * mult);
  game.score += points;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.found.push({ word, points });
  game.requiredStart = word[word.length - 1];
  const path = game.selected;
  game.selected = [];
  const fresh = collapseBoard(game.grid, path, game.rng);
  game.feedback = `+${points} — “${word}”! Next word starts with “${game.requiredStart}”.`;
  game.feedbackKind = 'good';
  game.onTick?.();
  return { ok: true, word, points, fresh };
}

/** Hint: flash the first tile of a findable word starting with the required letter. */
export function useHint(game) {
  if (game.phase !== 'playing') return null;
  if (game.score < HINT_COST) {
    game.feedback = `Hint costs ${HINT_COST} points — you have ${game.score}.`;
    game.feedbackKind = 'bad';
    game.onTick?.();
    return null;
  }
  const candidates = game.requiredStart
    ? wordsStartingWith(game.requiredStart)
    : WORDS;
  // Prefer short words the board can actually spell.
  const shuffled = [...candidates].sort(() => game.rng() - 0.5);
  for (const word of shuffled) {
    if (word.length > 6) continue;
    const path = findPathForWord(game.grid, word);
    if (path) {
      game.score -= HINT_COST;
      game.feedback = `Hint: a word starts here… (−${HINT_COST})`;
      game.feedbackKind = 'info';
      game.onTick?.();
      return path[0];
    }
  }
  game.feedback = 'No hint found on this board — shuffle it!';
  game.feedbackKind = 'info';
  game.onTick?.();
  return null;
}

export function useShuffle(game) {
  if (game.phase !== 'playing') return;
  if (game.score < SHUFFLE_COST) {
    game.feedback = `Shuffle costs ${SHUFFLE_COST} points — you have ${game.score}.`;
    game.feedbackKind = 'bad';
    game.onTick?.();
    return;
  }
  game.score -= SHUFFLE_COST;
  game.selected = [];
  shuffleBoard(game.grid, game.rng);
  game.feedback = `Board shuffled! (−${SHUFFLE_COST})`;
  game.feedbackKind = 'info';
  game.onTick?.();
}

export function startRound(game) {
  game.phase = 'playing';
  game.secondsLeft = ROUND_SECONDS;
  game.onTick?.();
  game.timerId = setInterval(() => {
    game.secondsLeft -= 1;
    if (game.secondsLeft <= 0) {
      game.secondsLeft = 0;
      endRound(game);
    }
    game.onTick?.();
  }, 1000);
}

export function endRound(game) {
  if (game.timerId) { clearInterval(game.timerId); game.timerId = null; }
  game.phase = 'over';
  game.selected = [];
  game.feedback = '';
  game.onTick?.();
  game.onEnd?.();
}

/** Longest chain of found words linked end-to-start (they always are, by the rules). */
export function bestChainLength(game) {
  return game.found.length;
}
