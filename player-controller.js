export function createPlayerController(player, camera, renderer) {
  const keys = {};
  const speed = 0.12;

  window.addEventListener("keydown", (event) => {
    keys[event.key.toLowerCase()] = true;
  });

  window.addEventListener("keyup", (event) => {
    keys[event.key.toLowerCase()] = false;
  });

  return {
    update() {
      const direction = new THREE.Vector3();

      if (keys["w"] || keys["arrowup"]) direction.z -= 1;
      if (keys["s"] || keys["arrowdown"]) direction.z += 1;
      if (keys["a"] || keys["arrowleft"]) direction.x -= 1;
      if (keys["d"] || keys["arrowright"]) direction.x += 1;

      if (direction.length() > 0) {
        direction.normalize();
        player.position.addScaledVector(direction, speed);
      }

      camera.position.x += (player.position.x - camera.position.x) * 0.05;
      camera.position.z += (player.position.z + 7 - camera.position.z) * 0.05;
      camera.position.y += (player.position.y + 5 - camera.position.y) * 0.05;
    }
  };
}
