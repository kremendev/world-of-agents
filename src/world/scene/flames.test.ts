import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { flameSheets } from './flames';

const material = (color: string) => new THREE.SpriteMaterial({ color, transparent: true, opacity: 0.4 });

function flame(fire: THREE.SpriteMaterial, halo: THREE.SpriteMaterial) {
  const f = new THREE.Group();
  const a = new THREE.Sprite(fire);
  a.center.set(0.5, 0);
  a.scale.set(2, 4, 1);
  f.add(a, new THREE.Sprite(halo));
  return f;
}
const cornersOf = (mesh: THREE.InstancedMesh, i: number) => {
  const m = new THREE.Matrix4();
  mesh.getMatrixAt(i, m);
  return [
    [-0.5, -0.5],
    [0.5, 0.5],
  ].map(([x, y]) =>
    new THREE.Vector3(x, y, 0)
      .applyMatrix4(m)
      .toArray()
      .map((n) => Math.round(n * 1000) / 1000 + 0),
  );
};

describe('the flames in three drawings (v5.1.2)', () => {
  it('puts every flame in one sheet a kind, where its sprite stood, turned to the camera', () => {
    const [fire, halo] = [material('#ff0000'), material('#00ff00')];
    const scene = new THREE.Group();
    const one = flame(fire, halo);
    const two = flame(fire, halo);
    one.position.set(10, 1, 0);
    two.scale.setScalar(2);
    scene.add(one, two);
    scene.updateMatrixWorld(true);
    const { sheets, update } = flameSheets([one, two]);
    expect(sheets).toHaveLength(2);
    expect(one.children.every((c) => !c.visible)).toBe(true);
    const camera = new THREE.PerspectiveCamera();
    camera.updateMatrixWorld(true);
    update(camera);
    const sheet = sheets[0] as THREE.InstancedMesh;
    expect(sheet.count).toBe(2);
    // two wide and four high, standing on its point: its centre is at its foot
    expect(cornersOf(sheet, 0)).toEqual([
      [9, 1, 0],
      [11, 5, 0],
    ]);
    expect(cornersOf(sheet, 1)).toEqual([
      [-2, 0, 0],
      [2, 8, 0],
    ]);
    // from the side, it faces the side
    camera.rotation.y = Math.PI / 2;
    camera.updateMatrixWorld(true);
    update(camera);
    expect(cornersOf(sheet, 0)).toEqual([
      [10, 1, 1],
      [10, 5, -1],
    ]);
    const look = sheet.material as THREE.MeshBasicMaterial;
    expect([look.color.getHexString(), look.opacity, look.depthWrite]).toEqual(['ff0000', 0.4, false]);
  });

  it('leaves out the flames on a wall that is folded away, and brings them back', () => {
    const wall = new THREE.Group();
    const f = flame(material('#ff0000'), material('#00ff00'));
    wall.add(f);
    const { sheets, update } = flameSheets([f]);
    const camera = new THREE.PerspectiveCamera();
    wall.visible = false;
    update(camera);
    expect(sheets.map((s) => s.count)).toEqual([0, 0]);
    wall.visible = true;
    update(camera);
    expect(sheets.map((s) => s.count)).toEqual([1, 1]);
  });
});
