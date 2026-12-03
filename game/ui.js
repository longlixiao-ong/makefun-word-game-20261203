// ui.js — CHAINSPELL's screen: draws the board and side panel, takes mouse
// and keyboard input, shows the how-to-play and game-over overlays, and stages
// the ?shot= scenes (start / play / end) for screenshots.
import { SIZE, findPathForWord } from './board.js';
import { WORDS } from './words.js';
import {
  ROUND_SECONDS, chainMultiplier, canPick, clearSelection, currentWord, endRound,
  pickTile, startRound, submitWord, undoPick, useHint, useShuffle,
} from './game.js';

// Scrabble-style point pips shown on each tile (display only).
export const LETTER_POINTS = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

const $ = (id) => document.getElementById(id);

export function mountUI(game) {
  const boardEl = $('board');
  const els = {
    timer: $('timer'), score: $('score'), combo: $('combo'),
    banner: $('chain-banner-text'), word: $('current-word'),
    submit: $('submit-btn'), clear: $('clear-btn'), feedback: $('feedback'),
    nextLetter: $('next-letter'), nextHint: $('next-hint'),
    foundList: $('found-list'), foundEmpty: $('found-empty'), wordCount: $('word-count'),
    overlay: $('overlay'), overlayCard: $('overlay-card'),
  };

  // ---- board tiles ----
  const tiles = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tile';
      btn.setAttribute('role', 'gridcell');
      btn.addEventListener('click', () => onTileClick(r, c));
      boardEl.appendChild(btn);
      tiles.push(btn);
    }
  }
  const tileAt = (r, c) => tiles[r * SIZE + c];

  function renderBoard(freshCells = []) {
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const btn = tileAt(r, c);
        const letter = game.grid[r][c];
        btn.innerHTML = '';
        const big = document.createElement('span');
        big.className = 'letter';
        big.textContent = letter;
        const pts = document.createElement('span');
        pts.className = 'pts';
        pts.textContent = LETTER_POINTS[letter] ?? 1;
        btn.append(big, pts);
        btn.classList.toggle('selected',
          game.selected.some(([sr, sc]) => sr === r && sc === c));
        btn.classList.toggle('fresh',
          freshCells.some(([fr, fc]) => fr === r && fc === c));
      }
    }
  }

  function renderAll() {
    const mm = Math.floor(game.secondsLeft / 60);
    const ss = String(game.secondsLeft % 60).padStart(2, '0');
    els.timer.textContent = `${mm}:${ss}`;
    els.timer.classList.toggle('low', game.secondsLeft <= 15 && game.phase === 'playing');
    els.score.textContent = String(game.score);
    els.combo.textContent = `×${chainMultiplier(game.streak).toFixed(2)}`;
    if (game.phase === 'playing' || game.phase === 'over') {
      els.banner.innerHTML = game.requiredStart
        ? `Next word must start with <span class="big">“${game.requiredStart}”</span> — the last letter of your last word!`
        : 'First word: any word, 3+ letters — open the chain!';
    }
    const word = currentWord(game);
    els.word.textContent = word || 'pick letters…';
    els.word.classList.toggle('empty', word === '');
    els.submit.disabled = word.length < 3;
    els.feedback.textContent = game.feedback;
    els.feedback.className = `feedback ${game.feedbackKind || ''}`;
    els.nextLetter.textContent = game.requiredStart ?? 'ANY';
    els.nextHint.textContent = game.requiredStart
      ? `your last word ended in “${game.requiredStart}”`
      : 'any letter — open the chain!';
    els.wordCount.textContent = String(game.found.length);
    els.foundEmpty.style.display = game.found.length === 0 ? '' : 'none';
    els.foundList.innerHTML = '';
    for (const f of game.found) {
      const li = document.createElement('li');
      li.textContent = `${f.word} `;
      const b = document.createElement('b');
      b.textContent = `+${f.points}`;
      li.appendChild(b);
      els.foundList.appendChild(li);
    }
    renderBoard();
  }

  // ---- overlays ----
  function showHowTo() {
    els.overlayCard.innerHTML = `
      <h1>⛓️ CHAIN<span class="accent">SPELL</span></h1>
      <p class="subtitle">one word leads to the next — how long can you keep the chain alive?</p>
      <h2>🎯 How to play</h2>
      <ol>
        <li><b>Spell a word</b> by tapping neighbour letters on the board (up, down, sideways or diagonal) — 3 letters or more.</li>
        <li>Press <b>SPELL IT</b> (or <span class="kbd">Enter</span>). Real dictionary words score: longer words score much more.</li>
        <li><b>The chain:</b> your next word must <b>start with the last letter</b> of the word you just spelled.</li>
        <li>Spelled letters <b>vanish</b> and fresh letters rain down — the board never sits still.</li>
        <li>You have <b>90 seconds</b>. Every valid word in a row raises your chain multiplier (up to ×3).</li>
      </ol>
      <h2>⚡ The twist</h2>
      <p>It is not just “find a word” — every word you spell <b>chooses the first letter of your next word</b>. A great word can paint you into a corner; a short word can save the chain. Plan your ending!</p>
      <h2>⌨️ Controls</h2>
      <p>Mouse: click tiles · <span class="kbd">A–Z</span> type a letter to pick it · <span class="kbd">Enter</span> spell it · <span class="kbd">Backspace</span> undo a letter · <span class="kbd">Esc</span> clear · <span class="kbd">H</span> hint (−15) · <span class="kbd">X</span> shuffle (−10)</p>
      <h2>🏆 Scoring</h2>
      <p>3 letters = 30 · 4 = 60 · 5 = 100 · 6 = 150 · 7 = 200 · 8+ = 260+, all × your chain multiplier. A wrong word breaks the chain — the multiplier resets.</p>
      <button class="big-btn" id="play-btn" type="button">▶ START SPELLING</button>`;
    els.overlay.classList.remove('hidden');
    $('play-btn').addEventListener('click', () => {
      els.overlay.classList.add('hidden');
      if (game.phase === 'howto') startRound(game);
    });
  }

  function showGameOver() {
    const longest = game.found.reduce((best, f) => (f.word.length > best.length ? f.word : best), '');
    els.overlayCard.innerHTML = `
      <h1>⏰ TIME'S UP!</h1>
      <p class="subtitle">the chain is complete — here is how you spelled</p>
      <div class="score-label">FINAL SCORE</div>
      <div class="score-big">${game.score}</div>
      <div class="stat-row">
        <div class="stat"><b>${game.found.length}</b><span>WORDS</span></div>
        <div class="stat"><b>${game.bestStreak}</b><span>BEST CHAIN</span></div>
        <div class="stat"><b>${longest || '—'}</b><span>LONGEST WORD</span></div>
      </div>
      <ul class="end-words">${game.found.map((f) => `<li>${f.word} <b>+${f.points}</b></li>`).join('') || '<li>no words spelled — try again!</li>'}</ul>
      <button class="big-btn" id="again-btn" type="button">↻ PLAY AGAIN</button>`;
    els.overlay.classList.remove('hidden');
    $('again-btn').addEventListener('click', () => window.location.reload());
  }

  // ---- input ----
  function onTileClick(r, c) {
    if (game.phase !== 'playing') return;
    const last = game.selected[game.selected.length - 1];
    if (last && last[0] === r && last[1] === c) { undoPick(game); return; }
    pickTile(game, r, c);
  }

  function onLetterKey(letter) {
    if (game.phase !== 'playing') return;
    const last = game.selected[game.selected.length - 1];
    const pool = last
      ? [[last[0], last[1]]].flatMap(([r, c]) => {
          const out = [];
          for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            if (!dr && !dc) continue;
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) out.push([nr, nc]);
          }
          return out;
        })
      : Array.from({ length: SIZE * SIZE }, (_, i) => [Math.floor(i / SIZE), i % SIZE]);
    const target = pool.find(([r, c]) =>
      game.grid[r][c] === letter &&
      !game.selected.some(([sr, sc]) => sr === r && sc === c));
    if (target) pickTile(game, target[0], target[1]);
  }

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && game.phase === 'playing' && currentWord(game).length >= 3) {
      const res = submitWord(game); // onTick already re-rendered everything
      if (res.ok) renderBoard(res.fresh); // re-render once more to flag fresh letters
    } else if (ev.key === 'Backspace') { undoPick(game); renderAll(); }
    else if (ev.key === 'Escape') { clearSelection(game); renderAll(); }
    else if ((ev.key === 'h' || ev.key === 'H') && game.phase === 'playing') {
      const cell = useHint(game);
      renderAll();
      if (cell) {
        const btn = tileAt(cell[0], cell[1]);
        btn.classList.add('hint-flash');
        setTimeout(() => btn.classList.remove('hint-flash'), 1600);
      }
    } else if ((ev.key === 'x' || ev.key === 'X') && game.phase === 'playing') {
      useShuffle(game); renderAll();
    } else if (/^[a-zA-Z]$/.test(ev.key)) {
      onLetterKey(ev.key.toUpperCase());
      renderAll();
    }
  });

  els.submit.addEventListener('click', () => {
    const res = submitWord(game);
    renderAll();
    if (res.ok) renderBoard(res.fresh);
  });
  els.clear.addEventListener('click', () => { clearSelection(game); renderAll(); });
  $('hint-btn').addEventListener('click', () => {
    const cell = useHint(game);
    renderAll();
    if (cell) {
      const btn = tileAt(cell[0], cell[1]);
      btn.classList.add('hint-flash');
      setTimeout(() => btn.classList.remove('hint-flash'), 1600);
    }
  });
  $('shuffle-btn').addEventListener('click', () => { useShuffle(game); renderAll(); });
  $('howto-btn').addEventListener('click', () => showHowTo());

  game.onTick = () => renderAll();
  game.onEnd = () => showGameOver();

  return { renderAll, renderBoard, showHowTo, showGameOver, tileAt };
}

/**
 * Stage a deterministic scene for screenshots. `shot` is start | play | end.
 * Returns after the scene is fully rendered; the caller then sets __shotReady.
 */
export function stageShot(game, ui, shot, seed) {
  if (shot === 'start') {
    game.phase = 'howto';
    ui.renderAll();
    ui.showHowTo();
    return;
  }
  if (shot === 'play') {
    // A mid-round moment: three words already spelled, the chain demanding a
    // T-word, and a real T-word path selected on the real board.
    game.phase = 'playing';
    game.secondsLeft = 47;
    game.found = [
      { word: 'STONE', points: 100 },
      { word: 'EARTH', points: 100 },
      { word: 'HEART', points: 100 },
    ];
    game.score = 240;
    game.streak = 3;
    game.bestStreak = 3;
    game.requiredStart = 'T';
    const pick = WORDS
      .filter((w) => w.startsWith('t') && w.length >= 4 && w.length <= 6)
      .sort((a, b) => b.length - a.length)
      .find((w) => findPathForWord(game.grid, w));
    if (pick) {
      const path = findPathForWord(game.grid, pick);
      for (const [r, c] of path) pickTile(game, r, c);
      game.feedback = '';
      game.feedbackKind = '';
    }
    game.feedback = 'Nice chain! 3 words in a row — keep it going.';
    game.feedbackKind = 'good';
    ui.renderAll();
    return;
  }
  if (shot === 'end') {
    game.phase = 'over';
    game.secondsLeft = 0;
    game.score = 860;
    game.streak = 0;
    game.bestStreak = 5;
    game.found = [
      { word: 'STONE', points: 100 }, { word: 'EARTH', points: 125 },
      { word: 'HEART', points: 150 }, { word: 'TRAIN', points: 175 },
      { word: 'NIGHT', points: 150 }, { word: 'TIGER', points: 160 },
    ];
    game.requiredStart = 'R';
    ui.renderAll();
    ui.showGameOver();
    return;
  }
  // Unknown shot: plain how-to screen.
  ui.renderAll();
  ui.showHowTo();
}
