<script>
  import { game, threshold, advanceTurn, drawCard, skipTurn, resolveTurn7, lastDrawThisTurn } from './game.svelte.js';
  import { CARD_BY_ID } from './cards.js';
  import CardContent from './CardContent.svelte';

  // Turn 4–6 conditional-draw inputs
  let die = $state(4);
  let money = $state(0);
  let sectors = $state(0);
  let computed = $state(null); // { x, pass } once "Compute X" is pressed

  // Turn 7
  let passFirst = $state(null); // 'yes' | 'no'

  const thr = $derived(threshold(game.turn));
  const drawnId = $derived(lastDrawThisTurn());
  const drawnCard = $derived(drawnId ? CARD_BY_ID[drawnId] : null);

  function rollDie() { die = 1 + Math.floor(Math.random() * 6); }

  function computeX() {
    const bonus = game.moneyMarker ? 2 : 0;
    const x = Number(die) + Number(money) - Number(sectors) + bonus;
    computed = { x, pass: x > thr };
  }

  function doDraw() { drawCard(); computed = null; }
  function doSkip() { skipTurn(); }
  function next() { computed = null; passFirst = null; advanceTurn(); }
  function doTurn7() { if (passFirst) resolveTurn7(passFirst === 'yes'); }

  // reset per-turn local inputs whenever the turn changes
  $effect(() => {
    game.turn; // track
    computed = null;
    passFirst = null;
  });
</script>

<div class="card">
  {#if game.turn <= 3}
    <div class="step-title">Turn {game.turn} — Automatic Draw</div>
    <p class="muted">Turns 1–3 always draw the next card off the stack — no roll needed.</p>
    <div class="btnrow">
      <button class="primary" disabled={game.resolved || game.stack.length === 0} onclick={doDraw}>Draw Card</button>
      <button class="ghost" disabled={!game.resolved} onclick={next}>Next Turn ▶</button>
    </div>

  {:else if game.turn <= 6}
    <div class="step-title">Turn {game.turn} — Conditional Draw</div>
    <p class="muted">
      X = die roll + AI Money income − # of AI-controlled sectors{#if game.moneyMarker} + 2 (Money marker){/if}.
      If X &gt; {thr}, draw a card; otherwise the AI’s turn is skipped.
    </p>
    <div class="fields">
      <div class="field">Die roll (1–6)
        <input type="number" min="1" max="6" bind:value={die} />
      </div>
      <div class="field">AI Money income
        <input type="number" min="0" bind:value={money} />
      </div>
      <div class="field"># AI-controlled sectors
        <input type="number" min="0" bind:value={sectors} />
      </div>
    </div>
    <div class="btnrow">
      <button class="ghost small" onclick={rollDie}>🎲 Roll Die</button>
      <button class="primary" disabled={game.resolved} onclick={computeX}>Compute X</button>
    </div>

    {#if computed && !game.resolved}
      <div class="result" class:drawn={computed.pass} class:skip={!computed.pass}>
        <span class="big">X = {computed.x} {computed.pass ? '>' : '≤'} {thr}</span>
        {computed.pass ? 'Threshold cleared — draw a card.' : 'Threshold not met — this turn is skipped, no card drawn.'}
      </div>
      <div class="btnrow">
        {#if computed.pass}
          <button class="primary" disabled={game.stack.length === 0} onclick={doDraw}>Draw Card</button>
        {:else}
          <button class="ghost" onclick={doSkip}>No Draw — Skip Turn</button>
        {/if}
      </div>
    {/if}

    {#if game.resolved && !drawnCard}
      <div class="result skip"><span class="big">Turn skipped</span>No card drawn this turn.</div>
    {/if}

    <div class="btnrow" style="margin-top:10px;">
      <button class="ghost" disabled={!game.resolved} onclick={next}>Next Turn ▶</button>
    </div>

  {:else}
    <div class="step-title">Turn 7 — AI Passes</div>
    <p class="muted">The AI always Passes on Turn 7 (the 6-card stack only covers Turns 1–6). This step only sets the Money Storage marker for next round.</p>
    <p class="muted" style="margin-top:8px;">Did the AI pass <strong>before</strong> you did this round?</p>
    <div class="radio-group">
      <label><input type="radio" name="passFirst" value="yes" bind:group={passFirst} /> Yes, AI passed first</label>
      <label><input type="radio" name="passFirst" value="no" bind:group={passFirst} /> No, I passed first</label>
    </div>
    <div class="btnrow">
      <button class="primary" disabled={!passFirst} onclick={doTurn7}>Resolve Turn 7</button>
    </div>
    {#if game.resolved}
      <div class="result drawn">
        <span class="big">AI Passes.</span>
        Money Storage marker {game.moneyMarker ? 'PLACED / KEPT — adds +2 to X on Turns 4–6 next round.' : 'REMOVED — no bonus next round.'}
      </div>
    {/if}
  {/if}

  {#if drawnCard}
    <div class="drawn-card">
      <div class="drawn-head">
        <span class="abbr">{drawnCard.abbr}</span>
        <div>
          <div class="drawn-name">{drawnCard.name} <span class="phase-tag">Phase {drawnCard.phase}</span></div>
          <div class="drawn-summary">{drawnCard.summary}</div>
        </div>
      </div>
      <CardContent body={drawnCard.body} />
    </div>
  {/if}
</div>

<style>
  .step-title { font-size: 15px; font-weight: 700; margin-bottom: 6px; }
  .radio-group { display: flex; gap: 14px; margin: 10px 0; flex-wrap: wrap; }
  .radio-group label { display: flex; align-items: center; gap: 6px; font-size: 13.5px; cursor: pointer; }

  .result {
    margin-top: 14px; padding: 14px 16px; border-radius: 8px;
    background: #12233a; border: 1px solid #24446e; font-size: 14.5px; line-height: 1.6;
  }
  .result.drawn { background: #142c22; border-color: #2b5a41; }
  .result.skip { background: #2a2417; border-color: #5a4a2b; }
  .result .big { font-size: 18px; font-weight: 800; display: block; margin-bottom: 4px; color: var(--accent2); }
  .result.skip .big { color: var(--warn); }

  .drawn-card { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border); }
  .drawn-head { display: flex; gap: 12px; align-items: flex-start; margin-bottom: 10px; }
  .abbr {
    flex: none; font-weight: 800; font-size: 14px; letter-spacing: 0.5px;
    background: linear-gradient(180deg, #3b6fe0, #2f5bd0); color: #fff;
    padding: 8px 10px; border-radius: 8px; min-width: 54px; text-align: center;
  }
  .drawn-name { font-size: 16px; font-weight: 700; }
  .phase-tag { font-size: 11px; color: var(--muted); font-weight: 600; margin-left: 6px; }
  .drawn-summary { font-size: 12.5px; color: var(--muted); margin-top: 2px; }
</style>
