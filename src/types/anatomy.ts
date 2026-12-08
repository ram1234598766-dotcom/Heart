export const SYSTEM_IDS = ["heart-walls", "ventricular-cavities", "great-vessels", "coronary-arteries"] as const;
export type SystemId = (typeof SYSTEM_IDS)[number];

export const STRUCTURE_IDS = [
  "right-atrium", "left-atrium", "ventricular-wall",
  "right-ventricle", "left-ventricle",
  "ascending-aorta", "aortic-arch", "pulmonary-trunk", "superior-vena-cava",
  "left-coronary", "right-coronary"
] as const;
export type StructureId = (typeof STRUCTURE_IDS)[number];

export type Vec3 = readonly [x: number, y: number, z: number];
export type CameraPresetId = "anterior" | "posterior" | "left-lateral";

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: Vec3;
  target: Vec3;
}

export interface AnatomyStructure {
  id: StructureId;
  name: string;
  sourceName: string;
  fma: string;
  group: string;
  system: SystemId;
  color: string;
  clinicalFunction: string;
  note: string;
}

export interface GuidedStop {
  id: string;
  title: string;
  explanation: string;
  structureId: StructureId;
  view: CameraPresetId;
  isolate?: boolean;
}
