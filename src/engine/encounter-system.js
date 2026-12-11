export function createEncounterSystem() {
  let steps = 0;

  return {
    checkEncounter() {
      steps++;

      if (steps >= 12) {
        steps = 0;

        if (Math.random() < 0.25) {
          return {
            found: true,
            message: "Una creatura selvatica è apparsa!"
          };
        }
      }

      return { found: false };
    }
  };
}
