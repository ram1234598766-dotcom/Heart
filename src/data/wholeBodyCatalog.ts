/**
 * Whole-body anatomy content registry.
 *
 * Model asset provenance, coverage and licensing are tracked independently
 * from the heart GLB. External model URLs are versioned where possible.
 */
export type BodyModelProfile = "female" | "male";
export type BodySystemId =
  | "integumentary"
  | "skeletal"
  | "muscular"
  | "nervous"
  | "cardiovascular"
  | "respiratory"
  | "digestive"
  | "urinary"
  | "reproductive"
  | "endocrine"
  | "lymphatic";

export interface BodySystem {
  id: BodySystemId;
  name: string;
  summary: string;
  learningGoals: readonly string[];
}

export interface BodyModelAsset {
  profile: BodyModelProfile;
  source: "Z-Anatomy / BodyParts3D" | "NIH Human Reference Atlas";
  scope: string;
  sourceVersion: string;
  license: "CC-BY-4.0" | "CC-BY-SA-4.0";
  attribution: string;
  sourceUrl: string;
  /** Set only after an asset is added, validated, and its URL is confirmed. */
  modelUrl: string | null;
  status: "candidate" | "source-verified" | "runtime-verified";
}

export const BODY_SYSTEMS: readonly BodySystem[] = [
  {
    id: "integumentary",
    name: "Integumentary",
    summary: "Skin and associated structures form the body's protective outer barrier.",
    learningGoals: ["Identify epidermis and dermis", "Relate skin to protection and temperature regulation"]
  },
  {
    id: "skeletal",
    name: "Skeletal",
    summary: "Bones, joints and cartilage support the body and protect organs.",
    learningGoals: ["Distinguish axial and appendicular skeleton", "Locate major bones and joint types"]
  },
  {
    id: "muscular",
    name: "Muscular",
    summary: "Skeletal muscles produce movement; smooth and cardiac muscle support internal functions.",
    learningGoals: ["Locate major muscle groups", "Compare skeletal, smooth and cardiac muscle"]
  },
  {
    id: "nervous",
    name: "Nervous",
    summary: "The brain, spinal cord and peripheral nerves coordinate sensation and responses.",
    learningGoals: ["Identify central and peripheral nervous system structures", "Trace a basic sensory pathway"]
  },
  {
    id: "cardiovascular",
    name: "Cardiovascular",
    summary: "The heart and blood vessels circulate blood through pulmonary and systemic circuits.",
    learningGoals: ["Trace blood flow", "Distinguish arteries, veins and capillaries"]
  },
  {
    id: "respiratory",
    name: "Respiratory",
    summary: "Airways and lungs exchange oxygen and carbon dioxide.",
    learningGoals: ["Trace airflow to the alveoli", "Explain gas exchange at a high level"]
  },
  {
    id: "digestive",
    name: "Digestive",
    summary: "The digestive tract and accessory organs process food and absorb nutrients.",
    learningGoals: ["Trace food through the digestive tract", "Identify accessory digestive organs"]
  },
  {
    id: "urinary",
    name: "Urinary",
    summary: "Kidneys, ureters, bladder and urethra help regulate fluid balance and remove waste.",
    learningGoals: ["Trace urine formation and passage", "Describe kidney roles in homeostasis"]
  },
  {
    id: "reproductive",
    name: "Reproductive",
    summary: "Reproductive anatomy differs between typical female and male anatomical profiles.",
    learningGoals: ["Identify major reproductive structures", "Use accurate, respectful anatomical terminology"]
  },
  {
    id: "endocrine",
    name: "Endocrine",
    summary: "Hormone-producing glands help coordinate growth, metabolism and other body functions.",
    learningGoals: ["Locate major endocrine glands", "Connect selected hormones with their broad functions"]
  },
  {
    id: "lymphatic",
    name: "Lymphatic and immune",
    summary: "Lymphatic vessels and organs support fluid return and immune function.",
    learningGoals: ["Locate major lymphatic organs", "Describe lymph's role in fluid balance"]
  }
] as const;

/**
 * External-source previews: the female source is a trunk atlas and the male
 * URL currently points only to the skeletal system. Verify network loading,
 * performance and framing in the deployed browser before production use.
 */
export const BODY_MODEL_ASSETS: readonly BodyModelAsset[] = [
  {
    profile: "female",
    source: "NIH Human Reference Atlas",
    sourceVersion: "v1.5",
    scope: "Reference female trunk: spine, abdominal and pelvic organs, breast and selected vessels; not a complete head-and-limbs atlas.",
    license: "CC-BY-4.0",
    attribution: "Human Reference Atlas 3D Reference Organ Library, HuBMAP Consortium / NIH (CC BY 4.0), derived from the Visible Human Female dataset of the U.S. National Library of Medicine.",
    sourceUrl: "https://humanatlas.io/3d-reference-library",
    modelUrl: "https://cdn.humanatlas.io/digital-objects/ref-organ/united-female/v1.5/assets/3d-vh-f-united.glb",
    status: "source-verified"
  },
  {
    profile: "male",
    source: "Z-Anatomy / BodyParts3D",
    sourceVersion: "Anatria-3D commit 7830e3eb02851a94fb310ed523e3966cb2aab833",
    scope: "The candidate male atlas is system-split; the skeletal file alone is not a complete body atlas.",
    license: "CC-BY-SA-4.0",
    attribution: "Z-Anatomy - The libre 3D atlas of anatomy - CC-BY-SA 4.0; derived from BodyParts3D - The Database Center for Life Science (DBCLS). Adapted/exported as a system GLB.",
    sourceUrl: "https://github.com/Nurkan1/Anatria-3D/tree/7830e3eb02851a94fb310ed523e3966cb2aab833",
    modelUrl: "https://raw.githubusercontent.com/Nurkan1/Anatria-3D/7830e3eb02851a94fb310ed523e3966cb2aab833/public/anatomy/skeletal_male.glb",
    status: "candidate"
  }
];
