export function createCameraController(camera, player) {
  let currentView = "third-person";

  return {
    setView(view) {
      if (!["classic", "third-person"].includes(view)) return;

      currentView = view;

      if (currentView === "classic") {
        camera.position.set(
          player.position.x,
          player.position.y + 18,
          player.position.z + 0.1
        );
        camera.lookAt(player.position);
      }
    },

    update() {
      if (currentView === "classic") {
        camera.position.x = player.position.x;
        camera.position.z = player.position.z + 0.1;
        camera.lookAt(player.position);
      }
    },

    getView() {
      return currentView;
    }
  };
}
