/**
 * Every flame in three drawings (v5.1.2). A flame is three sprites (the fire, its core, its halo) and the keep has some
 * forty; a sprite is a drawing of its own, so they were a tenth of what a slow PC drew each frame. Each kind is one
 * instanced sheet here, every instance turned to the camera and placed as three's sprite shader would.
 */
import * as THREE from 'three';

type Sheet = {
  mesh: THREE.InstancedMesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  sprites: THREE.Sprite[];
};

const shown = (o: THREE.Object3D | null): boolean => !o || (o.visible && shown(o.parent));

/** Takes the sprites out of `groups`' drawing and gives the sheets in their place; `update` once a frame, matrices done. */
export function flameSheets(groups: readonly THREE.Object3D[]) {
  const byMaterial = new Map<THREE.SpriteMaterial, THREE.Sprite[]>();
  for (const g of groups) {
    for (const o of g.children) {
      if (!(o instanceof THREE.Sprite)) continue;
      const list = byMaterial.get(o.material);
      if (list) list.push(o);
      else byMaterial.set(o.material, [o]);
      o.visible = false;
    }
  }
  const sheets: Sheet[] = [];
  for (const [m, sprites] of byMaterial) {
    const mesh = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: m.map,
        color: m.color,
        transparent: true,
        opacity: m.opacity,
        depthWrite: false,
        toneMapped: m.toneMapped,
        blending: m.blending,
      }),
      sprites.length,
    );
    mesh.frustumCulled = false;
    mesh.matrixAutoUpdate = false;
    mesh.raycast = () => {};
    sheets.push({ mesh, sprites });
  }
  const at = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const size = new THREE.Vector3();
  const nudge = new THREE.Vector3();
  const put = new THREE.Matrix4();
  return {
    sheets: sheets.map((s) => s.mesh),
    update(camera: THREE.Camera) {
      camera.getWorldQuaternion(turn);
      for (const { mesh, sprites } of sheets) {
        let n = 0;
        for (const s of sprites) {
          if (!shown(s.parent)) continue;
          const e = s.matrixWorld.elements;
          size.set(Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6]), 1);
          // a sprite's centre is where it stands: the plane's own middle moves off it by the rest
          nudge.set((0.5 - s.center.x) * size.x, (0.5 - s.center.y) * size.y, 0).applyQuaternion(turn);
          mesh.setMatrixAt(n++, put.compose(at.setFromMatrixPosition(s.matrixWorld).add(nudge), turn, size));
        }
        mesh.count = n;
        mesh.instanceMatrix.needsUpdate = true;
      }
    },
  };
}
