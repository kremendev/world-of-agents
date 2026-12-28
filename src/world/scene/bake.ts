/**
 * Merging what moves together (v5.1). A PC with a slow processor drowns in draw calls, not pixels: Dima's laptop, 28 Dec,
 * drew 10 frames a second with its main thread full, at about 5,900 calls a frame (his Firefox profile). Most were small
 * parts of roofs, upper floors and folding walls, left out of the town's bake because those move, though each moves whole.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const KEEP = ['position', 'normal', 'uv'];
/** Instances are merged too up to this many corners in all: a tree's crown or a wall's timbers, not a meadow (v5.1.2). */
const MAX_INSTANCED = 60_000;
const corners = (o: THREE.InstancedMesh) =>
  o.count * (o.geometry.index?.count ?? o.geometry.attributes.position?.count ?? 0);

/** A flat toon colour, with a picture on it at most: nothing in the scene changes one, but for the fades of a roof. */
function isPlain(m: THREE.Material, seeThrough = false): m is THREE.MeshToonMaterial {
  if (!(m instanceof THREE.MeshToonMaterial) || (m.transparent && !seeThrough)) return false;
  if (m.emissive.getHex() !== 0) return false;
  return !(
    m.emissiveMap ||
    m.normalMap ||
    m.bumpMap ||
    m.alphaMap ||
    m.aoMap ||
    m.lightMap ||
    m.displacementMap
  );
}

/** Whether a merge here gave a material's parts their colours. */
const isTinted = (m: THREE.Material) => m.userData.tinted === true;

/** Two materials with one key draw the same and stay the same; one of its own (its uuid) for any that might change. */
export function materialKey(m: THREE.Material): string {
  if (!isPlain(m)) return m.uuid;
  return [m.color.getHexString(), lookKey(m)].join('|');
}

/**
 * The same with the colour left out (v5.1.2): parts that differ in their colour alone are one mesh once each corner
 * carries its own (`tinted()`). For a plain material only.
 */
function lookKey(m: THREE.MeshToonMaterial): string {
  return [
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

/**
 * Whether a mesh is one plain solid that can be merged. `fades`: materials that are see-through only while they fade;
 * `taken`: parts merged already, so a mesh that holds only those can be too.
 */
export function mergeable(
  o: THREE.Object3D,
  fades: ReadonlySet<THREE.Material> = new Set(),
  taken?: ReadonlySet<THREE.Object3D>,
): o is THREE.Mesh<THREE.BufferGeometry, THREE.Material> {
  if (!(o instanceof THREE.Mesh) || o instanceof THREE.SkinnedMesh) return false;
  if (o instanceof THREE.InstancedMesh && corners(o) > MAX_INSTANCED) return false;
  if (
    !o.children.every((c) => taken?.has(c)) ||
    Array.isArray(o.material) ||
    !o.visible ||
    o.renderOrder !== 0
  )
    return false;
  if (o.userData.noLine) return false;
  const m = o.material as THREE.MeshToonMaterial;
  const g = o.geometry as THREE.BufferGeometry;
  if ((m.transparent && !fades.has(m)) || !m.depthWrite) return false;
  // colours of its own only where a merge here gave them
  if ((m.vertexColors || g.attributes.color) && !isTinted(m)) return false;
  if (o instanceof THREE.InstancedMesh && o.instanceColor && !isPlain(m, fades.has(m))) return false;
  if ((m as unknown as THREE.ShaderMaterial).isShaderMaterial) return false;
  // a part with no texture coordinates can still be merged when nothing asks for them
  return !!g.attributes.normal && (!!g.attributes.uv || !m.map);
}

/** A mesh's geometry in the space `matrix` puts it in, with only what a merge keeps; an instanced one's, all of them. */
export function flattened(o: THREE.Mesh, matrix: THREE.Matrix4, turn = true): THREE.BufferGeometry {
  if (!(o instanceof THREE.InstancedMesh)) return flattenedOne(o, matrix, turn);
  const own = new THREE.Matrix4();
  const colour = new THREE.Color();
  const base = (o.material as THREE.MeshToonMaterial).color;
  const all = Array.from({ length: o.count }, (_, i) => {
    o.getMatrixAt(i, own);
    const g = flattenedOne(o, own.premultiply(matrix), turn);
    if (o.instanceColor) {
      o.getColorAt(i, colour);
      paint(g, colour.multiply(base));
    }
    return g;
  });
  const merged = mergeGeometries(all, false);
  if (!merged) throw new Error('instances that do not merge');
  return merged;
}

function flattenedOne(o: THREE.Mesh, matrix: THREE.Matrix4, turn: boolean): THREE.BufferGeometry {
  const from = o.geometry as THREE.BufferGeometry;
  const g = from.index ? from.toNonIndexed() : from.clone();
  const tinted = isTinted(o.material as THREE.Material);
  for (const k of Object.keys(g.attributes))
    if (!KEEP.includes(k) && !(k === 'color' && tinted)) g.deleteAttribute(k);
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

/** Gives a flattened geometry its material's colour on every corner, unless a merge here already did. */
function coloured(g: THREE.BufferGeometry, m: THREE.MeshToonMaterial): THREE.BufferGeometry {
  return g.attributes.color ? g : paint(g, m.color);
}

function paint(g: THREE.BufferGeometry, colour: THREE.Color): THREE.BufferGeometry {
  const n = (g.attributes.position as THREE.BufferAttribute).count;
  const rgb = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) colour.toArray(rgb, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
  return g;
}

/** Whether a part brings colours of its own on its corners. */
const hasColours = (o: Part) =>
  isTinted(o.material) || (o instanceof THREE.InstancedMesh && o.instanceColor !== null);

/** The looks merged so far, so houses that share one share its material too. One per scene. */
export type Tints = Map<string, THREE.MeshToonMaterial>;

/** A material's look with its colour taken from the corners, and solid (a roof's is see-through only while it fades). */
function tinted(m: THREE.MeshToonMaterial, tints: Tints): THREE.MeshToonMaterial {
  const look = lookKey(m);
  let c = tints.get(look);
  if (!c) {
    c = m.clone();
    c.color.set('#ffffff');
    c.vertexColors = true;
    c.transparent = false;
    c.userData = { tinted: true };
    // clone() leaves these behind: the rim light lives in them
    c.onBeforeCompile = m.onBeforeCompile;
    c.customProgramCacheKey = m.customProgramCacheKey;
    tints.set(look, c);
  }
  return c;
}

export type Part = THREE.Mesh<THREE.BufferGeometry, THREE.Material>;

/** The solid parts under `root`, `root` itself too if it is one, but nothing in `apart` or anything it holds. */
export function solidParts(
  root: THREE.Object3D,
  apart: ReadonlySet<THREE.Object3D>,
  fades?: ReadonlySet<THREE.Material>,
): Part[] {
  const parts = new Set<Part>();
  const walk = (o: THREE.Object3D) => {
    if (o !== root && apart.has(o)) return;
    for (const child of o.children) walk(child);
    if (mergeable(o, fades, parts)) parts.add(o);
  };
  walk(root);
  return [...parts];
}

type MergeOptions = {
  fades?: ReadonlySet<THREE.Material>;
  rest?: boolean;
  /** Whether a mirrored part is turned right side out. */
  turn?: (o: Part) => boolean;
};

/**
 * `parts` as few meshes in the space `back` leads into: one per look and shadow, their colours on the corners where they
 * differ. A part whose material fades keeps that very material, unless `rest`: then all are drawn solid, as they stand
 * while nothing fades, and a look with one part gets its mesh too. The parts themselves stay where they are.
 */
export function mergedParts(
  parts: readonly Part[],
  back: THREE.Matrix4,
  tints: Tints,
  { fades = new Set(), rest = false, turn = () => true }: MergeOptions = {},
): { mesh: THREE.Mesh; from: Part[] }[] {
  const buckets = new Map<string, Part[]>();
  const plain = (m: THREE.Material): m is THREE.MeshToonMaterial =>
    fades.has(m) ? rest && isPlain(m, true) : isPlain(m);
  for (const o of parts) {
    const m = o.material;
    const key = [plain(m) ? lookKey(m) : materialKey(m), o.castShadow, o.receiveShadow].join();
    const bucket = buckets.get(key);
    if (bucket) bucket.push(o);
    else buckets.set(key, [o]);
  }
  const out: { mesh: THREE.Mesh; from: Part[] }[] = [];
  for (const from of buckets.values()) {
    const first = from[0];
    if (!first || (from.length < 2 && !rest)) continue;
    const m = first.material;
    const tint =
      plain(m) &&
      (fades.has(m) || from.some((o) => hasColours(o) || materialKey(o.material) !== materialKey(m)));
    const merged = mergeGeometries(
      from.map((o) => {
        const g = flattened(o, new THREE.Matrix4().multiplyMatrices(back, o.matrixWorld), turn(o));
        return tint ? coloured(g, o.material as THREE.MeshToonMaterial) : g;
      }),
      false,
    );
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, tint ? tinted(m, tints) : m);
    mesh.castShadow = first.castShadow;
    mesh.receiveShadow = first.receiveShadow;
    out.push({ mesh, from });
  }
  return out;
}

/**
 * Merges the solid parts under `root` into one mesh per look, in `root`'s own space, so it still moves, folds and
 * fades as one. Anything in `apart` moves by itself inside it and is left as it is, with all it holds.
 */
export function bakeGroup(
  root: THREE.Object3D,
  apart: ReadonlySet<THREE.Object3D>,
  fades: ReadonlySet<THREE.Material> = new Set(),
  tints: Tints = new Map(),
): void {
  root.updateWorldMatrix(true, true);
  const parts = solidParts(root, apart, fades).filter((o) => o !== root);
  for (const { mesh, from } of mergedParts(parts, root.matrixWorld.clone().invert(), tints, { fades })) {
    root.add(mesh);
    for (const o of from) o.removeFromParent();
  }
}

/**
 * A closed house (v5.1.2): its roof, upper floor and folding walls, five moving things, drawn as one while none of them
 * moves. `show(true)` puts the one in and hides the parts, `show(false)` gives them back; either only on a change.
 */
export function asOne(
  parts: readonly Part[],
  scene: THREE.Object3D,
  tints: Tints,
  fades: ReadonlySet<THREE.Material>,
) {
  const made = mergedParts(parts, new THREE.Matrix4(), tints, { fades, rest: true });
  let shown = false;
  for (const { mesh } of made) {
    mesh.visible = false;
    mesh.matrixAutoUpdate = false;
    scene.add(mesh);
  }
  return {
    meshes: made.map((x) => x.mesh),
    show(on: boolean) {
      if (on === shown) return;
      shown = on;
      for (const { mesh, from } of made) {
        mesh.visible = on;
        for (const o of from) o.visible = !on;
      }
    },
  };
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
