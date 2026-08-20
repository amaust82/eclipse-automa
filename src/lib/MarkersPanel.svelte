<script>
  import { game } from './game.svelte.js';
</script>

<div class="card">
  <div class="section-label">Persistent Markers</div>
  <div class="toggle-row">
    <label class="checkbox">
      <input type="checkbox" bind:checked={game.moneyMarker} />
      Money Storage marker is on the AI sheet
    </label>
    <span class="badge">+2 to X, Turns 4–6</span>
  </div>
  <div class="toggle-row">
    <label class="checkbox">
      <input type="checkbox" bind:checked={game.materialsMarker} />
      Materials Storage marker is on the AI sheet
    </label>
    <span class="badge">shifts Build table / +1 on Reaction roll</span>
  </div>
  <p class="muted" style="margin-top:10px;">
    These two are separate and set by different cards. The Money marker is set automatically when you resolve Turn 7,
    but you can override either box any time a card tells you to place or remove one.
  </p>
</div>

<style>
  .toggle-row {
    display: flex; align-items: center; gap: 10px; font-size: 13.5px;
    padding: 10px 0; border-top: 1px solid var(--border); margin-top: 12px; flex-wrap: wrap;
  }
  .toggle-row:first-of-type { border-top: none; margin-top: 0; }
</style>
