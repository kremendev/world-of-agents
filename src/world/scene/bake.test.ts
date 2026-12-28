import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { asOne, bakeGroup, flattened, hold, materialKey, mergeable, solidParts } from './bake';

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

  it('keeps apart what differs: the look, the shadow it casts, and whatever moves by itself', () => {
    const g = new THREE.Group();
    const plain = [new THREE.Mesh(box(), toon()), new THREE.Mesh(box(), toon())];
    const shadow = new THREE.Mesh(box(), toon());
    shadow.castShadow = true;
    const other = new THREE.Mesh(box(), toon({ side: THREE.DoubleSide }));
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

  /** The colours a mesh's corners show: its material's times their own. */
  const coloursOf = (m: THREE.Mesh) => {
    const own = m.geometry.attributes.color as THREE.BufferAttribute | undefined;
    const base = (m.material as THREE.MeshToonMaterial).color;
    const seen = new Set<string>();
    const n = (m.geometry.attributes.position as THREE.BufferAttribute).count;
    for (let i = 0; i < n; i++) {
      const c = own ? new THREE.Color().fromBufferAttribute(own, i) : new THREE.Color('#ffffff');
      seen.add(c.multiply(base).getHexString());
    }
    return [...seen].sort();
  };

  it('makes one mesh of parts that differ in colour alone, each corner keeping its own, the rim light too (v5.1.2)', () => {
    const g = new THREE.Group();
    const rim = toon({ color: '#ff0000' });
    const lit = () => {};
    rim.onBeforeCompile = lit;
    rim.customProgramCacheKey = () => 'rim';
    const other = toon({ color: '#00ff00' });
    other.customProgramCacheKey = () => 'rim';
    const paint = new THREE.InstancedMesh(box(), rim, 2);
    paint.setMatrixAt(0, new THREE.Matrix4().makeTranslation(5, 0, 0));
    paint.setMatrixAt(1, new THREE.Matrix4().makeTranslation(-5, 0, 0));
    g.add(new THREE.Mesh(box(), rim), new THREE.Mesh(box(), other), paint);
    bakeGroup(g, new Set());
    const [one, ...rest] = meshesOf(g);
    expect(rest).toHaveLength(0);
    expect(coloursOf(one as THREE.Mesh)).toEqual(['00ff00', 'ff0000']);
    expect(reach(g)).toEqual([-5.5, -0.5, -0.5, 5.5, 0.5, 0.5]);
    const m = one?.material as THREE.Material;
    expect([m.onBeforeCompile, m.customProgramCacheKey()]).toEqual([lit, 'rim']);
    // merged again with more, the colours stay
    g.add(
      new THREE.Mesh(
        box(),
        Object.assign(toon({ color: '#0000ff' }), { customProgramCacheKey: () => 'rim' }),
      ),
    );
    bakeGroup(g, new Set());
    expect(meshesOf(g).map(coloursOf)).toEqual([['0000ff', '00ff00', 'ff0000']]);
  });

  it("gives each instance its own colour, and leaves a meadow's instances alone", () => {
    const g = new THREE.Group();
    const stakes = new THREE.InstancedMesh(box(), toon({ color: '#ffffff' }), 2);
    [0, 1].forEach((i) => {
      stakes.setMatrixAt(i, new THREE.Matrix4());
      stakes.setColorAt(i, new THREE.Color(i ? '#112233' : '#445566'));
    });
    g.add(stakes, new THREE.Mesh(box(), toon({ color: '#ffffff' })));
    bakeGroup(g, new Set());
    expect(meshesOf(g).map(coloursOf)).toEqual([['112233', '445566', 'ffffff']]);
    expect(mergeable(new THREE.InstancedMesh(box(), toon(), 5000))).toBe(false);
  });

  it('leaves a roof that fades its very own materials, colour by colour', () => {
    const roof = new THREE.Group();
    const mats = ['#aa0000', '#00aa00'].map((color) => toon({ color, transparent: true }));
    for (const m of [...mats, ...mats]) roof.add(new THREE.Mesh(box(), m));
    bakeGroup(roof, new Set(), new Set(mats));
    expect(meshesOf(roof).map((o) => o.material)).toEqual(mats);
  });

  it('draws a closed house as one, where its parts stand, and gives the parts back when it opens (v5.1.2)', () => {
    const scene = new THREE.Group();
    const roof = new THREE.Group();
    roof.position.y = 4;
    const fading = toon({ transparent: true, color: '#aa0000' });
    const wall = new THREE.Group();
    wall.position.x = 3;
    const lantern = new THREE.Group();
    lantern.add(new THREE.Mesh(box(), toon()));
    roof.add(new THREE.Mesh(box(), fading));
    wall.add(new THREE.Mesh(box(), toon({ color: '#00aa00' })), lantern);
    scene.add(roof, wall);
    scene.updateMatrixWorld(true);
    const fades = new Set<THREE.Material>([fading]);
    const parts = [roof, wall].flatMap((r) => solidParts(r, new Set([lantern]), fades));
    const house = asOne(parts, scene, new Map(), fades);
    const [one, ...rest] = house.meshes as [THREE.Mesh];
    expect([parts.length, rest.length, one.visible]).toEqual([2, 0, false]);
    expect(coloursOf(one)).toEqual(['00aa00', 'aa0000']);
    expect((one.material as THREE.Material).transparent).toBe(false);
    expect(reach(one)).toEqual([-0.5, -0.5, -0.5, 3.5, 4.5, 0.5]);
    house.show(true);
    expect([one.visible, ...parts.map((p) => p.visible)]).toEqual([true, false, false]);
    expect(lantern.children[0]?.visible).toBe(true);
    house.show(false);
    expect([one.visible, ...parts.map((p) => p.visible)]).toEqual([false, true, true]);
    // the roof's own material is untouched: it still fades
    expect((parts[0] as THREE.Mesh).material).toBe(fading);
    expect(fading.transparent).toBe(true);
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
