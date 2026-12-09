/**
 * Open-license Anatria-3D system exports. Files are independently selectable;
 * the atlas does not claim a single complete full-body mesh.
 */
export type BodyModelProfile = "female" | "male";
export type BodySystemId = "integumentary" | "skeletal" | "muscular" | "nervous" | "cardiovascular" | "respiratory" | "digestive" | "urinary" | "reproductive" | "endocrine" | "lymphatic";
export interface BodySystem { id: BodySystemId; name: string; summary: string; learningGoals: readonly string[]; }
export const BODY_SYSTEMS: readonly BodySystem[] = [
{id:"integumentary",name:"Integumentary",summary:"Skin and associated structures form the body's protective outer barrier.",learningGoals:["Identify epidermis and dermis","Relate skin to protection and temperature regulation"]},
{id:"skeletal",name:"Skeletal",summary:"Bones, joints and cartilage support the body and protect organs.",learningGoals:["Distinguish axial and appendicular skeleton","Locate major bones and joint types"]},
{id:"muscular",name:"Muscular",summary:"Skeletal muscles produce movement; smooth and cardiac muscle support internal functions.",learningGoals:["Locate major muscle groups","Compare skeletal, smooth and cardiac muscle"]},
{id:"nervous",name:"Nervous",summary:"The brain, spinal cord and peripheral nerves coordinate sensation and responses.",learningGoals:["Identify central and peripheral nervous system structures","Trace a basic sensory pathway"]},
{id:"cardiovascular",name:"Cardiovascular",summary:"The heart and blood vessels circulate blood through pulmonary and systemic circuits.",learningGoals:["Trace blood flow","Distinguish arteries, veins and capillaries"]},
{id:"respiratory",name:"Respiratory",summary:"Airways and lungs exchange oxygen and carbon dioxide.",learningGoals:["Trace airflow to the alveoli","Explain gas exchange at a high level"]},
{id:"digestive",name:"Digestive",summary:"The digestive tract and accessory organs process food and absorb nutrients.",learningGoals:["Trace food through the digestive tract","Identify accessory digestive organs"]},
{id:"urinary",name:"Urinary",summary:"Kidneys, ureters, bladder and urethra help regulate fluid balance and remove waste.",learningGoals:["Trace urine formation and passage","Describe kidney roles in homeostasis"]},
{id:"reproductive",name:"Reproductive",summary:"Reproductive anatomy differs between typical female and male anatomical profiles.",learningGoals:["Identify major reproductive structures","Use accurate, respectful anatomical terminology"]},
{id:"endocrine",name:"Endocrine",summary:"Hormone-producing glands help coordinate growth, metabolism and other body functions.",learningGoals:["Locate major endocrine glands","Connect selected hormones with their broad functions"]},
{id:"lymphatic",name:"Lymphatic and immune",summary:"Lymphatic vessels and organs support fluid return and immune function.",learningGoals:["Locate major lymphatic organs","Describe lymph's role in fluid balance"]}
] as const;
const ROOT="https://raw.githubusercontent.com/Nurkan1/Anatria-3D/7830e3eb02851a94fb310ed523e3966cb2aab833/public/anatomy/";
const FILES: Partial<Record<BodySystemId,string>> = {skeletal:"skeletal",cardiovascular:"cardiovascular",digestive:"digestive",lymphatic:"lymphatic",urinary:"renal",reproductive:"reproductive",integumentary:"integumentary",muscular:"muscular",nervous:"nervous",respiratory:"respiratory",endocrine:"endocrine"};
export function getBodyModel(profile:BodyModelProfile,system:BodySystemId): {url:string;label:string;scope:string}|null {
 const key=FILES[system]; if(!key)return null;
 // Anatria currently publishes the following profile/system exports.
 const supported:Record<BodyModelProfile,BodySystemId[]>={female:["skeletal","cardiovascular","digestive","lymphatic","urinary","reproductive","integumentary"],male:["skeletal","cardiovascular","digestive","lymphatic","urinary","reproductive","muscular","nervous","respiratory","endocrine"]};
 if(!supported[profile].includes(system))return null;
 return {url:ROOT+`${key}_${profile}.glb`,label:`${profile==="female"?"Female":"Male"} ${system} model`,scope:"System-specific open-license 3D export; not a complete whole-body mesh."};
}
export const MODEL_ATTRIBUTION="Z-Anatomy / Anatria-3D, CC BY-SA 4.0; derived from BodyParts3D, © The Database Center for Life Science (DBCLS), CC BY 4.0.";
export const MODEL_SOURCE="https://github.com/Nurkan1/Anatria-3D/tree/7830e3eb02851a94fb310ed523e3966cb2aab833";
