// Inventory: the strip of objects along the bottom of the screen.
// Click an object to hold it (the cursor tooltip then says what it will do);
// click it again to put it away. Five slots; empty ones show a faint outline.
import { ITEMS } from './state.js';
import { sfx } from './audio.js';

const SLOTS = 5;

export function renderInventory(state) {
  const bar = document.getElementById('inventory');
  bar.replaceChildren();
  for (let i = 0; i < SLOTS; i++) {
    const id = state.inventory[i];
    const slot = document.createElement('div');
    slot.className = 'slot' + (id ? '' : ' empty') + (id && state.selectedItem === id ? ' selected' : '');
    if (id) {
      const item = ITEMS[id];
      slot.dataset.item = id;
      slot.title = item.name;
      const icon = document.createElement('span');
      icon.className = 'icon';
      icon.textContent = item.icon;
      const name = document.createElement('span');
      name.textContent = item.name;
      slot.append(icon, name);
      slot.addEventListener('click', (ev) => {
        ev.stopPropagation();
        toggleItem(state, id);
      });
    } else {
      const icon = document.createElement('span');
      icon.className = 'icon';
      icon.textContent = '\u00B7';
      slot.append(icon);
    }
    bar.append(slot);
  }
}

export function toggleItem(state, id) {
  if (state.selectedItem === id) {
    state.selectedItem = null;
  } else {
    state.selectedItem = id;
    sfx.click();
  }
  renderInventory(state);
}

// Keyboard: number keys 1-5 select the matching slot.
export function selectSlot(state, index) {
  const id = state.inventory[index];
  if (id) toggleItem(state, id);
}
