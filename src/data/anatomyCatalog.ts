import type { AnatomyStructure, CameraPreset, GuidedStop, StructureId } from "../types/anatomy";

export const ANATOMY_CATALOG = {
  "right-atrium": {
    id: "right-atrium", name: "Right atrial wall", sourceName: "Wall of right atrium",
    fma: "FMA9457", group: "Heart walls", system: "heart-walls", color: "#a96d70",
    clinicalFunction: "Receives venous blood returning from the body and directs it toward the right ventricle through the tricuspid valve.",
    note: "This mesh represents the atrial wall. The inner atrial cavity is not a separate selectable surface in this model."
  },
  "left-atrium": {
    id: "left-atrium", name: "Left atrial wall", sourceName: "Wall of left atrium",
    fma: "FMA9531", group: "Heart walls", system: "heart-walls", color: "#b77c76",
    clinicalFunction: "Receives oxygen-rich blood from the lungs through the pulmonary veins and transfers it toward the left ventricle through the mitral valve.",
    note: "The posterior view is useful for this structure. The atrial cavity and pulmonary veins are not included as separately selectable meshes."
  },
  "ventricular-wall": {
    id: "ventricular-wall", name: "Ventricular wall", sourceName: "Wall of ventricle",
    fma: "FMA13884", group: "Heart walls", system: "heart-walls", color: "#ab6159",
    clinicalFunction: "Muscular tissue surrounding the two lower pumping chambers. The left ventricular myocardium is substantially thicker than the right.",
    note: "The source model combines both ventricular walls into one mesh, so right and left ventricular walls cannot be selected separately. Hide this mesh to inspect the cavity surfaces."
  },
  "right-ventricle": {
    id: "right-ventricle", name: "Right ventricular cavity", sourceName: "Cavity of right ventricle",
    fma: "FMA9291", group: "Ventricular cavities", system: "ventricular-cavities", color: "#b86661",
    clinicalFunction: "The space inside the right ventricle, which receives blood from the right atrium and pumps it toward the pulmonary trunk.",
    note: "This is a surface representing the chamber space, not the muscular ventricular wall. Isolate it or hide the ventricular wall to inspect it."
  },
  "left-ventricle": {
    id: "left-ventricle", name: "Left ventricular cavity", sourceName: "Cavity of left ventricle",
    fma: "FMA9466", group: "Ventricular cavities", system: "ventricular-cavities", color: "#d28b72",
    clinicalFunction: "The space inside the left ventricle, which receives blood from the left atrium and pumps it into the aorta.",
    note: "This is a surface representing the chamber space, not the muscular ventricular wall. Isolate it or hide the ventricular wall to inspect it."
  },
  "ascending-aorta": {
    id: "ascending-aorta", name: "Ascending aorta", sourceName: "Ascending aorta",
    fma: "FMA3736", group: "Great vessels", system: "great-vessels", color: "#c37f6a",
    clinicalFunction: "The first part of the aorta, receiving oxygenated blood from the left ventricle and continuing into the aortic arch.",
    note: "Only the ascending segment is part of this model selection."
  },
  "aortic-arch": {
    id: "aortic-arch", name: "Aortic arch", sourceName: "Arch of aorta",
    fma: "FMA3768", group: "Great vessels", system: "great-vessels", color: "#ca8d78",
    clinicalFunction: "The curved part of the aorta that gives rise to the major arteries supplying the head, neck and upper limbs.",
    note: "This mesh contains the arch segment; its major branch vessels and descending thoracic aorta are not included in this selection."
  },
  "pulmonary-trunk": {
    id: "pulmonary-trunk", name: "Pulmonary trunk", sourceName: "Pulmonary trunk",
    fma: "FMA8612", group: "Great vessels", system: "great-vessels", color: "#789aab",
    clinicalFunction: "Carries blood from the right ventricle toward the lungs. It divides into the right and left pulmonary arteries.",
    note: "The pulmonary trunk is included; the right and left pulmonary artery trees are not part of this model selection."
  },
  "superior-vena-cava": {
    id: "superior-vena-cava", name: "Superior vena cava", sourceName: "Superior vena cava",
    fma: "FMA4720", group: "Great vessels", system: "great-vessels", color: "#8c9fab",
    clinicalFunction: "A large systemic vein that returns blood from the head, neck, upper limbs and upper chest to the right atrium.",
    note: "The superior vena cava is included. The inferior vena cava and pulmonary veins are not included as selectable structures."
  },
  "left-coronary": {
    id: "left-coronary", name: "Left coronary artery", sourceName: "Left coronary artery",
    fma: "FMA50040", group: "Coronary arteries", system: "coronary-arteries", color: "#dfb58a",
    clinicalFunction: "Supplies oxygenated blood to much of the left heart and parts of the interventricular septum through its branches.",
    note: "The source-mapped left coronary branches form one selectable tree. Smaller branches are simplified in this curated model."
  },
  "right-coronary": {
    id: "right-coronary", name: "Right coronary artery", sourceName: "Right coronary artery",
    fma: "FMA50039", group: "Coronary arteries", system: "coronary-arteries", color: "#d4a777",
    clinicalFunction: "Supplies the right atrium and parts of both ventricles through its branches.",
    note: "The source-mapped right coronary branches form one selectable tree. Coronary anatomy varies between individuals."
  }
} as const satisfies Record<StructureId, AnatomyStructure>;

export const CAMERA_PRESETS: readonly CameraPreset[] = [
  { id: "anterior", label: "Anterior", position: [0, 0.05, 3.5], target: [0, 0, 0] },
  { id: "posterior", label: "Posterior", position: [0, 0.05, -3.5], target: [0, 0, 0] },
  { id: "left-lateral", label: "Left lateral", position: [3.5, 0.05, 0], target: [0, 0, 0] }
];

export const GUIDED_TOUR: readonly GuidedStop[] = [
  { id: "arrival", title: "Where blood arrives", explanation: "Start at the right atrial wall, which receives venous blood returning from the body.", structureId: "right-atrium", view: "anterior" },
  { id: "to-lungs", title: "Toward the lungs", explanation: "The pulmonary trunk carries blood away from the right ventricle toward the lungs.", structureId: "pulmonary-trunk", view: "anterior" },
  { id: "back-of-heart", title: "A view from behind", explanation: "The left atrium sits on the posterior side of the heart and receives blood from the pulmonary veins.", structureId: "left-atrium", view: "posterior" },
  { id: "inside-the-pump", title: "Inside the left ventricle", explanation: "This isolated surface represents the left ventricular cavity, not the muscle wall.", structureId: "left-ventricle", view: "anterior", isolate: true },
  { id: "heart-supply", title: "The heart's own blood supply", explanation: "The coronary arteries travel over the heart surface and supply the myocardium.", structureId: "left-coronary", view: "anterior" }
];
