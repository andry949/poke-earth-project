export function calculateDamage(attacker, defender, power) {
  const attack = attacker.baseStats.attack;
  const defense = defender.baseStats.defense;

  return Math.max(
    1,
    Math.floor((power * attack / Math.max(1, defense)) / 5)
  );
}
