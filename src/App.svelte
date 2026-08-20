<script>
  import TurnTracker from './lib/TurnTracker.svelte';
  import DrawPanel from './lib/DrawPanel.svelte';
  import MarkersPanel from './lib/MarkersPanel.svelte';
  import ReactionRoller from './lib/ReactionRoller.svelte';
  import QuickBattle from './lib/QuickBattle.svelte';
  import ReferencePanel from './lib/ReferencePanel.svelte';
  import BlueprintsPanel from './lib/BlueprintsPanel.svelte';

  const tabs = [
    { id: 'play', label: 'Play' },
    { id: 'battle', label: 'Quick Battle' },
    { id: 'reference', label: 'Reference' },
    { id: 'blueprints', label: 'Blueprints' },
  ];
  let active = $state('play');
</script>

<div class="wrap">
  <h1>Eclipse: Second Dawn — AI Automa Companion</h1>
  <p class="sub">
    A companion tracker for the community “Playing against the AI” solo variant. It manages the round/turn flow,
    the 6-card draw stack, the threshold rolls, the two storage markers, reactions, and quick battles — and shows
    the full resolution text for whatever card comes up.
  </p>

  <nav class="tabs">
    {#each tabs as t}
      <button class="tab" class:active={active === t.id} onclick={() => (active = t.id)}>{t.label}</button>
    {/each}
  </nav>

  {#if active === 'play'}
    <TurnTracker />
    <DrawPanel />
    <MarkersPanel />
    <ReactionRoller />
  {:else if active === 'battle'}
    <QuickBattle />
  {:else if active === 'reference'}
    <ReferencePanel />
  {:else if active === 'blueprints'}
    <BlueprintsPanel />
  {/if}

  <div class="footer-note">
    Card text here is reconstructed from a fan-made reference sheet via text extraction. It’s a convenience —
    if anything looks off (blocks flagged “verify”, or the Blueprints gap), defer to your printed AI cards and rule
    sheet. This tool doesn’t track the AI’s resources, board state, or ship positions.
  </div>
</div>

<style>
  .tabs { display: flex; gap: 6px; margin-bottom: 16px; flex-wrap: wrap; }
  .tab {
    padding: 8px 14px; font-size: 13.5px; font-weight: 600;
    background: var(--panel); border: 1px solid var(--border); color: var(--muted);
  }
  .tab.active { color: var(--text); border-color: var(--accent); background: #1b2a4a; }
</style>
