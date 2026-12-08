export const SYSTEM_IDS = [
  "chambers", "valve-leaflets", "papillary-muscles",
  "great-vessels", "coronary-arteries", "cardiac-veins"
] as const;
export type SystemId = (typeof SYSTEM_IDS)[number];

export const STRUCTURE_IDS = [
  "right-atrium", "left-atrium", "right-ventricle", "left-ventricle",
  "inferior-leaflet-of-right-atrioventricular-valve",
  "posterior-leaflet-of-left-atrioventricular-valve",
  "septal-leaflet-of-right-atrioventricular-valve",
  "right-coronary-leaflet", "left-coronary-leaflet", "non-coronary-leaflet",
  "anterior-semilunar-leaflet-of-pulmonary-valve",
  "right-semilunar-leaflet-of-pulmonary-valve",
  "left-semilunar-leaflet-of-pulmonary-valve",
  "anterior-papillary-muscle-of-right-ventricle",
  "inferior-papillary-muscle-of-right-ventricle",
  "inferior-papillary-muscle-of-left-ventricle",
  "septal-papillary-muscle-of-right-ventricle",
  "ascending-aorta", "aortic-arch", "pulmonary-trunk",
  "bifurcation-of-pulmonary-trunk", "right-pulmonary-artery", "left-pulmonary-artery",
  "superior-vena-cava", "inferior-vena-cava-thoracic-part",
  "right-superior-pulmonary-vein", "right-inferior-pulmonary-vein",
  "left-superior-pulmonary-vein", "left-inferior-pulmonary-vein",
  "right-coronary-artery", "left-coronary-artery", "circumflex-artery-of-heart",
  "anterior-interventricular-artery",
  "right-inferolateral-branch-of-right-coronary-artery",
  "septal-branches-of-anterior-interventricular-artery",
  "coronary-sinus", "great-cardiac-vein", "middle-cardiac-vein",
  "inferior-vein-of-left-ventricle"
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
  latinName: string;
  sourceId: string;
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
