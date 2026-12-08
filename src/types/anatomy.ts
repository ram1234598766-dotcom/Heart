export const SYSTEM_IDS = ["chambers", "great_vessels", "valves", "coronary_system", "conduction_septum"] as const;
export type SystemId = (typeof SYSTEM_IDS)[number];

export const OXYGENATION_STATES = ["oxygenated", "deoxygenated", "mixed", "structural"] as const;
export type OxygenationState = (typeof OXYGENATION_STATES)[number];

export const STRUCTURE_IDS = [
  "right_atrium", "left_atrium", "right_ventricle", "left_ventricle",
  "interventricular_septum", "sinoatrial_node", "atrioventricular_node", "bundle_of_his",
  "right_bundle_branch", "left_bundle_branch", "purkinje_fibers",
  "superior_vena_cava", "inferior_vena_cava", "pulmonary_trunk",
  "right_pulmonary_artery", "left_pulmonary_artery", "ascending_aorta",
  "aortic_arch", "brachiocephalic_trunk", "left_common_carotid_artery",
  "left_subclavian_artery", "descending_thoracic_aorta",
  "left_superior_pulmonary_vein", "left_inferior_pulmonary_vein",
  "right_superior_pulmonary_vein", "right_inferior_pulmonary_vein",
  "tricuspid_valve", "pulmonary_valve", "mitral_valve", "aortic_valve",
  "left_main_coronary_artery", "left_anterior_descending_artery",
  "left_circumflex_artery", "right_coronary_artery", "right_marginal_artery",
  "posterior_descending_artery", "great_cardiac_vein", "coronary_sinus"
] as const;
export type StructureId = (typeof STRUCTURE_IDS)[number];

export type Vec3 = readonly [x: number, y: number, z: number];
export type CameraPresetId = "anterior" | "posterior" | "left_lateral" | "right_lateral" | "superior_base" | "inferior_apex" | "interior_cutaway";
export interface CameraPreset { id: CameraPresetId; label: string; position: Vec3; target: Vec3 }
export interface AnatomyStructure {
  id: StructureId;
  name: string;
  latinName: string;
  system: SystemId;
  oxygenation: OxygenationState;
  wallThicknessNote: string;
  clinicalFunction: string;
  bloodFlowOrder: number | null;
  cameraOffset: Vec3;
  cameraTarget: Vec3;
  explodeVector: Vec3;
  meshAliases: readonly string[];
}
export interface BloodFlowStep { id: string; structureId: StructureId | null; label: string; explanation: string }
export interface CutawayState { enabled: boolean; axis: "x" | "y" | "z"; offset: number }
export interface SimulationState {
  playing: boolean; bpm: number; audioEnabled: boolean; currentPhase: number;
  exploded: number; cutaway: CutawayState; activeFlowStep: number; flowAutoAdvance: boolean;
}
