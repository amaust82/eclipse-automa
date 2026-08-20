<script>
  import { game, startRound, resetGame } from './game.svelte.js';
  import { CARD_BY_ID } from './cards.js';
</script>

<div class="card">
  <div class="row">
    <div class="stat">
      <div class="label">Round</div>
      <div class="value">{game.round}</div>
    </div>
    <div class="stat">
      <div class="label">AI Turn</div>
      <div class="value">{game.turn} <small>of 7</small></div>
    </div>
    <div class="btnrow" style="margin-top:0;">
      <button class="ghost small" disabled={game.round <= 1} onclick={() => startRound(game.round - 1)}>◀ Prev Round</button>
      <button class="primary small" onclick={() => startRound(game.round + 1)}>Start Next Round ▶</button>
      <button class="ghost small" onclick={() => { if (confirm('Reset the whole game (round, markers, everything)?')) resetGame(); }}>Reset Game</button>
    </div>
  </div>

  <div class="phase-track">
    {#each Array(7) as _, i}
      {@const t = i + 1}
      <div class="pill" class:done={t < game.turn} class:active={t === game.turn}>Turn {t}</div>
    {/each}
  </div>

  {#if game.drawnLog.length}
    <div class="section-label" style="margin-top:16px;">Drawn this round</div>
    <div class="discard-list">
      {#each game.drawnLog as d}
        <span>T{d.turn}: {CARD_BY_ID[d.id].abbr} · {CARD_BY_ID[d.id].name}</span>
      {/each}
    </div>
  {/if}
</div>

<style>
  .phase-track { display: flex; gap: 6px; margin: 14px 0 4px; flex-wrap: wrap; }
  .discard-list { display: flex; flex-wrap: wrap; gap: 6px; font-size: 12.5px; color: var(--muted); }
  .discard-list span { background: var(--panel2); border: 1px solid var(--border); padding: 4px 8px; border-radius: 6px; }
</style>
