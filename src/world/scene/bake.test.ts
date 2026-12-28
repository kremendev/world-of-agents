import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { bakeGroup, flattened, hold, materialKey, mergeable } from './bake';

const box = () => new THREE.BoxGeometry(1, 1, 1);
const toon = (p: THREE.MeshToonMaterialParameters = {}) =>
  new THREE.MeshToonMaterial({ color: '#123456', ...p });
const meshesOf = (o: THREE.Object3D) => {
  const out: THREE.Mesh[] = [];
  o.traverse((x) => x instanceof THREE.Mesh && out.push(x));
  return out;
};
const reach = (o: THREE.Object3D) => {
  o.updateWorldMatrix(true, true);
  const b = new THREE.Box3().setFromObject(o, true);
  return [...b.min.toArray(), ...b.max.toArray()].map((n) => Math.round(n * 1000) / 1000 + 0);
};

describe('merging what moves together (v5.1)', () => {
  it('makes one mesh of parts that look the same, where they were, and it still moves with the group', () => {
    const roof = new THREE.Group();
    roof.position.set(3, 4, 5);
    roof.rotation.y = 0.4;
    const inner = new THREE.Group();
    inner.position.x = 2;
    const a = new THREE.Mesh(box(), toon());
    const b = new THREE.Mesh(box(), toon());
    b.position.y = 3;
    b.scale.setScalar(2);
    inner.add(b);
    roof.add(a, inner);
    const before = reach(roof);
    bakeGroup(roof, new Set());
    expect(meshesOf(roof)).toHaveLength(1);
    expect(reach(roof)).toEqual(before);
    roof.position.y += 10;
    expect(reach(roof)[1]).toBeCloseTo((before[1] as number) + 10);
  });

  it('keeps apart what differs: the material, the shadow it casts, and whatever moves by itself', () => {
    const g = new THREE.Group();
    const plain = [new THREE.Mesh(box(), toon()), new THREE.Mesh(box(), toon())];
    const shadow = new THREE.Mesh(box(), toon());
    shadow.castShadow = true;
    const other = new THREE.Mesh(box(), toon({ color: '#ff0000' }));
    const flame = new THREE.Group();
    flame.add(new THREE.Mesh(box(), toon()), new THREE.Mesh(box(), toon()));
    g.add(...plain, shadow, other, flame);
    bakeGroup(g, new Set([flame]));
    expect(flame.children).toHaveLength(2);
    expect(meshesOf(g)).toHaveLength(1 + 1 + 1 + 2);
  });

  it('merges a see-through part only where it is said to fade', () => {
    const m = toon({ transparent: true });
    const part = new THREE.Mesh(box(), m);
    expect(mergeable(part)).toBe(false);
    expect(mergeable(part, new Set([m]))).toBe(true);
    const hidden = new THREE.Mesh(box(), toon());
    hidden.visible = false;
    expect(mergeable(hidden)).toBe(false);
  });

  it('shares a key only between materials that draw the same and never change', () => {
    expect(materialKey(toon())).toBe(materialKey(toon()));
    expect(materialKey(toon())).not.toBe(materialKey(toon({ side: THREE.DoubleSide })));
    expect(materialKey(toon({ map: new THREE.Texture() }))).not.toBe(
      materialKey(toon({ map: new THREE.Texture() })),
    );
    const glowing = toon({ emissive: '#ff0000' });
    expect(materialKey(glowing)).toBe(glowing.uuid);
  });

  it('gives a part with no texture coordinates blank ones, and turns a mirrored one the right way out', () => {
    const geo = box();
    geo.deleteAttribute('uv');
    const o = new THREE.Mesh(geo, toon());
    expect(mergeable(o)).toBe(true);
    const facesOut = (g: THREE.BufferGeometry) => {
      const p = g.attributes.position as THREE.BufferAttribute;
      const [a, b, c] = [0, 1, 2].map((i) => new THREE.Vector3().fromBufferAttribute(p, i));
      return new THREE.Triangle(a, b, c).getNormal(new THREE.Vector3()).dot(a as THREE.Vector3) > 0;
    };
    const mirror = new THREE.Matrix4().makeScale(-1, 1, 1);
    const flat = flattened(o, mirror);
    expect(flat.attributes.uv?.count).toBe(flat.attributes.position?.count);
    expect(facesOut(flat)).toBe(true);
    expect(facesOut(flattened(o, mirror, false))).toBe(false);
  });

  it('holds what is still, and leaves what moves by itself free, with all it holds', () => {
    const scene = new THREE.Group();
    const still = new THREE.Group();
    const moves = new THREE.Group();
    const inside = new THREE.Group();
    still.position.x = 5;
    moves.add(inside);
    still.add(moves);
    scene.add(still);
    hold(scene, new Set([moves]));
    expect([still, moves, inside].map((o) => o.matrixAutoUpdate)).toEqual([false, true, true]);
    moves.position.x = 1;
    scene.updateMatrixWorld();
    expect(inside.getWorldPosition(new THREE.Vector3()).x).toBe(6);
  });
});
