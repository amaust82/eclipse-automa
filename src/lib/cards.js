// AI Action cards + Reaction card, reconstructed from the fan-made
// "Playing against the AI" reference sheet + 7 AI cards.
//
// Source: eclipse-automa-handoff/AI_Cards_columns.txt (column-aware extraction).
// Content model — each card `body` is an array of blocks:
//   { t:'step',  n, text }        numbered step
//   { t:'p',     text }           plain paragraph
//   { t:'cond',  text }           an IF / → conditional line
//   { t:'restrict', items:[...] } red "Restriction" list (MUST be true)
//   { t:'priority', items:[...] } purple ordered "Priority" list (top = most important)
//   { t:'table', head:[a,b], rows:[[k,v]...] }
//   { t:'formula', text }
//   { t:'note',  text }           small caveat / footnote
//
// Blocks flagged `verify:true` came through the extraction ambiguously —
// confirm against the printed card. See the "Known gap" note in HANDOFF.md.

export const CARDS = [
  {
    id: 'EXP',
    phase: 1,
    name: 'Explore',
    abbr: 'EXP',
    summary: 'Explore a new Zone, place a Sector, take control if it has a Planet/Structure.',
    body: [
      { t: 'step', n: 1, text: 'Choose an empty Zone:' },
      { t: 'priority', items: [
        'Southmost Inner / Middle ring',
        'Northmost Outer ring',
        'Randomize',
      ] },
      { t: 'cond', text: 'IF exploration is not possible → Shuffle the stack of AI Action cards (NOT including discarded cards), draw another card and resolve that card instead of this one. If the “INF” card is drawn, return it to the stack and draw again. After that card has been resolved, shuffle it back into the stack of unresolved AI Action cards.' },
      { t: 'step', n: 2, text: 'Draw a Sector and place it into the chosen Zone, its Sector-number corner pointing east.' },
      { t: 'cond', text: 'IF this does NOT make a Wormhole connection → Rotate the tile until a connection is made.' },
      { t: 'cond', text: 'IF this Zone is East of the Center Sector → Rotate the tile clockwise. Otherwise → Rotate it counterclockwise.' },
      { t: 'step', n: 3, text: 'The AI takes the Discovery tile, if possible.' },
      { t: 'step', n: 4, text: 'IF the Sector has at least one Planet or Structure → The AI takes Control of the Sector, if possible. If it takes Control, it also places Population cubes in all available Population squares in it.' },
    ],
  },

  {
    id: 'RES',
    phase: 1,
    name: 'Research',
    abbr: 'RES',
    summary: 'Roll for Science, buy up to two Tech tiles; place Orbital/Monolith techs.',
    body: [
      { t: 'step', n: 1, text: 'Roll the die and calculate X:' },
      { t: 'formula', text: 'X = die roll + AI’s Science production' },
      { t: 'step', n: 2, text: 'The AI buys a Tech tile using X as Science:' },
      { t: 'cond', text: 'IF the die roll (without modifiers) was 3–6 → 1a. Highest printed cost the AI can afford.  Otherwise → 1b. Lowest printed cost.' },
      { t: 'priority', verify: true, items: [
        '[category 1 — unclear in extraction, verify on printed card]',
        'Rare', 'Military', 'Grid', 'Nano',
      ] },
      { t: 'note', text: 'No discounts — the AI always pays the full cost. No duplicates. If the AI can’t afford any new Tech, this card has no effect.' },
      { t: 'step', n: 3, text: 'If the AI has enough Science (X) left after step 2, it buys another Tech tile (same priorities as above).' },
      { t: 'step', n: 4, text: 'Placed structures from Tech:' },
      { t: 'cond', text: 'IF the AI bought the “Orbital” Tech → Place an Orbital into three different AI-Controlled Sectors that are farthest north.' },
      { t: 'cond', text: 'IF the AI bought the “Monolith” Tech → Place a Monolith into the northmost AI-Controlled Sector.' },
      { t: 'step', n: 5, text: 'The following Tech tiles are used normally by the AI — place them next to the other AI components:' },
      { t: 'p', text: '“Neutron Absorber”, “Metasynthesis”, “Neutron Bombs”, “Advanced Mining”, “Advanced Economy”, “Advanced Labs”.' },
      { t: 'note', text: 'All other tiles are used ONLY for end-game scoring.' },
    ],
  },

  {
    id: 'UPG',
    phase: 2,
    name: 'Upgrade',
    abbr: 'UPG',
    summary: 'Advance ship blueprints along the upgrade tree; swap the Drive when maxed.',
    body: [
      { t: 'p', text: 'AI Ships are upgraded by moving the Damage cubes on the AI rule sheet from one blueprint to another of the next higher level (Mk.1 → Mk.2 → Mk.3 → …).' },
      { t: 'p', text: 'When a Ship type is upgraded: if a blue arrow leads out of the current blueprint, the next blueprint is the one the arrow points to. If there is no blue arrow, roll the die and follow the small numbered black arrows.' },
      { t: 'note', text: '↑ The blueprint upgrade tree lives on the printed AI rule sheet (boxes & arrows per ship type). Keep it in front of you — see the Blueprints tab for what is/isn’t captured here.' },
      { t: 'cond', text: 'IF this is the first upgrade in the game → Upgrade ALL Ships from “Mk.1” to “Mk.2”.' },
      { t: 'cond', text: 'IF all Ships are “Mk.3” or higher AND the “Nuclear Drive” is still in use → Replace the “Nuclear Drive” Ship Part on the AI rule sheet with a “Fusion Drive” Ship Part.' },
      { t: 'cond', text: 'Otherwise → Upgrade one random Ship to the next higher level.' },
      { t: 'cond', text: 'OR, if all Ships are fully upgraded → Replace the “Fusion Drive” Ship Part with a “Tachyon Drive” Ship Part.' },
      { t: 'cond', text: 'OR, if that has already been done → this card has no effect.' },
    ],
  },

  {
    id: 'BUI',
    phase: 2,
    name: 'Build',
    abbr: 'BUI',
    summary: 'Pick a target sector, roll for Materials, place ships from the build table.',
    body: [
      { t: 'step', n: 1, text: 'Determine the (AI-Controlled) TARGET SECTOR — an Outer Sector ONLY if You have Ships adjacent to it:' },
      { t: 'priority', items: [
        'Your FRV > AI FRV',
        'Lowest AI FRV',
        'Most Population squares',
        'Southmost',
      ] },
      { t: 'step', n: 2, text: 'Roll the die and calculate X:' },
      { t: 'formula', text: 'X = die roll + AI’s Materials production' },
      { t: 'step', n: 3, text: 'Use X and this table to determine which AI Ships are placed into the Target Sector:' },
      { t: 'table', verify: true, head: ['X', 'Ships placed'], rows: [
        ['< 7', 'Interceptor'],
        ['7–8', 'Cruiser'],
        ['9', 'Interceptor & Interceptor'],
        ['10', 'Cruiser & Interceptor'],
        ['11–12', 'Dreadnought* & Interceptor'],
        ['13–14', 'Cruiser & Cruiser'],
        ['15–16', 'Dreadnought* & Interceptor'],
        ['> 16', 'Dreadnought* & Cruiser'],
      ] },
      { t: 'cond', text: 'IF the Materials Storage marker is on the AI rule sheet → Go one row further down the table.' },
      { t: 'note', text: '* If a Dreadnought can’t be placed, first replace the northmost Dreadnought in an AI-Controlled Sector with a Starbase, AND then place an Interceptor.' },
      { t: 'step', n: 4, text: 'Materials Storage marker:' },
      { t: 'cond', text: 'IF the die roll (without modifiers) was 1–3 → Place (or keep) the Materials Storage marker on the AI rule sheet. Otherwise → Remove (or don’t place) the marker.' },
    ],
  },

  {
    id: 'MOV',
    phase: 3,
    name: 'Move',
    abbr: 'MOV',
    summary: 'Move up to 3 ships from a source sector to a prioritized target. Passes in rounds 1–2.',
    body: [
      { t: 'cond', text: 'IF this is the 1st or 2nd game round → Do NOT resolve this card. The AI Passes instead.' },
      { t: 'step', n: 1, text: 'Determine the SOURCE SECTOR.' },
      { t: 'restrict', items: [
        'NO enemy Ships',
        'At least 2 AI Ships',
        'NOT the Center Sector, and NOT a Sector with a Monolith',
      ] },
      { t: 'priority', items: [
        'Sector with the highest AI FRV',
        'Southmost',
      ] },
      { t: 'note', text: 'If there are no eligible Source Sectors, this card has no effect.' },
      { t: 'step', n: 2, text: 'Determine the Ships to move: up to the 3 most expensive Ships in the Source Sector. Calculate their combined FRV — this is the “Move FRV”.' },
      { t: 'step', n: 3, text: 'Determine the TARGET SECTOR and move the Ships.' },
      { t: 'restrict', items: [
        'Reachable',
        'At least one Planet or Structure',
      ] },
      { t: 'priority', items: [
        'AI-Controlled Sector where Your FRV > AI FRV',
        'IF “Move FRV” ≥ 4 AND the round is 5–8 → the GCDS Sector',
        'Roll the die: 1–4 → Sector with a Guardian or Ancient · 5–6 → Sector with NO non-player Ships',
        'Sector NOT Controlled by the AI where “Move FRV” ≥ Your FRV (which can be zero)',
        'Most Population squares',
        'Southmost',
      ] },
    ],
  },

  {
    id: 'INF',
    phase: 3,
    name: 'Populate',
    abbr: 'INF',
    summary: 'Place up to 2 Population cubes where You have ships; otherwise re-resolve a past card.',
    body: [
      { t: 'cond', text: 'IF there are available Population squares in AI-Controlled Sectors that contain Your Ships → The AI places up to 2 Population cubes in available squares, prioritizing Sectors where You have Ships.' },
      { t: 'p', text: 'Otherwise:' },
      { t: 'cond', text: 'On rounds 1–4 → Find the “EXP” AI Action card in the discard pile and resolve it again.' },
      { t: 'cond', text: 'On rounds 5–8 → Resolve the “RES”, “UPG”, or “BUI” card again — choose randomly from among those already resolved and discarded.' },
      { t: 'note', text: 'If none of these cards can be found in the AI Action discard pile, this card has no effect.' },
    ],
  },
];

export const REACTION = {
  id: 'REACT',
  name: 'Reaction',
  abbr: 'REACT',
  summary: 'After the AI has Passed: resolve once per AI sector you moved into, in ascending Sector-# order.',
  body: [
    { t: 'p', text: 'Resolve these steps separately for each AI-Controlled Sector You moved into, in ascending Sector-# order:' },
    { t: 'step', n: 1, text: 'Roll the die. IF the Materials Storage marker is on the AI rule sheet → Add 1 to the roll.' },
    { t: 'step', n: 2, text: 'Use the result and this table:' },
    { t: 'table', head: ['Roll', 'AI reaction'], rows: [
      ['1–2', 'The AI does nothing'],
      ['3–4', 'A “MOV”-Reaction (see below)'],
      ['5–6', 'A “BUI”-Reaction: place an AI Interceptor into the Sector. If the Materials marker is present, remove it.'],
      ['7', 'A “BUI”-Reaction: place an AI Cruiser into the Sector. If the Materials marker is present, remove it.'],
    ] },
    { t: 'p', text: '“MOV”-Reaction — move one AI Ship into the Sector:' },
    { t: 'restrict', items: [
      'From a Sector with NO enemy Ships',
      'From a Sector with at least 2 AI Ships',
    ] },
    { t: 'priority', items: [
      'The most expensive Ship that can reach the Sector',
      'Northmost',
      'Randomize',
    ] },
  ],
};

// Convenience lookup by id.
export const CARD_BY_ID = Object.fromEntries(
  [...CARDS, REACTION].map((c) => [c.id, c])
);
