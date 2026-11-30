// @ts-nocheck — three.js ships without bundled types in this project
import React, { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { paintBurgerSurfaces } from "./burgerSurfaces";

type Props = {
  src: string;
  /** 0 = assembled, 1 = fully spread into layers */
  explode: MotionValue<number>;
  /** glTF node names to hide (e.g. a side of fries) */
  hideNodes?: string[];
  autoRotate?: boolean;
  onProgress?: (fraction: number) => void;
  onLoad?: () => void;
  onError?: () => void;
};

// ─── Layer detection ─────────────────────────────────────────────────────────
// Splits every mesh into physically connected pieces (welding UV-seam
// duplicates), treats wide pieces as "layers" (bun, patty, cheese…), attaches
// small pieces (sesame seeds, crumbs) to the nearest layer, then groups layers
// that sit at the same height.

type Piece = { mesh: THREE.Mesh; tris: number[]; box: THREE.Box3; center: THREE.Vector3; parent?: Piece; layer?: number };

function trianglePieces(mesh: THREE.Mesh): Piece[] {
  const geom = mesh.geometry as THREE.BufferGeometry;
  const pos = geom.attributes.position;
  const index = geom.index ? geom.index.array : Uint32Array.from({ length: pos.count }, (_, i) => i);
  const triCount = index.length / 3;

  // Weld: identical positions share one id.
  const ids = new Int32Array(pos.count);
  const seen = new Map<string, number>();
  for (let i = 0; i < pos.count; i++) {
    const k = `${Math.round(pos.getX(i) * 1e4)},${Math.round(pos.getY(i) * 1e4)},${Math.round(pos.getZ(i) * 1e4)}`;
    let id = seen.get(k);
    if (id === undefined) seen.set(k, (id = seen.size));
    ids[i] = id;
  }

  // Union-find over welded vertices.
  const parent = new Int32Array(seen.size).map((_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  const union = (a: number, b: number) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  };
  for (let t = 0; t < triCount; t++) {
    const a = ids[index[t * 3]];
    union(a, ids[index[t * 3 + 1]]);
    union(a, ids[index[t * 3 + 2]]);
  }

  // Group triangles by component and measure each in world space.
  const groups = new Map<number, number[]>();
  for (let t = 0; t < triCount; t++) {
    const root = find(ids[index[t * 3]]);
    let g = groups.get(root);
    if (!g) groups.set(root, (g = []));
    g.push(t);
  }
  const v = new THREE.Vector3();
  return [...groups.values()].map((tris) => {
    const box = new THREE.Box3();
    for (const t of tris) {
      for (let c = 0; c < 3; c++) box.expandByPoint(v.fromBufferAttribute(pos, index[t * 3 + c]).applyMatrix4(mesh.matrixWorld));
    }
    return { mesh, tris, box, center: box.getCenter(new THREE.Vector3()) };
  });
}

type Layer = { meshes: THREE.Mesh[]; unitLocal: THREE.Vector3[]; rank: number };

function buildLayers(root: THREE.Object3D): Layer[] {
  root.updateMatrixWorld(true);
  const meshes: THREE.Mesh[] = [];
  root.traverse((o) => o.isMesh && o.visible && meshes.push(o));

  const pieces = meshes.flatMap(trianglePieces);
  const modelBox = new THREE.Box3().setFromObject(root);
  const size = modelBox.getSize(new THREE.Vector3());
  const width = Math.max(size.x, size.z);

  // Wide pieces are layers; everything else hangs off the nearest one.
  let big = pieces.filter((p) => Math.max(p.box.max.x - p.box.min.x, p.box.max.z - p.box.min.z) >= width * 0.45);
  if (!big.length) big = pieces;
  for (const p of pieces) {
    if (big.includes(p)) continue;
    let best = big[0];
    let bestD = Infinity;
    for (const b of big) {
      const d = b.box.distanceToPoint(p.center);
      if (d < bestD) [best, bestD] = [b, d];
    }
    p.parent = best;
  }

  // Cluster layers by height.
  big.sort((a, b) => a.center.y - b.center.y);
  let layerId = -1;
  let lastY = -Infinity;
  for (const b of big) {
    if (b.center.y - lastY > size.y * 0.04) layerId++;
    b.layer = layerId;
    lastY = b.center.y;
  }
  for (const p of pieces) if (p.parent) p.layer = p.parent.layer;

  // Re-emit geometry: one sub-mesh per (original mesh, layer), sharing the
  // original vertex buffers with a subset index — no vertex copies.
  const layers: Layer[] = Array.from({ length: layerId + 1 }, (_, rank) => ({ meshes: [], unitLocal: [], rank }));
  for (const mesh of meshes) {
    const geom = mesh.geometry as THREE.BufferGeometry;
    const index = geom.index ? geom.index.array : Uint32Array.from({ length: geom.attributes.position.count }, (_, i) => i);
    const byLayer = new Map<number, number[]>();
    for (const p of pieces) {
      if (p.mesh !== mesh) continue;
      let list = byLayer.get(p.layer);
      if (!list) byLayer.set(p.layer, (list = []));
      for (const t of p.tris) list.push(index[t * 3], index[t * 3 + 1], index[t * 3 + 2]);
    }

    // World +Y expressed in this mesh's local frame (for offsets).
    const inv = new THREE.Matrix4().copy(mesh.matrixWorld).invert();
    const unit = new THREE.Vector3(0, 1, 0).applyMatrix4(inv).sub(new THREE.Vector3(0, 0, 0).applyMatrix4(inv));

    for (const [layer, idx] of byLayer) {
      const sub = new THREE.BufferGeometry();
      for (const [name, attr] of Object.entries(geom.attributes)) sub.setAttribute(name, attr);
      sub.setIndex(idx);
      sub.computeBoundingSphere();
      const part = new THREE.Mesh(sub, mesh.material);
      mesh.add(part);
      layers[layer].meshes.push(part);
      layers[layer].unitLocal.push(unit);
    }
    mesh.geometry = new THREE.BufferGeometry(); // the original no longer draws itself
  }
  return layers;
}

// ─── Component ───────────────────────────────────────────────────────────────
/** Atom: three.js canvas that shows a layered model and spreads its layers apart. */
export function ExplodingModel({ src, explode, hideNodes = [], autoRotate = true, onProgress, onLoad, onError }: Readonly<Props>) {
  const hostRef = useRef<HTMLDivElement>(null);
  const cb = useRef({ onProgress, onLoad, onError });
  cb.current = { onProgress, onLoad, onError };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.add(new THREE.HemisphereLight(0xfff4e6, 0x3a1010, 0.6));
    const key = new THREE.DirectionalLight(0xffe2c4, 2.2);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xff6b5b, 1.2);
    rim.position.set(-4, 2, -3);
    scene.add(rim);
    // Front fill: puts glossy highlights on the juicy parts facing the viewer.
    const fill = new THREE.DirectionalLight(0xfff0dc, 1.1);
    fill.position.set(-1.5, 1.2, 5);
    scene.add(fill);

    const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 100);
    const pivot = new THREE.Group(); // spins
    scene.add(pivot);

    let layers: Layer[] = [];
    let gap = 0;
    let current = explode.get();
    let spin = 0;
    let dragVel = 0;
    let lastT = performance.now();
    let visible = true;
    let raf = 0;

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    // Fit: model is normalised to height 1, width ≈ 1.
    const fitDistance = (height: number) => {
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
      const dH = (height / 2) / Math.tan(vFov / 2);
      const dW = (1.25 / 2) / Math.tan(hFov / 2);
      return Math.max(dH, dW) * 1.12 + 0.6;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible || !layers.length) return;
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      current += (explode.get() - current) * Math.min(1, dt * 6);
      const n = layers.length;
      for (const layer of layers) {
        const offset = (layer.rank - (n - 1) / 2) * gap * current;
        layer.meshes.forEach((m, i) => m.position.copy(layer.unitLocal[i]).multiplyScalar(offset));
      }

      if (autoRotate) spin += dt * 0.35;
      spin += dragVel;
      dragVel *= 0.92;
      pivot.rotation.y = spin;
      pivot.rotation.z = Math.sin(now / 2400) * 0.03;

      const h = 1 + (n - 1) * gap * current;
      const d = fitDistance(h);
      camera.position.set(0, 0.35 + current * 0.1, d);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    // Drag to spin.
    let dragging = false;
    let lastX = 0;
    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      renderer.domElement.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      dragVel = (e.clientX - lastX) * 0.004;
      lastX = e.clientX;
    };
    const up = () => {
      dragging = false;
      renderer.domElement.style.cursor = "grab";
    };
    renderer.domElement.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      lastT = performance.now();
    });
    io.observe(host);

    new GLTFLoader().load(
      src,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        // GLTFLoader sanitises node names ("Cube.016" → "Cube016"), so compare both forms.
        const hide = new Set(hideNodes.flatMap((n) => [n, THREE.PropertyBinding.sanitizeNodeName(n)]));
        model.traverse((o) => {
          if (hide.has(o.name)) o.visible = false;
        });

        // Normalise: height 1, centred on the origin (using visible parts only).
        const box = new THREE.Box3();
        model.updateMatrixWorld(true);
        model.traverse((o) => o.isMesh && isShown(o) && box.expandByObject(o));
        const size = box.getSize(new THREE.Vector3());
        const scale = 1 / size.y;
        model.scale.setScalar(scale);
        model.position.copy(box.getCenter(new THREE.Vector3()).multiplyScalar(-scale));
        // Remove hidden nodes entirely so they are not split or drawn.
        const hidden: THREE.Object3D[] = [];
        model.traverse((o) => !o.visible && hidden.push(o));
        hidden.forEach((o) => o.parent?.remove(o));
        paintBurgerSurfaces(model);

        pivot.add(model);
        layers = buildLayers(model);
        gap = Math.min(0.32, 1.7 / Math.max(1, layers.length - 1));
        current = explode.get();
        cb.current.onLoad?.();
      },
      (e) => e.total && cb.current.onProgress?.(e.loaded / e.total),
      () => !disposed && cb.current.onError?.(),
    );

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      renderer.domElement.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      scene.traverse((o) => {
        if (o.isMesh) o.geometry?.dispose();
      });
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  return <div ref={hostRef} className="h-full w-full" />;
}

function isShown(o: THREE.Object3D) {
  for (let p: THREE.Object3D | null = o; p; p = p.parent) if (!p.visible) return false;
  return true;
}
