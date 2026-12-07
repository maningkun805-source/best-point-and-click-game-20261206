// Hotspots: the things in the scene that answer back when clicked.
// Each one knows where it is, where Mira stands to use it, and what it is called.
// The oil can and matches only exist once the lighthouse door stands open.
export function hotspots(state) {
  const list = [
    {
      id: 'nest', name: 'Gull\u2019s Nest', verb: state.traded ? 'Talk to' : 'Talk to',
      x: 130, y: 440, w: 160, h: 110, standX: 300, standY: 560,
      hint: 'Something glints in the twigs',
    },
    {
      id: 'door', name: 'Lighthouse Door', verb: state.doorOpen ? 'Look in' : 'Open',
      x: 930, y: 500, w: 52, h: 130, standX: 900, standY: 620,
      hint: 'Locked, with a note pinned beside it',
    },
    {
      id: 'lamp', name: 'The Great Lamp', verb: 'Look at',
      x: 905, y: 96, w: 96, h: 92, standX: 900, standY: 620,
      hint: 'Dark, high in the tower',
    },
    {
      id: 'boat', name: 'Tam\u2019s Rowboat', verb: 'Look at',
      x: 268, y: 606, w: 130, h: 56, standX: 420, standY: 640,
      hint: 'Pulled up above the tide line',
    },
  ];
  if (state.doorOpen) {
    if (!state.hasOil) {
      list.push({
        id: 'oilcan', name: 'Can of Lamp Oil', verb: 'Take',
        x: 941, y: 548, w: 20, h: 34, standX: 900, standY: 620,
        hint: 'On the keeper\u2019s shelf',
      });
    }
    if (!state.hasMatches) {
      list.push({
        id: 'matches', name: 'Box of Matches', verb: 'Take',
        x: 959, y: 556, w: 18, h: 26, standX: 900, standY: 620,
        hint: 'On the keeper\u2019s shelf', labelBelow: true,
      });
    }
  }
  return list;
}

// The hotspot under a stage point, or null. Checked topmost-first.
export function hotspotAt(state, x, y) {
  const list = hotspots(state);
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

// The label the cursor tooltip shows for a hotspot, with the selected item's verb.
export function hotspotLabel(state, h) {
  const item = state.selectedItem;
  if (item === 'key' && h.id === 'door' && !state.doorOpen) return 'Unlock the Door with the Rusty Key';
  if (item === 'button' && h.id === 'nest' && !state.traded) return 'Offer the Brass Button to the Gull';
  if (item === 'oil' && h.id === 'lamp' && !state.lampOiled) return 'Fill the Lamp with Lamp Oil';
  if (item === 'matches' && h.id === 'lamp' && state.lampOiled && !state.lampLit) return 'Light the Lamp with the Matches';
  if (item === 'letter' && h.id === 'door') return 'Slide the Letter under the Door';
  return `${h.verb} ${h.name}`;
}
