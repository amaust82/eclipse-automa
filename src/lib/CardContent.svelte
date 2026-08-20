<script>
  // Renders a card's `body` block array (see cards.js for the block model).
  let { body } = $props();
</script>

<div class="card-content">
  {#each body as b}
    {#if b.t === 'step'}
      <p class="step"><span class="n">{b.n}.</span> {b.text}</p>
    {:else if b.t === 'p'}
      <p class="para">{b.text}</p>
    {:else if b.t === 'cond'}
      <p class="cond">{b.text}</p>
    {:else if b.t === 'formula'}
      <p class="formula">{b.text}</p>
    {:else if b.t === 'note'}
      <p class="note">{b.text}</p>
    {:else if b.t === 'restrict'}
      <div class="block restrict">
        <span class="tag">Restriction — all must be true</span>
        <ul>{#each b.items as it}<li>{it}</li>{/each}</ul>
      </div>
    {:else if b.t === 'priority'}
      <div class="block priority">
        <span class="tag">Priority — top wins {#if b.verify}<em class="verify">· verify on card</em>{/if}</span>
        <ol>{#each b.items as it}<li>{it}</li>{/each}</ol>
      </div>
    {:else if b.t === 'table'}
      <div class="table-wrap">
        {#if b.verify}<span class="verify">⚑ verify this table against the printed card</span>{/if}
        <table>
          <thead><tr>{#each b.head as h}<th>{h}</th>{/each}</tr></thead>
          <tbody>
            {#each b.rows as r}<tr><td class="k">{r[0]}</td><td>{r[1]}</td></tr>{/each}
          </tbody>
        </table>
      </div>
    {/if}
  {/each}
</div>

<style>
  .card-content { font-size: 14px; line-height: 1.6; }
  p { margin: 8px 0; }
  .step .n { color: var(--accent); font-weight: 700; margin-right: 4px; }
  .para { color: var(--text); }
  .cond {
    color: var(--text);
    border-left: 2px solid var(--accent);
    padding-left: 10px;
    margin-left: 2px;
  }
  .formula {
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    background: #0d1320;
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 8px 10px;
    font-size: 13px;
    color: var(--accent2);
  }
  .note { color: var(--muted); font-size: 12.5px; font-style: italic; }

  .block { border-radius: 8px; padding: 8px 12px; margin: 10px 0; }
  .block .tag {
    display: inline-block; font-size: 10.5px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;
  }
  .restrict { background: rgba(242, 139, 130, 0.08); border: 1px solid rgba(242, 139, 130, 0.3); }
  .restrict .tag { color: var(--danger); }
  .priority { background: rgba(201, 168, 254, 0.07); border: 1px solid rgba(201, 168, 254, 0.28); }
  .priority .tag { color: var(--purple); }
  ul, ol { margin: 4px 0 2px; padding-left: 20px; }
  li { margin: 2px 0; }

  .table-wrap { margin: 10px 0; overflow-x: auto; }
  table { border-collapse: collapse; width: 100%; font-size: 13px; }
  th, td { text-align: left; padding: 5px 10px; border-bottom: 1px solid var(--border); }
  th { color: var(--muted); font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; }
  td.k { font-family: ui-monospace, Menlo, Consolas, monospace; color: var(--accent); white-space: nowrap; }

  .verify { color: var(--warn); font-size: 11.5px; font-style: normal; font-weight: 600; }
</style>
