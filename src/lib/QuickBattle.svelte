<script>
  import { game } from './game.svelte.js';
  import { QUICK_BATTLE, resolveBattleRow } from './reference.js';

  let opponentId = $state('ancient1');
  let die = $state(4);
  let frv = $state(0);
  let round = $state(game.round);
  let result = $state(null); // { x, rowIndex }

  const opponent = $derived(QUICK_BATTLE.opponents.find((o) => o.id === opponentId));

  function rollDie() { die = 1 + Math.floor(Math.random() * 6); }

  function compute() {
    const x = Number(die) + Number(frv) + Number(round);
    result = { x, rowIndex: resolveBattleRow(opponentId, x) };
  }

  // recompute-invalidate when inputs change
  $effect(() => { opponentId; die; frv; round; result = null; });
</script>

<div class="card">
  <h2>Quick Battle Calculator</h2>
  <p class="muted">
    For AI battles against non-player opponents, resolve the whole fight with one roll.
    <code>{QUICK_BATTLE.formula}</code>
  </p>

  <div class="fields">
    <div class="field">Opponent
      <select bind:value={opponentId}>
        {#each QUICK_BATTLE.opponents as o}<option value={o.id}>{o.label}</option>{/each}
      </select>
    </div>
    <div class="field">Die roll (1–6)
      <input type="number" min="1" max="6" bind:value={die} />
    </div>
    <div class="field">AI FRV in the battle
      <input type="number" min="0" bind:value={frv} />
    </div>
    <div class="field">Game round
      <input type="number" min="1" max="8" bind:value={round} />
    </div>
  </div>
  <div class="btnrow">
    <button class="ghost small" onclick={rollDie}>🎲 Roll Die</button>
    <button class="primary" onclick={compute}>Resolve Battle</button>
  </div>

  {#if result}
    {@const row = opponent.rows[result.rowIndex]}
    <div class="result" class:win={row.win} class:loss={!row.win}>
      <span class="big">X = {result.x} · {row.win ? 'AI WINS' : 'AI LOSES'}</span>
      {row.text}
    </div>
  {/if}

  <div class="section-label" style="margin-top:18px;">vs. {opponent.label}</div>
  <div class="table-wrap">
    <table>
      <tbody>
        {#each opponent.rows as r, i}
          <tr class:hi={result && result.rowIndex === i}>
            <td class="k">{r.cmp}</td>
            <td>{r.text}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
  code {
    font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12.5px;
    background: #0d1320; border: 1px solid var(--border); border-radius: 5px; padding: 2px 6px;
    display: inline-block; margin-top: 6px; color: var(--accent2);
  }
  .result {
    margin-top: 14px; padding: 14px 16px; border-radius: 8px; font-size: 14.5px; line-height: 1.6;
    background: #12233a; border: 1px solid #24446e;
  }
  .result.win { background: #142c22; border-color: #2b5a41; }
  .result.loss { background: #2e1a1a; border-color: #6e2b2b; }
  .result .big { font-size: 18px; font-weight: 800; display: block; margin-bottom: 4px; color: var(--accent2); }
  .result.loss .big { color: var(--danger); }

  .table-wrap { overflow-x: auto; }
  table { border-collapse: collapse; width: 100%; font-size: 13px; }
  td { text-align: left; padding: 6px 10px; border-bottom: 1px solid var(--border); }
  td.k { font-family: ui-monospace, Menlo, Consolas, monospace; color: var(--accent); white-space: nowrap; }
  tr.hi { background: rgba(126, 224, 184, 0.1); }
</style>
