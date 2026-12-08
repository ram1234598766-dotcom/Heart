import * as THREE from "three";
import { CAMERA_PRESETS } from "../data/anatomyCatalog";
import type { CameraPresetId } from "../types/anatomy";

/** Camera preset interpolation utility shared by renderer/UI. */
export function applyCameraPreset(camera: THREE.PerspectiveCamera, target: THREE.Vector3, presetId: CameraPresetId, alpha = 1): void {
  const preset = CAMERA_PRESETS.find((item) => item.id === presetId);
  if (!preset) return;
  const nextPosition = new THREE.Vector3(...preset.position);
  const nextTarget = new THREE.Vector3(...preset.target);
  camera.position.lerp(nextPosition, THREE.MathUtils.clamp(alpha, 0, 1));
  target.lerp(nextTarget, THREE.MathUtils.clamp(alpha, 0, 1));
  camera.lookAt(target);
}
