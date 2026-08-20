// Shared reactive game state (Svelte 5 runes).
// Draw-stack mechanics per the Action Phase reference: each round build a
// facedown stack Phase I (top) → II → III (bottom), randomizing each phase
// separately, then draw across Turns 1–6.

import { CARDS } from './cards.js';

const PHASE_CARDS = {
  1: CARDS.filter((c) => c.phase === 1).map((c) => c.id), // EXP, RES
  2: CARDS.filter((c) => c.phase === 2).map((c) => c.id), // UPG, BUI
  3: CARDS.filter((c) => c.phase === 3).map((c) => c.id), // MOV, INF
};

function shuffled(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Top of stack = drawn first (Turn 1). Phase I on top, Phase III at the bottom.
function buildStack() {
  return [...shuffled(PHASE_CARDS[1]), ...shuffled(PHASE_CARDS[2]), ...shuffled(PHASE_CARDS[3])];
}

export function threshold(turn) {
  return turn === 4 ? 3 : turn === 5 ? 6 : turn === 6 ? 9 : null;
}

function initial() {
  return {
    round: 1,
    turn: 1, // 1..7
    stack: buildStack(),
    drawnLog: [], // { turn, id }
    moneyMarker: false,
    materialsMarker: false,
    resolved: false, // current turn's action recorded (drawn / skipped)
  };
}

export const game = $state(initial());

export function startRound(roundNum) {
  game.round = roundNum;
  game.turn = 1;
  game.stack = buildStack();
  game.drawnLog = [];
  game.resolved = false;
}

export function resetGame() {
  Object.assign(game, initial());
}

export function advanceTurn() {
  if (game.turn < 7) {
    game.turn += 1;
    game.resolved = false;
  }
}

export function drawCard() {
  if (game.stack.length === 0) return null;
  const id = game.stack.shift();
  game.drawnLog.push({ turn: game.turn, id });
  game.resolved = true;
  return id;
}

export function skipTurn() {
  game.resolved = true;
}

// Turn 7: AI passes; the only effect is setting the Money Storage marker.
export function resolveTurn7(aiPassedFirst) {
  game.moneyMarker = aiPassedFirst;
  game.resolved = true;
}

export function lastDrawThisTurn() {
  const last = game.drawnLog[game.drawnLog.length - 1];
  return last && last.turn === game.turn ? last.id : null;
}
