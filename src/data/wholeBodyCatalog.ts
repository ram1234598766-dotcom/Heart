/**
 * Whole-body anatomy content registry.
 *
 * Model assets are intentionally not declared as available until the exact
 * source files, version, license and attribution are verified and checked in.
 * Keep this registry separate from the heart GLB's structure catalog.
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
  source: "BodyParts3D" | "Z-Anatomy";
  sourceVersion: string;
  license: "CC-BY-4.0" | "CC-BY-SA-4.0";
  attribution: string;
  /** Set only after an asset is added, validated, and its URL is confirmed. */
  modelUrl: string | null;
  status: "planned" | "verified" | "integrated";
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
 * No downloadable whole-body asset is marked integrated in this initial registry.
 * Update only after checking source provenance, license, completeness, format,
 * and browser performance for each exact model file.
 */
export const BODY_MODEL_ASSETS: readonly BodyModelAsset[] = [
  {
    profile: "female",
    source: "BodyParts3D",
    sourceVersion: "unverified",
    license: "CC-BY-4.0",
    attribution: "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.",
    modelUrl: null,
    status: "planned"
  },
  {
    profile: "male",
    source: "BodyParts3D",
    sourceVersion: "unverified",
    license: "CC-BY-4.0",
    attribution: "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.",
    modelUrl: null,
    status: "planned"
  },
  {
    profile: "female",
    source: "Z-Anatomy",
    sourceVersion: "unverified",
    license: "CC-BY-SA-4.0",
    attribution: "Z-Anatomy contributors; attribution and ShareAlike obligations apply to adapted model assets.",
    modelUrl: null,
    status: "planned"
  },
  {
    profile: "male",
    source: "Z-Anatomy",
    sourceVersion: "unverified",
    license: "CC-BY-SA-4.0",
    attribution: "Z-Anatomy contributors; attribution and ShareAlike obligations apply to adapted model assets.",
    modelUrl: null,
    status: "planned"
  }
];
