// @ts-nocheck — three.js ships without bundled types in this project
import * as THREE from "three";

/**
 * Procedural "textures" for the hero burger.
 *
 * The burger GLB was exported from Blender with procedural materials, so most
 * parts arrive with no colour or texture at all (they render plain white). This
 * paints each part with per-vertex colour driven by 3D noise in model space,
 * which needs no UVs and no extra image files. Parts are matched by glTF
 * material name; meshes whose material is not listed are left untouched, so
 * this is safe to run on any model.
 */

// ─── Noise ───────────────────────────────────────────────────────────────────
function hash(x: number, y: number, z: number) {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function valueNoise(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  return l(
    l(l(hash(xi, yi, zi), hash(xi + 1, yi, zi), u), l(hash(xi, yi + 1, zi), hash(xi + 1, yi + 1, zi), u), v),
    l(l(hash(xi, yi, zi + 1), hash(xi + 1, yi, zi + 1), u), l(hash(xi, yi + 1, zi + 1), hash(xi + 1, yi + 1, zi + 1), u), v),
    w,
  );
}

/** Fractal noise in [0, 1]. */
function fbm(x: number, y: number, z: number, octaves = 4) {
  let sum = 0, amp = 0.5, norm = 0, f = 1;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise(x * f, y * f, z * f) * amp;
    norm += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return sum / norm;
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// ─── Recipes ─────────────────────────────────────────────────────────────────
type Sample = {
  p: THREE.Vector3; // local position
  n: THREE.Vector3; // local normal
  h: number; // 0 at the part's lowest point, 1 at its highest
};
type Recipe = { roughness: number; paint: (s: Sample, out: THREE.Color) => void };

const C = (hex: string) => new THREE.Color(hex); // linear (ColorManagement on)
const mix = (out: THREE.Color, a: THREE.Color, b: THREE.Color, t: number) => out.copy(a).lerp(b, Math.min(1, Math.max(0, t)));

const crumbA = C("#f3dfb4"), crumbB = C("#dcb57a");
const crustLight = C("#e2a654"), crustMid = C("#c57a2e"), crustDark = C("#8a4517"), crustBurnt = C("#5e2a0c");
const tmp = new THREE.Color();

/** Soft, open crumb seen on a cut bun face. */
function crumb(p: THREE.Vector3, out: THREE.Color) {
  const holes = fbm(p.x * 14, p.y * 14, p.z * 14, 3);
  mix(out, crumbA, crumbB, smooth(0.45, 0.75, holes));
}

/** Toasted crust: darker towards the crown, with mottled browning. */
function crust(p: THREE.Vector3, toast: number, out: THREE.Color) {
  const patches = fbm(p.x * 3.2 + 7, p.y * 3.2, p.z * 3.2, 4);
  const speck = fbm(p.x * 22, p.y * 22, p.z * 22, 2);
  const t = toast + (patches - 0.5) * 0.6;
  if (t < 0.5) mix(out, crustLight, crustMid, t * 2);
  else mix(out, crustMid, crustDark, (t - 0.5) * 2);
  out.lerp(crustBurnt, smooth(0.72, 0.95, patches) * 0.35 + smooth(0.8, 1, speck) * 0.2);
}

const recipes: Record<string, Recipe> = {
  // Top bun
  "bread_outside._top": {
    roughness: 0.62,
    paint: ({ p, n, h }, out) => {
      if (n.y < -0.45 && h < 0.35) return crumb(p, out); // cut face underneath
      crust(p, 0.4 + smooth(0.1, 0.85, h) * 0.55, out);
      out.lerp(crumbA, (1 - smooth(0.0, 0.1, h)) * 0.45); // paler rim where it was cut
    },
  },
  // Bottom bun
  "bread_outside._top.002": {
    roughness: 0.7,
    paint: ({ p, n, h }, out) => {
      if (n.y > 0.45 && h > 0.6) return crumb(p, out); // cut face on top
      crust(p, 0.5 + (1 - h) * 0.4, out);
      out.lerp(crumbA, smooth(0.88, 1, h) * 0.4);
    },
  },
  // Beef patty
  meat: {
    roughness: 0.82,
    paint: ({ p }, out) => {
      const big = fbm(p.x * 4, p.y * 4, p.z * 4, 4);
      const grain = fbm(p.x * 26 + 3, p.y * 26, p.z * 26, 2);
      mix(out, C("#6b3b22"), C("#3a1c0e"), smooth(0.35, 0.7, big));
      out.lerp(C("#1e0d05"), smooth(0.62, 0.9, grain) * 0.6); // char
      out.lerp(C("#8c5634"), smooth(0.75, 1, 1 - grain) * 0.35); // juicy highlights
    },
  },
  // Lettuce
  "Material.002": {
    roughness: 0.42,
    paint: ({ p }, out) => {
      const leaf = fbm(p.x * 5, p.y * 5, p.z * 5, 4);
      const veins = Math.abs(valueNoise(p.x * 18, p.y * 6, p.z * 18) - 0.5) * 2;
      mix(out, C("#3f7d22"), C("#9ccc5a"), smooth(0.3, 0.75, leaf));
      out.lerp(C("#d6ecaa"), (1 - smooth(0.0, 0.12, veins)) * 0.5);
    },
  },
  // Sauce
  "Material.001": {
    roughness: 0.28,
    paint: ({ p }, out) => {
      mix(out, C("#f5e3a8"), C("#e4be6c"), fbm(p.x * 8, p.y * 8, p.z * 8, 3));
    },
  },
  // Sesame seeds
  pit: {
    roughness: 0.55,
    paint: ({ p }, out) => {
      mix(out, C("#f7ead0"), C("#d9bd84"), fbm(p.x * 30, p.y * 30, p.z * 30, 2));
    },
  },
  // Cheese: keep its colour, add a little melt variation
  cheese: {
    roughness: 0.3,
    paint: ({ p }, out) => {
      mix(out, C("#ffb326"), C("#f08a12"), fbm(p.x * 6, p.y * 6, p.z * 6, 3));
    },
  },
};

// ─── Apply ───────────────────────────────────────────────────────────────────
/** Paints every mesh in `root` whose material name has a recipe. */
export function paintBurgerSurfaces(root: THREE.Object3D) {
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  const col = new THREE.Color();
  const painted = new Set<THREE.Material>();

  root.traverse((o) => {
    if (!o.isMesh || Array.isArray(o.material)) return;
    const recipe = recipes[o.material.name];
    if (!recipe) return;

    const geom = o.geometry as THREE.BufferGeometry;
    const pos = geom.attributes.position;
    const nor = geom.attributes.normal;
    if (!geom.boundingBox) geom.computeBoundingBox();
    const { min, max } = geom.boundingBox;
    const span = Math.max(1e-6, max.y - min.y);

    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i);
      if (nor) n.fromBufferAttribute(nor, i);
      else n.set(0, 1, 0);
      recipe.paint({ p, n, h: (p.y - min.y) / span }, col);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const m = o.material as THREE.MeshStandardMaterial;
    if (!painted.has(m)) {
      painted.add(m);
      m.vertexColors = true;
      m.color.set(0xffffff);
      m.map = null;
      m.roughness = recipe.roughness;
      m.metalness = 0;
      m.needsUpdate = true;
    }
  });
}
