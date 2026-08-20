// Reference-sheet content, from eclipse-automa-handoff/AI_Reference_columns.txt
// (high confidence for all prose & tables per HANDOFF.md).

// Quick Battle — X = die roll + AI FRV in the Battle + current game round.
// One row of the matching opponent's table decides the whole battle.
export const QUICK_BATTLE = {
  formula: 'X = die roll + AI FRV in the Battle + current game round',
  opponents: [
    {
      id: 'ancient1',
      label: '1 Ancient',
      rows: [
        { cmp: 'X < 8',  win: false, text: 'AI loses — all AI Ships are lost.' },
        { cmp: 'X = 8',  win: true,  text: 'AI wins — 1 most expensive Ship survives.' },
        { cmp: 'X 9–10', win: true,  text: 'AI wins — 1 least expensive Ship is lost (if >1 Ship).' },
        { cmp: 'X > 10', win: true,  text: 'AI wins — all Ships survive.' },
      ],
    },
    {
      id: 'ancient2',
      label: '2 Ancients / a Guardian',
      rows: [
        { cmp: 'X < 10',  win: false, text: 'AI loses — all AI Ships are lost. (1 Ancient is destroyed on an 8–9.)' },
        { cmp: 'X 10–11', win: true,  text: 'AI wins — 1 most expensive Ship survives.' },
        { cmp: 'X 12–13', win: true,  text: 'AI wins — 1 least expensive Ship is lost (if >1 Ship).' },
        { cmp: 'X > 13',  win: true,  text: 'AI wins — all Ships survive.' },
      ],
    },
    {
      id: 'gcds',
      label: 'the GCDS',
      rows: [
        { cmp: 'X < 12',  win: false, text: 'AI loses — all AI Ships are lost.' },
        { cmp: 'X 12–13', win: true,  text: 'AI wins — 1 least expensive Ship survives.' },
        { cmp: 'X 14–15', win: true,  text: 'AI wins — 1 most expensive Ship survives.' },
        { cmp: 'X > 15',  win: true,  text: 'AI wins — 1 least expensive Ship is lost (if >1 Ship).' },
      ],
    },
  ],
};

// Given opponent id and X, return the index of the matching row.
export function resolveBattleRow(opponentId, x) {
  const opp = QUICK_BATTLE.opponents.find((o) => o.id === opponentId);
  if (!opp) return -1;
  if (opponentId === 'ancient1') {
    if (x < 8) return 0;
    if (x === 8) return 1;
    if (x <= 10) return 2;
    return 3;
  }
  if (opponentId === 'ancient2') {
    if (x < 10) return 0;
    if (x <= 11) return 1;
    if (x <= 13) return 2;
    return 3;
  }
  // gcds
  if (x < 12) return 0;
  if (x <= 13) return 1;
  if (x <= 15) return 2;
  return 3;
}

// Static reference sections shown on the Reference tab.
export const REFERENCE_SECTIONS = [
  {
    title: 'Combat Phase',
    lines: [
      'The AI never Retreats from Battle — it always chooses to Attack.',
      'The AI always chooses the single most valuable Reputation tile, and it may store any number of them.',
      'When the AI takes Control / moves Your Population cubes, choose the cubes randomly.',
      'The AI takes Control of all Sectors that are available at this time.',
      'Against non-player opponents, do NOT resolve the Battle normally — use the Quick Battle rules (see the Battle tab).',
      'FRV = Fleet Reputation Value = combined # of Reputation tiles all Ships in one Sector are worth (may be > 5).',
    ],
  },
  {
    title: 'Upkeep Phase',
    lines: [
      'If there are available Population squares in AI-Controlled Sectors with NO enemy Ships → the AI places Population cubes in up to 2 of them.',
      'The AI does NOT handle resources (no Civilization Upkeep, no Production).',
    ],
  },
  {
    title: 'Scoring',
    lines: [
      'The AI scores everything normally, EXCEPT Tech tiles, which grant VP by the equation:',
      'VP = (# of Tech tiles) / 3, rounded up.',
    ],
  },
  {
    title: 'Population cube placement priority',
    lines: [
      '1. Colored squares  2. Gray squares  3. Orbitals  4. The track with the most cubes  5. Materials  6. Money',
    ],
  },
  {
    title: 'Population cube removal (from gray squares / Orbitals)',
    lines: [
      '1. The track with the fewest cubes  2. Science  3. Money',
    ],
  },
  {
    title: 'Basics',
    lines: [
      '“Restrictions” (red) MUST be true for the AI to proceed.',
      '“Priority lists” (purple) are in descending order of importance — follow them until only one outcome remains.',
      'When the outcome still isn’t unambiguous, roll the die to choose randomly among the tied options.',
      'The AI disregards many basic rules, but any rule not explicitly bypassed still applies as for a human player.',
    ],
  },
  {
    title: 'Setup',
    lines: [
      'Set up as a normal 2-player game. Do NOT use the Warp Portals module.',
      'Give the Start Player tile to the AI. Give the AI a Species tray but NOT a Species board (keep Influence discs in the tray).',
      'You play as Terrans (the AI is untested against Alien species).',
      'Cardinal directions: South = towards You (from the Center Sector), North = away from You.',
      'Place Your Starting Sector in the southmost Starting Zone; the AI Starting Sector (Terran side up) in the northmost Starting Zone.',
      'The AI does NOT track resources but DOES use Population cubes normally (no Colony Ships needed). Keep the Storage markers available — they’re used for other purposes.',
      'Drive setup: place a “Nuclear Drive” Ship Part in the blue DRIVE slot; a Damage cube in each of the three green Mk.1 slots. All Ship types share the same Drive (add its Initiative bonus to every blueprint).',
    ],
  },
];

// The one deliberate gap (see HANDOFF.md "Known gap"): the ship-blueprint
// upgrade tree is a boxes-and-arrows diagram that didn't extract as text.
export const BLUEPRINT_GAP = {
  intro: 'The AI’s ship blueprints and their Mk.1→Mk.5 upgrade tree are printed on the back of the AI rule sheet as boxes-and-arrows diagrams (per ship type). The arrow topology did NOT survive text extraction, so it is intentionally not encoded here — inferring it risks wrong branches.',
  whatWeKnow: [
    'Ship types with blueprint trees: Interceptor, Cruiser, Dreadnought.',
    'Starbase reuses the Cruiser blueprint (per the Basics/blueprint note).',
    'Upgrades follow blue arrows when present; otherwise roll the die and follow the numbered black arrows (die ranges seen in extraction: 1–2 / 3–4 / 5–6, and 1–3 / 4–6).',
    'Levels range Mk.1 through Mk.5 (Dreadnought reaches Mk.5; Interceptor/Cruiser seen up to Mk.4).',
  ],
  todo: 'Recommended: screenshot the blueprint region of Eclipse_2nd_AI_Reference.pdf (bottom of page 1) and either embed it as an image here, or hand-transcribe the arrow tree into a data structure. Do not have it inferred from the scrambled text.',
};
