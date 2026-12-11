import { CREATURES } from "../data/creatures.js";

const KEY = "pokemon-earth-palmi-save-v1";

export function loadState() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    console.warn("Salvataggio non disponibile", error);
  }

  return {
    started: false,
    trainer: "Allenatore",
    party: [],
    seen: [],
    caught: [],
    x: 22,
    y: 18,
    steps: 0,
    zone: "Centro di Palmi"
  };
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function startWith(state, id) {
  const creature = CREATURES.find(item => item.id === id);
  if (!creature) return state;

  return {
    ...state,
    started: true,
    party: [{
      ...creature,
      hp: creature.baseStats.hp,
      maxHp: creature.baseStats.hp
    }],
    caught: [id],
    seen: [id]
  };
}
