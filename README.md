# Eclipse: Second Dawn — AI Automa Companion

A single-page companion app for the fan-made **"Playing against the AI"** solo variant of
*Eclipse: Second Dawn for the Galaxy* (the well-regarded BGG community bot). Built with
**Svelte 5 + Vite**.

It manages the fiddly bookkeeping so you can focus on the board:

- **Round / turn flow** — 7 AI turns per round, phase pills, drawn-card log.
- **6-card draw stack** — built Phase I → II → III (each phase shuffled separately), drawn
  across Turns 1–6, exactly per the Action Phase reference.
- **Turn 4–6 conditional draw** — computes `X = die + AI Money income − AI-controlled sectors
  (+2 if the Money marker is present)` against the 3 / 6 / 9 thresholds.
- **Turn 7** — AI passes; sets the Money Storage marker for next round.
- **Full card resolution text** — drawing a card shows the reconstructed rules text for that
  card (EXP / RES / UPG / BUI / MOV / INF), with the game's *Restriction* (red) and *Priority*
  (purple) conventions color-coded.
- **AI Reaction roller** — for after the AI has passed (1–2 nothing / 3–4 MOV / 5–6 Interceptor /
  7 Cruiser, +1 if the Materials marker is present), with the full Reaction card text.
- **Quick Battle calculator** — `X = die + AI FRV + game round`, resolving the whole battle
  against 1 Ancient / 2 Ancients-or-Guardian / the GCDS in one roll.
- **Reference tab** — Combat, Upkeep, Scoring, Population priorities, Basics, Setup.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
```

## Project layout

```
src/
  App.svelte              tab shell (Play / Quick Battle / Reference / Blueprints)
  app.css                 global dark theme
  lib/
    game.svelte.js        shared reactive game state (runes) + draw-stack mechanics
    cards.js              the 6 AI Action cards + Reaction card (structured block model)
    reference.js          Quick Battle table + reference-sheet prose + blueprint gap
    CardContent.svelte    renders a card body (steps, conditionals, restriction/priority, tables)
    TurnTracker.svelte    round/turn header, phase pills, drawn log
    DrawPanel.svelte      per-turn draw logic; shows resolved card text
    MarkersPanel.svelte   Money / Materials storage marker toggles
    ReactionRoller.svelte AI reaction roll
    QuickBattle.svelte    quick battle calculator
    ReferencePanel.svelte reference prose
    BlueprintsPanel.svelte the blueprint-tree gap note
```

## Provenance & caveats

Card and reference text is **reconstructed from a column-aware text extraction** of the two
source PDFs (`Eclipse_2nd_AI_Cards.pdf`, `Eclipse_2nd_AI_Reference.pdf`). It's a convenience
layer — the printed cards remain the source of truth. Two spots are explicitly flagged:

1. **Blocks marked "verify"** (`verify: true` in `cards.js`) came through the extraction
   ambiguously — the RES tech-category priority's top entry, and the BUI build table. The app
   surfaces a ⚑ marker on these; confirm them against your printed cards.
2. **Ship-blueprint upgrade tree** (see the **Blueprints** tab) — the Mk.1→Mk.5 boxes-and-arrows
   diagram on the AI rule sheet did not survive text extraction and is *intentionally not
   encoded*. Inferring the arrow topology risks wrong branches. To finish it, screenshot that
   region of the reference PDF and embed it, or hand-transcribe the tree into `reference.js`.

This tool does **not** track the AI's resources, board state, or ship positions — it manages
*which card / which outcome comes up* and the round-end bookkeeping.
