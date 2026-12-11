import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function createPlayerController(player, camera) {
  const keys = {};
  const speed = 0.12;

  window.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
  });

  window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
  });

  return {
    update() {
      const direction = new THREE.Vector3();

      if (keys["w"] || keys["arrowup"]) direction.z -= 1;
      if (keys["s"] || keys["arrowdown"]) direction.z += 1;
      if (keys["a"] || keys["arrowleft"]) direction.x -= 1;
      if (keys["d"] || keys["arrowright"]) direction.x += 1;

      if (direction.length() === 0) return false;

      direction.normalize();
      player.position.addScaledVector(direction, speed);

      player.position.x = THREE.MathUtils.clamp(player.position.x, -22, 22);
      player.position.z = THREE.MathUtils.clamp(player.position.z, -22, 22);

      camera.position.x += (player.position.x - camera.position.x) * 0.08;
      camera.position.z += (player.position.z + 7 - camera.position.z) * 0.08;
      camera.position.y += (player.position.y + 5 - camera.position.y) * 0.08;
      camera.lookAt(player.position);

      return true;
    }
  };
}
