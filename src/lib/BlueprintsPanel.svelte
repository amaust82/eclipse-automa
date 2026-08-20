<script>
  import { BLUEPRINT_GAP } from './reference.js';
</script>

<div class="card">
  <h2>Ship Blueprints & Upgrade Tree</h2>
  <div class="gap-banner">⚑ Intentionally not fully encoded — see below</div>
  <p class="muted">{BLUEPRINT_GAP.intro}</p>

  <div class="section-label" style="margin-top:14px;">What we do know</div>
  <ul>{#each BLUEPRINT_GAP.whatWeKnow as w}<li>{w}</li>{/each}</ul>

  <div class="section-label" style="margin-top:14px;">To finish this</div>
  <p class="muted">{BLUEPRINT_GAP.todo}</p>

  <p class="muted" style="margin-top:14px;">
    Until then, use the blueprint diagrams printed on the back of your physical AI rule sheet when resolving an
    Upgrade (UPG) card.
  </p>
</div>

<style>
  .gap-banner {
    display: inline-block; font-size: 12px; font-weight: 700; color: var(--warn);
    background: rgba(244, 184, 96, 0.1); border: 1px solid rgba(244, 184, 96, 0.35);
    border-radius: 6px; padding: 5px 10px; margin-bottom: 10px;
  }
  ul { margin: 4px 0; padding-left: 18px; }
  li { margin: 5px 0; font-size: 13.5px; line-height: 1.55; }
</style>
