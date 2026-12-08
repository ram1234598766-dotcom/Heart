import type { AnatomyStructure, CameraPreset, GuidedStop, StructureId } from "../types/anatomy";

export const ANATOMY_CATALOG = {
  "right-atrium": {
    id:"right-atrium", name:"Right Atrium", sourceName:"Right atrium", latinName:"Atrium dextrum", sourceId:"right_atrium",
    group:"Chambers", system:"chambers", color:"#7f9fb6",
    clinicalFunction:"Receives oxygen-poor blood returning from the body through the superior and inferior venae cavae and directs it toward the right ventricle.",
    note:"This is the complete source-model atrial structure. The venae cavae and the valve leaflets are separate selectable meshes."
  },
  "left-atrium": {
    id:"left-atrium", name:"Left Atrium", sourceName:"Left atrium", latinName:"Atrium sinistrum", sourceId:"left_atrium",
    group:"Chambers", system:"chambers", color:"#bc797b",
    clinicalFunction:"Receives oxygen-rich blood from the four pulmonary veins and passes it through the mitral valve toward the left ventricle.",
    note:"The four pulmonary veins are included as separate meshes. Use the posterior view to inspect the left atrium."
  },
  "right-ventricle": {
    id:"right-ventricle", name:"Right Ventricle", sourceName:"Right ventricle", latinName:"Ventriculus dexter", sourceId:"right_ventricle",
    group:"Chambers", system:"chambers", color:"#9a777b",
    clinicalFunction:"Receives blood from the right atrium and pumps it through the pulmonary valve into the pulmonary trunk and pulmonary arteries.",
    note:"This is the ventricular structure from the source model, not a separately modeled inner cavity. Several papillary muscles and valve leaflets are selectable."
  },
  "left-ventricle": {
    id:"left-ventricle", name:"Left Ventricle", sourceName:"Left ventricle", latinName:"Ventriculus sinister", sourceId:"left_ventricle",
    group:"Chambers", system:"chambers", color:"#c87970",
    clinicalFunction:"Receives oxygenated blood from the left atrium and ejects it through the aortic valve into the aorta and systemic circulation.",
    note:"The left ventricular myocardium is normally thicker than the right because it pumps into the higher-pressure systemic circuit."
  },

  "inferior-leaflet-of-right-atrioventricular-valve": {
    id:"inferior-leaflet-of-right-atrioventricular-valve", name:"Inferior Tricuspid Valve Leaflet", sourceName:"Inferior leaflet of right atrioventricular valve", latinName:"Cuspis inferior valvae atrioventricularis dextrae", sourceId:"inferior_leaflet_of_right_atrioventricular_valve",
    group:"Atrioventricular valve", system:"valve-leaflets", color:"#e0bd83",
    clinicalFunction:"One of the tricuspid valve leaflets. Together with the other leaflets, it helps prevent blood from flowing back into the right atrium during ventricular contraction.",
    note:"Only the inferior and septal tricuspid leaflets are represented in this subset; the anterior leaflet is not included."
  },
  "posterior-leaflet-of-left-atrioventricular-valve": {
    id:"posterior-leaflet-of-left-atrioventricular-valve", name:"Posterior Mitral Valve Leaflet", sourceName:"Posterior leaflet of left atrioventricular valve", latinName:"Cuspis posterior valvae atrioventricularis sinistrae", sourceId:"posterior_leaflet_of_left_atrioventricular_valve",
    group:"Atrioventricular valve", system:"valve-leaflets", color:"#e3c58f",
    clinicalFunction:"The posterior leaflet of the mitral valve. It works with the anterior leaflet to support one-way flow from the left atrium into the left ventricle.",
    note:"The posterior mitral leaflet is included; the anterior leaflet is not represented in this source subset."
  },
  "septal-leaflet-of-right-atrioventricular-valve": {
    id:"septal-leaflet-of-right-atrioventricular-valve", name:"Septal Tricuspid Valve Leaflet", sourceName:"Septal leaflet of right atrioventricular valve", latinName:"Cuspis septalis valvae atrioventricularis dextrae", sourceId:"septal_leaflet_of_right_atrioventricular_valve",
    group:"Atrioventricular valve", system:"valve-leaflets", color:"#d8b77e",
    clinicalFunction:"The septal leaflet is attached near the interventricular septum and contributes to the tricuspid valve's one-way flow function.",
    note:"The anterior tricuspid leaflet is not included. The displayed valve is therefore a partial leaflet set, not a complete valve assembly."
  },
  "right-coronary-leaflet": {
    id:"right-coronary-leaflet", name:"Right Coronary Aortic Valve Leaflet", sourceName:"Right coronary leaflet", latinName:"Valvula coronaria dextra aortae", sourceId:"right_coronary_leaflet",
    group:"Aortic valve", system:"valve-leaflets", color:"#e1c58f",
    clinicalFunction:"One of the three aortic semilunar leaflets. It opens during ventricular ejection and coapts with the other leaflets to limit backflow into the left ventricle.",
    note:"All three aortic valve leaflets are present as separate meshes."
  },
  "left-coronary-leaflet": {
    id:"left-coronary-leaflet", name:"Left Coronary Aortic Valve Leaflet", sourceName:"Left coronary leaflet", latinName:"Valvula coronaria sinistra aortae", sourceId:"left_coronary_leaflet",
    group:"Aortic valve", system:"valve-leaflets", color:"#e1c58f",
    clinicalFunction:"One of the three aortic semilunar leaflets. Its sinus is associated with the origin of the left coronary artery.",
    note:"All three aortic valve leaflets are present as separate meshes."
  },
  "non-coronary-leaflet": {
    id:"non-coronary-leaflet", name:"Non-coronary Aortic Valve Leaflet", sourceName:"Non-coronary leaflet", latinName:"Valvula noncoronaria valvae aortae", sourceId:"non_coronary_leaflet",
    group:"Aortic valve", system:"valve-leaflets", color:"#e1c58f",
    clinicalFunction:"The aortic semilunar leaflet that is not associated with a coronary artery opening. It helps form the closed aortic valve during diastole.",
    note:"All three aortic valve leaflets are present as separate meshes."
  },
  "anterior-semilunar-leaflet-of-pulmonary-valve": {
    id:"anterior-semilunar-leaflet-of-pulmonary-valve", name:"Anterior Pulmonary Valve Leaflet", sourceName:"Anterior semilunar leaflet of pulmonary valve", latinName:"Valvula semilunaris anterior valvae trunci pulmonalis", sourceId:"anterior_semilunar_leaflet_of_pulmonary_valve",
    group:"Pulmonary valve", system:"valve-leaflets", color:"#d9b984",
    clinicalFunction:"One of the three pulmonary semilunar leaflets. It opens as the right ventricle ejects blood and closes to prevent backflow from the pulmonary trunk.",
    note:"All three pulmonary valve leaflets are present as separate meshes."
  },
  "right-semilunar-leaflet-of-pulmonary-valve": {
    id:"right-semilunar-leaflet-of-pulmonary-valve", name:"Right Pulmonary Valve Leaflet", sourceName:"Right semilunar leaflet of pulmonary valve", latinName:"Valvula semilunaris dextra valvae trunci pulmonalis", sourceId:"right_semilunar_leaflet_of_pulmonary_valve",
    group:"Pulmonary valve", system:"valve-leaflets", color:"#d9b984",
    clinicalFunction:"One of the three pulmonary semilunar leaflets. It contributes to the valve's seal when the right ventricle relaxes.",
    note:"All three pulmonary valve leaflets are present as separate meshes."
  },
  "left-semilunar-leaflet-of-pulmonary-valve": {
    id:"left-semilunar-leaflet-of-pulmonary-valve", name:"Left Pulmonary Valve Leaflet", sourceName:"Left semilunar leaflet of pulmonary valve", latinName:"Valvula semilunaris sinistra valvae trunci pulmonalis", sourceId:"left_semilunar_leaflet_of_pulmonary_valve",
    group:"Pulmonary valve", system:"valve-leaflets", color:"#d9b984",
    clinicalFunction:"One of the three pulmonary semilunar leaflets. It works with the other two leaflets to prevent pulmonary trunk blood from returning to the right ventricle.",
    note:"All three pulmonary valve leaflets are present as separate meshes."
  },

  "anterior-papillary-muscle-of-right-ventricle": {
    id:"anterior-papillary-muscle-of-right-ventricle", name:"Anterior Right Ventricular Papillary Muscle", sourceName:"Anterior papillary muscle of right ventricle", latinName:"Musculus papillaris anterior ventriculi dextri", sourceId:"anterior_papillary_muscle_of_right_ventricle",
    group:"Papillary muscles", system:"papillary-muscles", color:"#c07c79",
    clinicalFunction:"A papillary muscle that anchors chordae tendineae connected to the tricuspid valve, helping limit leaflet prolapse during ventricular contraction.",
    note:"The model contains selected papillary muscles, not every papillary muscle or chordae tendineae."
  },
  "inferior-papillary-muscle-of-right-ventricle": {
    id:"inferior-papillary-muscle-of-right-ventricle", name:"Inferior Right Ventricular Papillary Muscle", sourceName:"Inferior papillary muscle of right ventricle", latinName:"Musculus papillaris inferior ventriculi dextri", sourceId:"inferior_papillary_muscle_of_right_ventricle",
    group:"Papillary muscles", system:"papillary-muscles", color:"#c07c79",
    clinicalFunction:"Anchors chordae tendineae associated with the tricuspid valve and contributes to valve stability during ventricular contraction.",
    note:"The model contains selected papillary muscles, not every papillary muscle or chordae tendineae."
  },
  "inferior-papillary-muscle-of-left-ventricle": {
    id:"inferior-papillary-muscle-of-left-ventricle", name:"Inferior Left Ventricular Papillary Muscle", sourceName:"Inferior papillary muscle of left ventricle", latinName:"Musculus papillaris inferior ventriculi sinistri", sourceId:"inferior_papillary_muscle_of_left_ventricle",
    group:"Papillary muscles", system:"papillary-muscles", color:"#ce8277",
    clinicalFunction:"Anchors chordae tendineae connected to the mitral valve, helping keep the valve leaflets from prolapsing into the left atrium during contraction.",
    note:"Only the inferior left ventricular papillary muscle is represented in this subset."
  },
  "septal-papillary-muscle-of-right-ventricle": {
    id:"septal-papillary-muscle-of-right-ventricle", name:"Septal Right Ventricular Papillary Muscle", sourceName:"Septal papillary muscle of right ventricle", latinName:"Musculus papillaris septalis ventriculi dextri", sourceId:"septal_papillary_muscle_of_right_ventricle",
    group:"Papillary muscles", system:"papillary-muscles", color:"#c07c79",
    clinicalFunction:"A papillary muscle of the right ventricle, contributing chordal support to the tricuspid valve.",
    note:"The model contains selected papillary muscles, not every papillary muscle or chordae tendineae."
  },

  "ascending-aorta": {
    id:"ascending-aorta", name:"Ascending Aorta", sourceName:"Ascending aorta", latinName:"Aorta ascendens", sourceId:"ascending_aorta",
    group:"Great vessels", system:"great-vessels", color:"#c96f70",
    clinicalFunction:"Receives oxygenated blood from the left ventricle through the aortic valve and continues into the aortic arch.",
    note:"The model includes the ascending aorta and arch; many downstream aortic branches are intentionally excluded."
  },
  "aortic-arch": {
    id:"aortic-arch", name:"Aortic Arch", sourceName:"Aortic arch", latinName:"Arcus aortae", sourceId:"aortic_arch",
    group:"Great vessels", system:"great-vessels", color:"#c96f70",
    clinicalFunction:"The curved section of the aorta that gives rise to major arteries supplying the head, neck, and upper limbs.",
    note:"The arch is included. Most branches leaving it are not part of this heart-focused subset."
  },
  "pulmonary-trunk": {
    id:"pulmonary-trunk", name:"Pulmonary Trunk", sourceName:"Pulmonary trunk", latinName:"Truncus pulmonalis", sourceId:"pulmonary_trunk",
    group:"Great vessels", system:"great-vessels", color:"#6d9fc3",
    clinicalFunction:"Carries oxygen-poor blood away from the right ventricle and divides into the right and left pulmonary arteries.",
    note:"The trunk, bifurcation, and proximal right and left pulmonary arteries are included."
  },
  "bifurcation-of-pulmonary-trunk": {
    id:"bifurcation-of-pulmonary-trunk", name:"Pulmonary Trunk Bifurcation", sourceName:"Bifurcation of pulmonary trunk", latinName:"Bifurcatio trunci pulmonalis", sourceId:"bifurcation_of_pulmonary_trunk",
    group:"Great vessels", system:"great-vessels", color:"#6d9fc3",
    clinicalFunction:"The branching region where the pulmonary trunk separates into the right and left pulmonary arteries.",
    note:"This is the junction mesh; the proximal left and right pulmonary arteries are separate structures."
  },
  "right-pulmonary-artery": {
    id:"right-pulmonary-artery", name:"Right Pulmonary Artery", sourceName:"Right pulmonary artery", latinName:"Arteria pulmonalis dextra", sourceId:"right_pulmonary_artery",
    group:"Great vessels", system:"great-vessels", color:"#6d9fc3",
    clinicalFunction:"Carries oxygen-poor blood from the pulmonary trunk toward the right lung for gas exchange.",
    note:"Only the proximal vessel is included; smaller intrapulmonary branches are omitted."
  },
  "left-pulmonary-artery": {
    id:"left-pulmonary-artery", name:"Left Pulmonary Artery", sourceName:"Left pulmonary artery", latinName:"Arteria pulmonalis sinistra", sourceId:"left_pulmonary_artery",
    group:"Great vessels", system:"great-vessels", color:"#6d9fc3",
    clinicalFunction:"Carries oxygen-poor blood from the pulmonary trunk toward the left lung for gas exchange.",
    note:"Only the proximal vessel is included; smaller intrapulmonary branches are omitted."
  },
  "superior-vena-cava": {
    id:"superior-vena-cava", name:"Superior Vena Cava", sourceName:"Superior vena cava", latinName:"Vena cava superior", sourceId:"superior_vena_cava",
    group:"Great vessels", system:"great-vessels", color:"#6d9fc3",
    clinicalFunction:"Returns oxygen-poor blood from the head, neck, upper limbs, and upper chest to the right atrium.",
    note:"The superior vena cava is represented as a separate selectable vessel."
  },
  "inferior-vena-cava-thoracic-part": {
    id:"inferior-vena-cava-thoracic-part", name:"Thoracic Inferior Vena Cava", sourceName:"Inferior vena cava (thoracic part)", latinName:"Vena cava inferior (pars thoracica)", sourceId:"inferior_vena_cava_thoracic_part",
    group:"Great vessels", system:"great-vessels", color:"#6d9fc3",
    clinicalFunction:"The thoracic segment of the inferior vena cava returns blood from the lower body toward the right atrium.",
    note:"Only the thoracic segment is included; the abdominal segment is intentionally omitted."
  },
  "right-superior-pulmonary-vein": {
    id:"right-superior-pulmonary-vein", name:"Right Superior Pulmonary Vein", sourceName:"Right superior pulmonary vein", latinName:"Vena pulmonalis dextra superior", sourceId:"right_superior_pulmonary_vein",
    group:"Pulmonary veins", system:"great-vessels", color:"#c96f70",
    clinicalFunction:"Returns oxygen-rich blood from the right lung to the left atrium.",
    note:"Four pulmonary veins are represented individually; smaller branches within the lungs are omitted."
  },
  "right-inferior-pulmonary-vein": {
    id:"right-inferior-pulmonary-vein", name:"Right Inferior Pulmonary Vein", sourceName:"Right inferior pulmonary vein", latinName:"Vena pulmonalis dextra inferior", sourceId:"right_inferior_pulmonary_vein",
    group:"Pulmonary veins", system:"great-vessels", color:"#c96f70",
    clinicalFunction:"Returns oxygen-rich blood from the right lung to the left atrium.",
    note:"Four pulmonary veins are represented individually; smaller branches within the lungs are omitted."
  },
  "left-superior-pulmonary-vein": {
    id:"left-superior-pulmonary-vein", name:"Left Superior Pulmonary Vein", sourceName:"Left superior pulmonary vein", latinName:"Vena pulmonalis sinistra superior", sourceId:"left_superior_pulmonary_vein",
    group:"Pulmonary veins", system:"great-vessels", color:"#c96f70",
    clinicalFunction:"Returns oxygen-rich blood from the left lung to the left atrium.",
    note:"Four pulmonary veins are represented individually; smaller branches within the lungs are omitted."
  },
  "left-inferior-pulmonary-vein": {
    id:"left-inferior-pulmonary-vein", name:"Left Inferior Pulmonary Vein", sourceName:"Left inferior pulmonary vein", latinName:"Vena pulmonalis sinistra inferior", sourceId:"left_inferior_pulmonary_vein",
    group:"Pulmonary veins", system:"great-vessels", color:"#c96f70",
    clinicalFunction:"Returns oxygen-rich blood from the left lung to the left atrium.",
    note:"Four pulmonary veins are represented individually; smaller branches within the lungs are omitted."
  },

  "right-coronary-artery": {
    id:"right-coronary-artery", name:"Right Coronary Artery", sourceName:"Right coronary artery", latinName:"Arteria coronaria dextra", sourceId:"right_coronary_artery",
    group:"Coronary arteries", system:"coronary-arteries", color:"#d36f65",
    clinicalFunction:"Runs in the right atrioventricular groove and supplies portions of the right atrium and ventricles through its branches.",
    note:"This is one of the selected coronary artery meshes; coronary branching patterns vary between individuals."
  },
  "left-coronary-artery": {
    id:"left-coronary-artery", name:"Left Coronary Artery", sourceName:"Left coronary artery", latinName:"Arteria coronaria sinistra", sourceId:"left_coronary_artery",
    group:"Coronary arteries", system:"coronary-arteries", color:"#d36f65",
    clinicalFunction:"Arises from the left aortic sinus and supplies much of the left heart through its major branches.",
    note:"The left coronary artery and selected downstream branches are separately selectable."
  },
  "circumflex-artery-of-heart": {
    id:"circumflex-artery-of-heart", name:"Circumflex Artery", sourceName:"Circumflex artery of heart", latinName:"Arteria circumflexa cordis", sourceId:"circumflex_artery_of_heart",
    group:"Coronary arteries", system:"coronary-arteries", color:"#d36f65",
    clinicalFunction:"A major branch of the left coronary artery that travels in the left atrioventricular groove and commonly supplies lateral left ventricular myocardium.",
    note:"Its territory varies with coronary dominance."
  },
  "anterior-interventricular-artery": {
    id:"anterior-interventricular-artery", name:"Anterior Interventricular Artery (LAD)", sourceName:"Anterior interventricular artery", latinName:"Arteria interventricularis anterior", sourceId:"anterior_interventricular_artery",
    group:"Coronary arteries", system:"coronary-arteries", color:"#d36f65",
    clinicalFunction:"The anterior interventricular branch of the left coronary artery travels in the anterior interventricular groove and supplies anterior ventricular and septal regions.",
    note:"The LAD and its selected septal branches are represented. The model is an educational reference, not a patient-specific vascular map."
  },
  "right-inferolateral-branch-of-right-coronary-artery": {
    id:"right-inferolateral-branch-of-right-coronary-artery", name:"Right Inferolateral Coronary Branch", sourceName:"Right inferolateral branch of right coronary artery", latinName:"Ramus inferolateralis dexter arteriae coronariae dextrae", sourceId:"right_inferolateral_branch_of_right_coronary_artery",
    group:"Coronary arteries", system:"coronary-arteries", color:"#d36f65",
    clinicalFunction:"A branch of the right coronary artery that contributes to the blood supply of the inferior and lateral right ventricular myocardium.",
    note:"Branch distribution and naming can vary with coronary dominance."
  },
  "septal-branches-of-anterior-interventricular-artery": {
    id:"septal-branches-of-anterior-interventricular-artery", name:"Septal Branches of the LAD", sourceName:"Septal branches of anterior interventricular artery", latinName:"Rami septales arteriae interventricularis anterioris", sourceId:"septal_branches_of_anterior_interventricular_artery",
    group:"Coronary arteries", system:"coronary-arteries", color:"#d36f65",
    clinicalFunction:"Small branches arising from the anterior interventricular artery that supply portions of the interventricular septum.",
    note:"These branches are grouped as one selectable mesh collection."
  },

  "coronary-sinus": {
    id:"coronary-sinus", name:"Coronary Sinus", sourceName:"Coronary sinus", latinName:"Sinus coronarius", sourceId:"coronary_sinus",
    group:"Cardiac veins", system:"cardiac-veins", color:"#729bb4",
    clinicalFunction:"A large venous channel on the posterior heart that collects much of the venous blood from the myocardium and empties into the right atrium.",
    note:"The coronary sinus and selected cardiac veins are individually represented."
  },
  "great-cardiac-vein": {
    id:"great-cardiac-vein", name:"Great Cardiac Vein", sourceName:"Great cardiac vein", latinName:"Vena magna cordis", sourceId:"great_cardiac_vein",
    group:"Cardiac veins", system:"cardiac-veins", color:"#729bb4",
    clinicalFunction:"Drains much of the anterior heart and commonly accompanies the anterior interventricular artery before reaching the coronary sinus.",
    note:"The model includes selected cardiac veins, not every venous tributary."
  },
  "middle-cardiac-vein": {
    id:"middle-cardiac-vein", name:"Middle Cardiac Vein", sourceName:"Middle cardiac vein", latinName:"Vena media cordis", sourceId:"middle_cardiac_vein",
    group:"Cardiac veins", system:"cardiac-veins", color:"#729bb4",
    clinicalFunction:"Drains the posterior/inferior ventricular region and typically joins the coronary sinus.",
    note:"The model includes selected cardiac veins, not every venous tributary."
  },
  "inferior-vein-of-left-ventricle": {
    id:"inferior-vein-of-left-ventricle", name:"Inferior Vein of Left Ventricle", sourceName:"Inferior vein of left ventricle", latinName:"Vena inferior ventriculi sinistri", sourceId:"inferior_vein_of_left_ventricle",
    group:"Cardiac veins", system:"cardiac-veins", color:"#729bb4",
    clinicalFunction:"A cardiac vein that drains portions of the inferior left ventricular surface.",
    note:"This is one of the selected venous structures in the source model."
  }
} as const satisfies Record<StructureId, AnatomyStructure>;

export const CAMERA_PRESETS: readonly CameraPreset[] = [
  { id:"anterior", label:"Anterior", position:[0,0.05,3.5], target:[0,0,0] },
  { id:"posterior", label:"Posterior", position:[0,0.05,-3.5], target:[0,0,0] },
  { id:"left-lateral", label:"Left lateral", position:[3.5,0.05,0], target:[0,0,0] }
];

export const GUIDED_TOUR: readonly GuidedStop[] = [
  { id:"arrival", title:"Where blood arrives", explanation:"Begin at the right atrium, where systemic venous blood enters the heart.", structureId:"right-atrium", view:"anterior" },
  { id:"right-valve", title:"Through the right AV valve", explanation:"The source subset includes the inferior and septal tricuspid leaflets; the anterior leaflet is not represented.", structureId:"septal-leaflet-of-right-atrioventricular-valve", view:"anterior", isolate:true },
  { id:"right-pump", title:"The pulmonary pump", explanation:"The right ventricle sends blood through the pulmonary valve and pulmonary trunk toward the lungs.", structureId:"right-ventricle", view:"anterior" },
  { id:"pulmonary-return", title:"Return from the lungs", explanation:"Four pulmonary veins return oxygen-rich blood to the left atrium.", structureId:"left-superior-pulmonary-vein", view:"posterior" },
  { id:"left-pump", title:"The systemic pump", explanation:"The left ventricle ejects blood through the aortic valve into the ascending aorta.", structureId:"left-ventricle", view:"anterior" },
  { id:"coronary-supply", title:"The heart's own blood supply", explanation:"The coronary arteries and selected branches supply the myocardium itself.", structureId:"anterior-interventricular-artery", view:"anterior" },
  { id:"venous-return", title:"The cardiac veins", explanation:"Cardiac veins return blood from the myocardium toward the coronary sinus and right atrium.", structureId:"coronary-sinus", view:"posterior" }
];
