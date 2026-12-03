// main.js — CHAINSPELL bootstrap: read ?shot= & ?seed=, build the game,
// mount the UI, and tell the screenshot tool when the scene is ready.
import { createGame } from './game.js';
import { mountUI, stageShot } from './ui.js';

const params = new URLSearchParams(window.location.search);
const seed = Number.parseInt(params.get('seed') ?? '7', 10) || 7;
const shot = params.get('shot');

const game = createGame(seed);
const ui = mountUI(game);

if (shot) {
  // Screenshot scene: frozen, deterministic, no ticking clock.
  stageShot(game, ui, shot, seed);
} else {
  // Normal play: the how-to-play screen opens first.
  ui.renderAll();
  ui.showHowTo();
}

// The screenshot tool waits for this flag before capturing.
window.__shotReady = true;
