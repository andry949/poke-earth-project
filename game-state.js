
export function createGameState() {
  return {
    player: {
      name: "Allenatore",
      position: {
        x: 0,
        y: 0,
        z: 12
      },
      direction: "south"
    },

    region: "kanto",
    location: "palmi",

    party: [],
    inventory: {},

    progress: {
      discoveredLocations: ["palmi"],
      completedMissions: [],
      obtainedBadges: []
    },

    settings: {
      view: "third-person",
      language: "it"
    }
  };
}

export function changeLocation(state, locationId) {
  return {
    ...state,
    location: locationId,
    progress: {
      ...state.progress,
      discoveredLocations: [
        ...new Set([
          ...state.progress.discoveredLocations,
          locationId
        ])
      ]
    }
  };
}

export function addCreature(state, creature) {
  return {
    ...state,
    party: [...state.party, creature]
  };
}

export function setView(state, view) {
  if (!["classic", "third-person"].includes(view)) {
    return state;
  }

  return {
    ...state,
    settings: {
      ...state.settings,
      view
    }
  };
}

export function addItem(state, itemId, quantity = 1) {
  return {
    ...state,
    inventory: {
      ...state.inventory,
      [itemId]: (state.inventory[itemId] || 0) + quantity
    }
  };
}
