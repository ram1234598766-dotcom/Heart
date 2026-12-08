import * as THREE from "three";

/** Deterministic, compact texture generation. Uses a local seeded PRNG; no network or runtime dependencies. */
function rng(seed: number): () => number {
  let state = seed >>> 0;
  return () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
}
export interface TissueTextures { striation: THREE.DataTexture; roughness: THREE.DataTexture; thickness: THREE.DataTexture }
function makeNoise(size: number, seed: number, mode: "striated" | "rough" | "thickness"): THREE.DataTexture {
  const random = rng(seed), data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const n = random();
    const wave = 0.5 + 0.5 * Math.sin((x / size) * Math.PI * 2 * (mode === "striated" ? 38 : 9) + Math.sin(y / size * 12) * 1.7);
    const value = mode === "striated" ? Math.round(150 + wave * 75 + (n - 0.5) * 24) : mode === "rough" ? Math.round(150 + n * 85) : Math.round(90 + wave * 120 + n * 35);
    const i = (y * size + x) * 4;
    data[i] = data[i + 1] = data[i + 2] = value; data[i + 3] = 255;
  }
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.colorSpace = THREE.NoColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter; texture.magFilter = THREE.LinearFilter; texture.generateMipmaps = true; texture.needsUpdate = true;
  return texture;
}
export function createTissueTextures(size = 256): TissueTextures {
  return { striation: makeNoise(size, 101, "striated"), roughness: makeNoise(size, 202, "rough"), thickness: makeNoise(size, 303, "thickness") };
}
