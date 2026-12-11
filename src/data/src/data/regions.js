
export const REGIONS = {
  kanto: {
    id: "kanto",
    name: "Kanto",
    startingLocation: "palmi",
    locations: {
      palmi: {
        id: "palmi",
        name: "Palmi",
        type: "town",
        description: "Prima area esplorabile di Pokémon Earth.",
        map: "palmi",
        connections: ["route01"],
        pointsOfInterest: [
          { id: "pokemon-center", type: "pokemon-center" },
          { id: "gym", type: "gym" },
          { id: "shop", type: "shop" }
        ]
      },
      route01: {
        id: "route01",
        name: "Percorso 1",
        type: "route",
        description: "Percorso di collegamento da sviluppare.",
        connections: ["palmi"],
        wildEncounters: []
      }
    }
  },

  johto: {
    id: "johto",
    name: "Johto",
    startingLocation: null,
    locations: {}
  }
};

export const GAME_CONFIG = {
  defaultRegion: "kanto",
  defaultLocation: "palmi",
  availableViews: ["classic", "third-person"],
  language: "it"
};
