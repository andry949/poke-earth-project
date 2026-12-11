import { CREATURES } from "../data/creatures.js";

export function getWildCreature() {
  const index = Math.floor(Math.random() * CREATURES.length);
  const original = CREATURES[index];

  return {
    ...original,
    level: 2 + Math.floor(Math.random() * 4),
    hp: original.baseStats.hp,
    maxHp: original.baseStats.hp
  };
}
