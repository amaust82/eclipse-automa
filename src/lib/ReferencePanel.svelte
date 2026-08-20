<script>
  import { REFERENCE_SECTIONS } from './reference.js';
</script>

<div class="card">
  <h2>Reference Sheet</h2>
  <p class="muted">The prose sections of the AI reference sheet, for quick lookup during play.</p>
  {#each REFERENCE_SECTIONS as sec}
    <div class="ref-section">
      <div class="section-label">{sec.title}</div>
      <ul>{#each sec.lines as l}<li>{l}</li>{/each}</ul>
    </div>
  {/each}
</div>

<style>
  .ref-section { padding: 12px 0; border-top: 1px solid var(--border); }
  .ref-section:first-of-type { border-top: none; padding-top: 4px; }
  ul { margin: 4px 0; padding-left: 18px; }
  li { margin: 5px 0; font-size: 13.5px; line-height: 1.55; }
</style>
