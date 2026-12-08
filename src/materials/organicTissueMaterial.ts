import * as THREE from "three";
import type { TissueTextures } from "./proceduralTextures";

export interface TissueMaterialOptions { color?: THREE.ColorRepresentation; textures?: TissueTextures; roughness?: number; subsurface?: number }
export function createOrganicTissueMaterial(options: TissueMaterialOptions = {}): THREE.MeshPhysicalMaterial {
  const material = new THREE.MeshPhysicalMaterial({
    color: options.color ?? "#8f344c", roughness: options.roughness ?? 0.48,
    metalness: 0, clearcoat: 0.28, clearcoatRoughness: 0.24,
    roughnessMap: options.textures?.roughness, bumpMap: options.textures?.striation,
    bumpScale: 0.025, side: THREE.DoubleSide
  });
  const scattering = THREE.MathUtils.clamp(options.subsurface ?? 0.22, 0, 1);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWrapScatter = { value: scattering };
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uWrapScatter;");
    shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_begin>", `#include <lights_fragment_begin>
      float wrapNdotL = max(0.0, (dot(normalize(normal), normalize(directLight.direction)) + 0.55) / 1.55);
      float viewWrap = pow(clamp(dot(-normalize(directLight.direction), normalize(vViewPosition)), 0.0, 1.0), 2.0);
      reflectedLight.indirectDiffuse.rgb += diffuseColor.rgb * uWrapScatter * viewWrap * 0.12;
    `);
  };
  return material;
}
