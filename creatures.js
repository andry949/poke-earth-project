
export const CREATURES = {
  sproutling: {
    id: "sproutling",
    name: "Sproutling",
    type: ["grass"],
    level: 5,
    baseStats: {
      hp: 45,
      attack: 49,
      defense: 49,
      speed: 45
    },
    description: "Una piccola creatura legata alla vegetazione."
  },

  embercub: {
    id: "embercub",
    name: "Embercub",
    type: ["fire"],
    level: 5,
    baseStats: {
      hp: 39,
      attack: 52,
      defense: 43,
      speed: 65
    },
    description: "Una creatura energica che ama i luoghi caldi."
  },

  aquafin: {
    id: "aquafin",
    name: "Aquafin",
    type: ["water"],
    level: 5,
    baseStats: {
      hp: 44,
      attack: 48,
      defense: 65,
      speed: 43
    },
    description: "Una creatura acquatica che vive vicino al mare."
  }
};

export const STARTER_IDS = [
  "sproutling",
  "embercub",
  "aquafin"
];
