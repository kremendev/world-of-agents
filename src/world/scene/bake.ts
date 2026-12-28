/**
 * Merging what moves together (v5.1). A PC with a slow processor drowns in draw calls, not pixels: Dima's laptop, 28 Dec,
 * drew 10 frames a second with its main thread full, at about 5,900 calls a frame (his Firefox profile). Most were small
 * parts of roofs, upper floors and folding walls, left out of the town's bake because those move, though each moves whole.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const KEEP = ['position', 'normal', 'uv'];

/** Two materials with one key draw the same and stay the same; one of its own (its uuid) for any that might change. */
export function materialKey(m: THREE.Material): string {
  if (!(m instanceof THREE.MeshToonMaterial) || m.transparent || m.emissive.getHex() !== 0) return m.uuid;
  if (m.emissiveMap || m.normalMap || m.bumpMap || m.alphaMap || m.aoMap || m.lightMap || m.displacementMap)
    return m.uuid;
  return [
    m.color.getHexString(),
    m.map?.uuid,
    m.gradientMap?.uuid,
    m.side,
    m.opacity,
    m.alphaTest,
    m.visible,
    m.fog,
    m.toneMapped,
    m.colorWrite,
    m.depthTest,
    m.depthWrite,
    m.polygonOffset,
    m.polygonOffsetFactor,
    m.polygonOffsetUnits,
    m.wireframe,
    m.shadowSide,
    m.customProgramCacheKey(),
  ].join('|');
}

/** Whether a mesh is one plain solid that can be merged. `fades`: materials that are see-through only while they fade. */
export function mergeable(
  o: THREE.Object3D,
  fades: ReadonlySet<THREE.Material> = new Set(),
): o is THREE.Mesh<THREE.BufferGeometry, THREE.Material> {
  if (!(o instanceof THREE.Mesh) || o instanceof THREE.InstancedMesh || o instanceof THREE.SkinnedMesh)
    return false;
  if (o.children.length > 0 || Array.isArray(o.material) || !o.visible || o.renderOrder !== 0) return false;
  if (o.userData.noLine) return false;
  const m = o.material as THREE.MeshToonMaterial;
  const g = o.geometry as THREE.BufferGeometry;
  if ((m.transparent && !fades.has(m)) || m.vertexColors || !m.depthWrite) return false;
  if ((m as unknown as THREE.ShaderMaterial).isShaderMaterial || g.attributes.color) return false;
  // a part with no texture coordinates can still be merged when nothing asks for them
  return !!g.attributes.normal && (!!g.attributes.uv || !m.map);
}

/** A mesh's geometry in the space `matrix` puts it in, with only what a merge keeps. */
export function flattened(o: THREE.Mesh, matrix: THREE.Matrix4, turn = true): THREE.BufferGeometry {
  const from = o.geometry as THREE.BufferGeometry;
  const g = from.index ? from.toNonIndexed() : from.clone();
  for (const k of Object.keys(g.attributes)) if (!KEEP.includes(k)) g.deleteAttribute(k);
  if (!g.attributes.uv) {
    const n = (g.attributes.position as THREE.BufferAttribute).count;
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  }
  g.morphAttributes = {};
  g.clearGroups();
  g.applyMatrix4(matrix);
  // a mirrored part would show its inside: its triangles turned back
  if (turn && matrix.determinant() < 0) {
    for (const a of Object.values(g.attributes) as THREE.BufferAttribute[]) {
      const { array, itemSize } = a;
      for (let t = 0; t < array.length; t += itemSize * 3) {
        for (let c = 0; c < itemSize; c++) {
          const second = t + itemSize + c;
          const third = t + itemSize * 2 + c;
          [array[second], array[third]] = [array[third] as number, array[second] as number];
        }
      }
    }
  }
  return g;
}

/**
 * Merges the solid parts under `root` into one mesh per material, in `root`'s own space, so it still moves, folds and
 * fades as one. Anything in `apart` moves by itself inside it and is left as it is, with all it holds.
 */
export function bakeGroup(
  root: THREE.Object3D,
  apart: ReadonlySet<THREE.Object3D>,
  fades: ReadonlySet<THREE.Material> = new Set(),
): void {
  root.updateWorldMatrix(true, true);
  const back = root.matrixWorld.clone().invert();
  const buckets = new Map<string, THREE.Mesh<THREE.BufferGeometry, THREE.Material>[]>();
  const walk = (o: THREE.Object3D) => {
    if (o !== root && apart.has(o)) return;
    for (const child of [...o.children]) walk(child);
    if (o === root || !mergeable(o, fades)) return;
    const key = [materialKey(o.material), o.castShadow, o.receiveShadow].join();
    const bucket = buckets.get(key);
    if (bucket) bucket.push(o);
    else buckets.set(key, [o]);
  };
  walk(root);
  for (const parts of buckets.values()) {
    const first = parts[0];
    if (!first || parts.length < 2) continue;
    const merged = mergeGeometries(
      parts.map((o) => flattened(o, new THREE.Matrix4().multiplyMatrices(back, o.matrixWorld))),
      false,
    );
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, first.material);
    mesh.castShadow = first.castShadow;
    mesh.receiveShadow = first.receiveShadow;
    root.add(mesh);
    for (const o of parts) o.removeFromParent();
  }
}

/** The still parts under `root` keep the matrix they have, so no frame works it out again; `apart` moves by itself. */
export function hold(root: THREE.Object3D, apart: ReadonlySet<THREE.Object3D>): void {
  for (const child of root.children) {
    if (apart.has(child)) continue;
    child.updateMatrix();
    child.matrixAutoUpdate = false;
    hold(child, apart);
  }
}
