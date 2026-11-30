// @ts-nocheck — three.js ships without bundled types in this project
import * as THREE from "three";

/**
 * Procedural surfaces for the hero burger.
 *
 * The burger GLB was exported from Blender with procedural materials, so most
 * parts arrive with no colour or texture at all (they render plain white).
 * Each part, matched by glTF material name, gets:
 *  - colour: per-vertex, from 3D noise in model space (no UVs needed),
 *  - relief: a shader bump (bread pores, craggy patty, crinkled lettuce),
 *  - wetness: clearcoat / sheen, and for the patty patchy grease gloss.
 * Meshes whose material is not listed are left untouched, so this is safe to
 * run on any model.
 */

// ─── CPU noise (vertex colours) ──────────────────────────────────────────────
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

type Recipe = {
  /** Vertex colour; omit to keep the material's own colour/texture. */
  paint?: (s: Sample, out: THREE.Color) => void;
  roughness: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  sheen?: number;
  sheenColor?: string;
  envIntensity?: number;
  /** Shader bump: noise frequency (model units), strength, octaves. */
  bump?: { freq: number; scale: number; octaves?: number };
  /** Patchy gloss: roughness varies between min and max at this frequency. */
  gloss?: { min: number; max: number; freq: number };
};

const C = (hex: string) => new THREE.Color(hex); // linear (ColorManagement on)
const mix = (out: THREE.Color, a: THREE.Color, b: THREE.Color, t: number) => out.copy(a).lerp(b, Math.min(1, Math.max(0, t)));

const crumbA = C("#f4e0b6"), crumbB = C("#d9b075");
const crustLight = C("#eaa94a"), crustMid = C("#c0651c"), crustDark = C("#8a380c"), crustBurnt = C("#4a1c06");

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
  // Top bun: glossy egg-wash crust
  "bread_outside._top": {
    roughness: 0.5,
    clearcoat: 0.55,
    clearcoatRoughness: 0.32,
    sheen: 0.4,
    sheenColor: "#ffcf8a",
    bump: { freq: 38, scale: 0.012, octaves: 3 },
    paint: ({ p, n, h }, out) => {
      if (n.y < -0.45 && h < 0.35) return crumb(p, out); // cut face underneath
      crust(p, 0.45 + smooth(0.1, 0.85, h) * 0.55, out);
      out.lerp(crumbA, (1 - smooth(0.0, 0.1, h)) * 0.45); // paler rim where it was cut
    },
  },
  // Bottom bun: toasted, soaking up juice on top
  "bread_outside._top.002": {
    roughness: 0.62,
    clearcoat: 0.2,
    clearcoatRoughness: 0.45,
    sheen: 0.35,
    sheenColor: "#ffcf8a",
    bump: { freq: 34, scale: 0.016, octaves: 3 },
    paint: ({ p, n, h }, out) => {
      if (n.y > 0.45 && h > 0.6) {
        crumb(p, out);
        // juice soaked into the crumb under the patty
        const soak = fbm(p.x * 5 + 2, p.y * 5, p.z * 5, 3);
        return out.lerp(C("#b8742e"), smooth(0.45, 0.8, soak) * 0.45);
      }
      crust(p, 0.55 + (1 - h) * 0.4, out);
      out.lerp(crumbA, smooth(0.9, 1, h) * 0.35);
    },
  },
  // Beef patty: seared, craggy, glistening
  meat: {
    roughness: 0.55,
    clearcoat: 0.45,
    clearcoatRoughness: 0.3,
    envIntensity: 1.15,
    bump: { freq: 16, scale: 0.07, octaves: 4 },
    gloss: { min: 0.25, max: 0.9, freq: 9 },
    paint: ({ p }, out) => {
      const big = fbm(p.x * 4, p.y * 4, p.z * 4, 4);
      const grain = fbm(p.x * 26 + 3, p.y * 26, p.z * 26, 2);
      mix(out, C("#6a3218"), C("#2f1308"), smooth(0.35, 0.7, big));
      out.lerp(C("#140602"), smooth(0.6, 0.9, grain) * 0.7); // char
      out.lerp(C("#9a5530"), smooth(0.75, 1, 1 - grain) * 0.35); // juicy highlights
    },
  },
  // Lettuce: fresh, wet and crinkled
  "Material.002": {
    roughness: 0.45,
    clearcoat: 0.5,
    clearcoatRoughness: 0.2,
    bump: { freq: 12, scale: 0.035, octaves: 3 },
    paint: ({ p }, out) => {
      const leaf = fbm(p.x * 5, p.y * 5, p.z * 5, 4);
      const veins = Math.abs(valueNoise(p.x * 18, p.y * 6, p.z * 18) - 0.5) * 2;
      mix(out, C("#2a7a10"), C("#7cc832"), smooth(0.3, 0.75, leaf));
      out.lerp(C("#c4e88a"), (1 - smooth(0.0, 0.1, veins)) * 0.35);
    },
  },
  // Sauce: glossy and creamy
  "Material.001": {
    roughness: 0.22,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
    paint: ({ p }, out) => {
      mix(out, C("#f7e4a6"), C("#e8b85e"), fbm(p.x * 8, p.y * 8, p.z * 8, 3));
    },
  },
  // Tomato skin and cut face: keep their colour/texture, make them wet
  side: { roughness: 0.25, clearcoat: 0.85, clearcoatRoughness: 0.1 },
  onion_top: { roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.12 },
  // Sesame seeds
  pit: {
    roughness: 0.42,
    clearcoat: 0.35,
    clearcoatRoughness: 0.3,
    paint: ({ p }, out) => {
      mix(out, C("#f8ecd2"), C("#d8b97c"), fbm(p.x * 30, p.y * 30, p.z * 30, 2));
    },
  },
  // Cheese: molten and glossy
  cheese: {
    roughness: 0.24,
    clearcoat: 0.6,
    clearcoatRoughness: 0.15,
    sheen: 0.25,
    sheenColor: "#ffd46b",
    bump: { freq: 5, scale: 0.012, octaves: 2 },
    paint: ({ p }, out) => {
      mix(out, C("#ffb800"), C("#ee7a00"), fbm(p.x * 6, p.y * 6, p.z * 6, 3));
    },
  },
};

// ─── Shader: object-space bump + patchy gloss ────────────────────────────────
const GLSL_NOISE = /* glsl */ `
varying vec3 vObjPos;
uniform float uBumpFreq;
uniform float uBumpScale;
uniform float uBumpOctaves;
uniform vec3 uGloss; // min, max, freq (freq 0 = off)

float bHash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float bNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(bHash(i), bHash(i + vec3(1,0,0)), f.x),
                 mix(bHash(i + vec3(0,1,0)), bHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(bHash(i + vec3(0,0,1)), bHash(i + vec3(1,0,1)), f.x),
                 mix(bHash(i + vec3(0,1,1)), bHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float bFbm(vec3 p, float octaves) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    if (float(i) >= octaves) break;
    s += a * bNoise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return s;
}
vec3 bPerturb(vec3 surfPos, vec3 surfNorm, vec2 dHdxy, float faceDir) {
  vec3 sx = normalize(dFdx(surfPos));
  vec3 sy = normalize(dFdy(surfPos));
  vec3 r1 = cross(sy, surfNorm);
  vec3 r2 = cross(surfNorm, sx);
  float det = dot(sx, r1) * faceDir;
  vec3 grad = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  return normalize(abs(det) * surfNorm - grad);
}
`;

function addSurfaceShader(m: THREE.MeshPhysicalMaterial, r: Recipe) {
  const bump = r.bump ?? { freq: 0, scale: 0, octaves: 0 };
  const gloss = r.gloss ?? { min: 0, max: 0, freq: 0 };
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uBumpFreq = { value: bump.freq };
    shader.uniforms.uBumpScale = { value: bump.scale };
    shader.uniforms.uBumpOctaves = { value: bump.octaves ?? 3 };
    shader.uniforms.uGloss = { value: new THREE.Vector3(gloss.min, gloss.max, gloss.freq) };

    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vObjPos;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvObjPos = position;");

    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${GLSL_NOISE}`)
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        if (uGloss.z > 0.0) {
          float g = bFbm(vObjPos * uGloss.z + 11.0, 3.0);
          roughnessFactor = mix(uGloss.x, uGloss.y, smoothstep(0.3, 0.7, g));
        }`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        if (uBumpScale > 0.0) {
          float bh = bFbm(vObjPos * uBumpFreq, uBumpOctaves);
          vec2 dH = vec2(dFdx(bh), dFdy(bh)) * uBumpScale * 60.0;
          normal = bPerturb(-vViewPosition, normal, dH, faceDirection);
        }`,
      );
  };
  // Distinct cache key per recipe so three doesn't share one compiled program.
  m.customProgramCacheKey = () => `burger-surface-${bump.freq}-${bump.scale}-${gloss.freq}`;
}

// ─── Apply ───────────────────────────────────────────────────────────────────
function upgradeMaterial(src: THREE.MeshStandardMaterial, r: Recipe): THREE.MeshPhysicalMaterial {
  const m = new THREE.MeshPhysicalMaterial();
  THREE.MeshStandardMaterial.prototype.copy.call(m, src);
  m.name = src.name;
  m.roughness = r.roughness;
  m.metalness = 0;
  m.envMapIntensity = r.envIntensity ?? 1.1;
  m.clearcoat = r.clearcoat ?? 0;
  m.clearcoatRoughness = r.clearcoatRoughness ?? 0.2;
  m.sheen = r.sheen ?? 0;
  if (r.sheenColor) m.sheenColor = new THREE.Color(r.sheenColor);
  m.sheenRoughness = 0.5;
  if (r.paint) {
    m.vertexColors = true;
    m.color.set(0xffffff);
    m.map = null;
  }
  addSurfaceShader(m, r);
  return m;
}

/** Gives every mesh in `root` whose material name has a recipe a realistic surface. */
export function paintBurgerSurfaces(root: THREE.Object3D) {
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  const col = new THREE.Color();
  const upgraded = new Map<THREE.Material, THREE.Material>();

  root.traverse((o) => {
    if (!o.isMesh || Array.isArray(o.material)) return;
    const recipe = recipes[o.material.name];
    if (!recipe) return;

    if (recipe.paint) {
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
    }

    let m = upgraded.get(o.material);
    if (!m) {
      m = upgradeMaterial(o.material, recipe);
      upgraded.set(o.material, m);
      o.material.dispose();
    }
    o.material = m;
  });
}
