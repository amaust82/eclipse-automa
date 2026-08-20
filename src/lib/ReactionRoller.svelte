<script>
  import { game } from './game.svelte.js';
  import { REACTION } from './cards.js';
  import CardContent from './CardContent.svelte';

  let result = $state(null); // { roll, modified, outcome, note }
  let showText = $state(false);

  function roll() {
    const r = 1 + Math.floor(Math.random() * 6);
    const modified = r + (game.materialsMarker ? 1 : 0);
    let outcome, note = '';
    if (modified <= 2) {
      outcome = 'The AI does nothing.';
    } else if (modified <= 4) {
      outcome = 'MOV-Reaction — move one AI Ship into the sector (see card text).';
    } else if (modified <= 6) {
      outcome = 'BUI-Reaction — place an AI Interceptor into the sector.';
      note = 'If the Materials Storage marker is present, remove it now.';
    } else {
      outcome = 'BUI-Reaction — place an AI Cruiser into the sector.';
      note = 'If the Materials Storage marker is present, remove it now.';
    }
    result = { roll: r, modified, outcome, note };
  }
</script>

<div class="card">
  <div class="section-label">AI Reaction Roll</div>
  <p class="muted">
    Use this after the AI has Passed and you move ships into an AI-controlled sector — resolve one per sector you
    entered, in ascending Sector-# order, after your turn.
  </p>
  <div class="btnrow">
    <button class="primary" onclick={roll}>Roll AI Reaction</button>
    <button class="ghost small" onclick={() => (showText = !showText)}>{showText ? 'Hide' : 'Show'} full card text</button>
  </div>

  {#if result}
    <div class="result drawn">
      <span class="big">Roll: {result.roll}{game.materialsMarker ? ` + 1 = ${result.modified}` : ''}</span>
      {result.outcome}
      {#if result.note}<br /><span class="muted">{result.note}</span>{/if}
    </div>
  {/if}

  {#if showText}
    <div class="react-text">
      <CardContent body={REACTION.body} />
    </div>
  {/if}
</div>

<style>
  .result {
    margin-top: 14px; padding: 14px 16px; border-radius: 8px;
    background: #142c22; border: 1px solid #2b5a41; font-size: 14.5px; line-height: 1.6;
  }
  .result .big { font-size: 18px; font-weight: 800; display: block; margin-bottom: 4px; color: var(--accent2); }
  .react-text { margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border); }
</style>
