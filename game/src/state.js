// Game state: one small object holds every flag the puzzles and the gull remember.
// Nothing here is copied from another game; the story is original.
export const ITEMS = {
  letter: { id: 'letter', name: 'Sealed Letter', icon: '\u2709\uFE0F', blurb: 'Deliver to Tam, keeper of Gullrock.' },
  button: { id: 'button', name: 'Brass Button', icon: '\u{1F7E1}', blurb: 'Shiny, warm from your pocket.' },
  key: { id: 'key', name: 'Rusty Key', icon: '\u{1F511}', blurb: 'The gull kept it in her nest.' },
  oil: { id: 'oil', name: 'Lamp Oil', icon: '\u{1F6E2}\uFE0F', blurb: 'A can of whale oil, still full.' },
  matches: { id: 'matches', name: 'Box of Matches', icon: '\u{1F525}', blurb: 'Dry, thank goodness.' },
};

export function freshState() {
  return {
    // Mira's position on the 1280x720 stage, and where she is walking to.
    mira: { x: 170, y: 618, targetX: 170, targetY: 618, facing: 1, step: 0, moving: false },
    // Inventory: the two objects Mira arrives with.
    inventory: ['letter', 'button'],
    selectedItem: null,
    // What the gull and the lighthouse remember.
    metGull: false,
    traded: false,
    doorUnlocked: false,
    doorOpen: false,
    hasOil: false,
    hasMatches: false,
    lampOiled: false,
    lampLit: false,
    won: false,
    // Beam sweep angle once the lamp is lit (radians).
    beamAngle: -0.6,
    beamTime: 0,
    // Dialogue queue the player is reading through.
    dialogue: [],
    // Which hotspot the keyboard has focused (Tab cycles).
    focusedHotspot: null,
  };
}

// The one-line objective shown at the top of the screen.
export function objectiveLine(state) {
  if (state.won) return 'The light is lit. Gullrock is safe tonight.';
  if (state.lampOiled) return 'The lamp is full of oil — now it needs a flame.';
  if (state.doorOpen) return 'The keeper\u2019s stores are open. Take what the lamp needs.';
  if (state.traded) return 'The key is yours. Unlock the lighthouse door.';
  return 'Light the lamp before the supply ship reaches the rocks.';
}
