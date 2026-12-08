import { Component, Suspense, useEffect, useMemo, useState, type ReactNode } from "react";
import { Canvas, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import * as THREE from "three";
import { ANATOMY_CATALOG, CAMERA_PRESETS, GUIDED_TOUR } from "./data/anatomyCatalog";
import { MALE_SKELETAL_CATALOG } from "./data/maleSkeletalCatalog";
import { MALE_SYSTEM_CATALOGS } from "./data/maleSystemCatalogs";
import type { AnatomyStructure, CameraPresetId, StructureId, SystemId } from "./types/anatomy";

const MODEL_URL = "/models/heart-detailed.glb";
const DRACO_PATH = "/draco/";
const STRUCTURES = Object.values(ANATOMY_CATALOG);

const SYSTEMS: { id: SystemId; label: string; caption: string }[] = [
  { id: "chambers", label: "Chambers", caption: "Right and left atria and ventricles" },
  { id: "valve-leaflets", label: "Valve leaflets", caption: "Aortic, pulmonary and AV leaflets" },
  { id: "papillary-muscles", label: "Papillary muscles", caption: "Selected ventricular support muscles" },
  { id: "great-vessels", label: "Great vessels", caption: "Aorta, venae cavae and pulmonary vessels" },
  { id: "coronary-arteries", label: "Coronary arteries", caption: "Selected coronary branches" },
  { id: "cardiac-veins", label: "Cardiac veins", caption: "Selected veins draining the myocardium" }
];

function structureIdFor(object: THREE.Object3D): StructureId | null {
  for (let current: THREE.Object3D | null = object; current; current = current.parent) {
    const id = current.userData.structureId || current.name;
    if (Object.prototype.hasOwnProperty.call(ANATOMY_CATALOG, id)) return id as StructureId;
  }
  return null;
}

function isVisible(object: THREE.Object3D): boolean {
  for (let current: THREE.Object3D | null = object; current; current = current.parent) {
    if (!current.visible) return false;
  }
  return true;
}

function hasSolidMaterial(object: THREE.Object3D): boolean {
  if (!(object instanceof THREE.Mesh)) return false;
  const materials = Array.isArray(object.material) ? object.material : [object.material];
  return materials.some(material => !material.transparent || material.opacity >= 0.98);
}

function HeartModel({
  selectedId,
  hidden,
  onSelect
}: {
  selectedId: StructureId | null;
  hidden: Set<StructureId>;
  onSelect: (id: StructureId) => void;
}): JSX.Element {
  const gltf = useGLTF(MODEL_URL, DRACO_PATH);
  const { invalidate } = useThree();

  const model = useMemo(() => {
    const root = gltf.scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(root);
    if (!bounds.isEmpty()) {
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());
      const scale = 2.65 / Math.max(size.x, size.y, size.z, 0.001);
      root.scale.setScalar(scale);
      root.position.copy(center).multiplyScalar(-scale);
    }

    // Clone materials before recolouring so the cached GLTF scene remains untouched.
    root.traverse(object => {
      if (!(object instanceof THREE.Mesh)) return;
      object.material = Array.isArray(object.material)
        ? object.material.map(material => material.clone())
        : object.material.clone();
      object.frustumCulled = true;
    });
    return root;
  }, [gltf.scene]);

  useEffect(() => () => {
    // The cloned scene shares cached geometry with useGLTF. Dispose only the
    // per-viewer material clones so retries/unmounts release GPU allocations.
    model.traverse(object => {
      if (!(object instanceof THREE.Mesh)) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach(material => material.dispose());
    });
  }, [model]);

  useEffect(() => {
    const neutral = new THREE.Color("#e9e4df");
    model.traverse(object => {
      if (!(object instanceof THREE.Mesh)) return;
      const id = structureIdFor(object);
      if (!id) return;
      const structure = ANATOMY_CATALOG[id];
      object.visible = !hidden.has(id);
      const ghosted = selectedId !== null && selectedId !== id;
      const materials = Array.isArray(object.material) ? object.material : [object.material];

      materials.forEach(material => {
        if (!(material instanceof THREE.MeshStandardMaterial)) return;
        const base = new THREE.Color(structure.color);
        material.color.copy(ghosted ? base.lerp(neutral, 0.52) : base);
        material.emissive.set(selectedId === id ? structure.color : "#000000");
        material.emissiveIntensity = selectedId === id ? 0.28 : 0;
        material.transparent = ghosted;
        material.opacity = ghosted ? 0.24 : 1;
        material.depthWrite = !ghosted;
        material.roughness = 0.62;
        material.needsUpdate = true;
      });
    });
    invalidate();
  }, [model, selectedId, hidden, invalidate]);

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    if (event.delta > 4) return;
    const hits = event.intersections
      .filter(hit => hit.object instanceof THREE.Mesh && isVisible(hit.object))
      .filter(hit => structureIdFor(hit.object) !== null);
    const hit = hits.find(item => hasSolidMaterial(item.object)) ?? hits[0];
    if (!hit) return;
    const id = structureIdFor(hit.object);
    if (id) onSelect(id);
  }

  return <primitive object={model} dispose={null} onClick={handleClick} />;
}

type MaleSystemId = "skeletal" | "respiratory" | "endocrine" | "renal";
type BodyStructureRecord = { id: string; name: string; node: string; path: readonly string[] };
const MALE_SYSTEM_LABELS: Record<MaleSystemId, string> = { skeletal: "skeletal", respiratory: "respiratory", endocrine: "endocrine", renal: "urinary" };
const MALE_SYSTEM_STRUCTURE_COUNTS: Record<MaleSystemId, number> = { skeletal: 335, respiratory: 34, endocrine: 6, renal: 8 };
const MALE_SYSTEM_ASSET_URLS: Record<MaleSystemId, string> = {
  skeletal: "/anatomy/anatria3d/male/skeletal_male.glb",
  respiratory: "/anatomy/anatria3d/male/respiratory_male.glb",
  endocrine: "/anatomy/anatria3d/male/endocrine_male.glb",
  renal: "/anatomy/anatria3d/male/renal_male.glb"
};

function MaleSystemModel({
  selectedNode,
  onSelect,
  system,
  catalog
}: {
  selectedNode: string | null;
  onSelect: (node: string) => void;
  system: MaleSystemId;
  catalog: readonly BodyStructureRecord[];
}): JSX.Element {
  const gltf = useGLTF(MALE_SYSTEM_ASSET_URLS[system], DRACO_PATH);
  const { invalidate } = useThree();
  const model = useMemo(() => {
    const root = gltf.scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(root);
    if (!bounds.isEmpty()) {
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());
      const scale = 2.8 / Math.max(size.x, size.y, size.z, 0.001);
      root.scale.setScalar(scale);
      root.position.copy(center).multiplyScalar(-scale);
    }
    root.traverse(object => {
      if (!(object instanceof THREE.Mesh)) return;
      object.material = Array.isArray(object.material)
        ? object.material.map(material => material.clone())
        : object.material.clone();
      object.frustumCulled = true;
    });
    return root;
  }, [gltf.scene]);

  useEffect(() => () => {
    // Each system is loaded on demand. Clear its GLTF cache and release cloned
    // materials plus shared geometry when the user switches systems or modes.
    model.traverse(object => {
      if (!(object instanceof THREE.Mesh)) return;
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach(material => material.dispose());
    });
    useGLTF.clear(MALE_SYSTEM_ASSET_URLS[system]);
  }, [model, system]);

  useEffect(() => {
    model.traverse(object => {
      if (!(object instanceof THREE.Mesh)) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach(material => {
        if (!(material instanceof THREE.MeshStandardMaterial)) return;
        const active = selectedNode !== null && object.name === selectedNode;
        material.color.set(active ? "#f0a17f" : "#d8d0c5");
        material.emissive.set(active ? "#9c4933" : "#000000");
        material.emissiveIntensity = active ? 0.22 : 0;
        material.roughness = 0.72;
        material.needsUpdate = true;
      });
    });
    invalidate();
  }, [model, selectedNode, invalidate]);

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    if (event.delta > 4) return;
    for (let current: THREE.Object3D | null = event.object; current; current = current.parent) {
      if (catalog.some(item => item.node === current?.name)) {
        onSelect(current.name);
        return;
      }
    }
  }

  return <primitive object={model} dispose={null} onClick={handleClick} />;
}

function MaleSystemViewer({
  selectedNode,
  onSelect,
  lowMemory,
  retryKey,
  onRetry,
  system
}: {
  selectedNode: string | null;
  onSelect: (node: string) => void;
  lowMemory: boolean;
  retryKey: number;
  onRetry: () => void;
  system: MaleSystemId;
}): JSX.Element {
  const catalog: readonly BodyStructureRecord[] = system === "skeletal" ? MALE_SKELETAL_CATALOG : MALE_SYSTEM_CATALOGS[system];
  const [search, setSearch] = useState("");
  const filteredStructures = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return catalog;
    return catalog.filter(item => item.name.toLowerCase().includes(query) || item.path.join(" ").toLowerCase().includes(query));
  }, [catalog, search]);
  const selectedStructure = catalog.find(item => item.node === selectedNode) ?? null;
  return (
    <div className="body-skeletal-layout">
      <div className="body-skeletal-canvas model-stage">
        <ModelErrorBoundary key={retryKey} onRetry={onRetry}>
          <Canvas
            frameloop="demand"
            dpr={lowMemory ? 1 : [1, 1.25]}
            camera={{ position: [0, 0, 5], fov: 38, near: 0.1, far: 100 }}
            gl={{ antialias: !lowMemory, powerPreference: "low-power", alpha: true }}
          >
            <color attach="background" args={["#0b1723"]} />
            <ambientLight intensity={1.65} />
            <directionalLight position={[4, 6, 5]} intensity={2.1} />
            <directionalLight position={[-4, -2, -3]} intensity={0.7} />
            <Suspense fallback={<ModelProgress />}>
              <MaleSystemModel selectedNode={selectedNode} onSelect={onSelect} system={system} catalog={catalog} />
            </Suspense>
            <OrbitControls makeDefault enableDamping={false} minDistance={2.4} maxDistance={9} />
          </Canvas>
        </ModelErrorBoundary>
        <span className="orientation-note">DRAG TO ROTATE · SCROLL TO ZOOM</span>
      </div>
      <div className="body-skeletal-list">
        <div className="body-skeletal-list-heading">
          <strong>{system === "skeletal" ? "Skeletal structures" : system === "respiratory" ? "Respiratory structures" : system === "endocrine" ? "Endocrine structures" : "Urinary structures"}</strong>
          <span>{filteredStructures.length} / {catalog.length}</span>
        </div>
        <input className="body-skeletal-search" type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Find a structure or region…" aria-label="Search anatomical structures" />
        <div className="body-skeletal-scroll">
          {filteredStructures.map(item => (
            <button
              type="button"
              key={item.id}
              className={selectedNode === item.node ? "body-bone-item active" : "body-bone-item"}
              aria-pressed={selectedNode === item.node}
              onClick={() => onSelect(item.node)}
            >
              <span>{item.name}</span>
              <small>{item.path.join(" · ")}</small>
            </button>
          ))}
        </div>
        <div className="body-bone-details" aria-live="polite">
          <strong>{selectedStructure?.name ?? "Select a structure"}</strong>
          <small>{selectedStructure?.path.join(" · ") ?? "Choose a structure from the list or the 3D model."}</small>
        </div>
      </div>
    </div>
  );
}

function CameraRig({ preset }: { preset: CameraPresetId }): null {
  const { camera, invalidate } = useThree();
  useEffect(() => {
    const view = CAMERA_PRESETS.find(item => item.id === preset) ?? CAMERA_PRESETS[0];
    camera.position.set(...view.position);
    camera.up.set(0, 1, 0);
    camera.lookAt(...view.target);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, preset, invalidate]);
  return null;
}

function ModelProgress(): JSX.Element {
  const { progress } = useProgress();
  const percentage = Math.round(progress);
  return (
    <Html center>
      <div
        className="model-progress"
        role="progressbar"
        aria-label="Preparing anatomical model"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        aria-valuetext={`${percentage}% loaded`}
      >
        <span className="spinner" aria-hidden="true" />
        <span>Preparing anatomical model</span>
        <strong>{percentage}%</strong>
      </div>
    </Html>
  );
}

class ModelErrorBoundary extends Component<
  { children: ReactNode; onRetry: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="model-fallback" role="alert">
          <span className="fallback-icon">!</span>
          <h2>3D model unavailable</h2>
          <p>The anatomy text remains available. Check the connection and retry the model.</p>
          <button className="button primary" onClick={this.props.onRetry}>Retry 3D model</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    // Safari versions before addEventListener support use addListener instead.
    if (typeof media.addEventListener === "function") media.addEventListener("change", update);
    else media.addListener(update);
    return () => {
      if (typeof media.removeEventListener === "function") media.removeEventListener("change", update);
      else media.removeListener(update);
    };
  }, []);
  return reduced;
}

function StructureCard({
  structure,
  active,
  hidden,
  onClick
}: {
  structure: AnatomyStructure;
  active: boolean;
  hidden: boolean;
  onClick: () => void;
}): JSX.Element {
  return (
    <button className={`structure-card ${active ? "active" : ""} ${hidden ? "is-hidden" : ""}`} onClick={onClick} aria-pressed={active}>
      <span className="structure-swatch" style={{ background: structure.color }} />
      <span className="structure-card-copy">
        <strong>{structure.name}</strong>
        <small>{structure.group}</small>
      </span>
      <span className="structure-indicator" aria-label={hidden ? "Hidden" : "Visible"}>{hidden ? "○" : "●"}</span>
    </button>
  );
}

export default function App(): JSX.Element {
  const [lowMemory, setLowMemory] = useState(true);
  const [labMode, setLabMode] = useState<"heart" | "body">("heart");
  const [bodySex, setBodySex] = useState<"male" | "female">("male");
  const [bodySystem, setBodySystem] = useState("Cardiovascular");
  const [bodyRegion, setBodyRegion] = useState("Whole body");
  const [selectedBodyStructure, setSelectedBodyStructure] = useState<string | null>(null);
  const [bodyModelRetry, setBodyModelRetry] = useState(0);

  const bodySystemDescriptions: Record<string, string> = {
    Cardiovascular: "The heart's right side sends blood through the pulmonary circuit to the lungs; the left side drives the systemic circuit. Arteries carry blood away from the heart, veins return it, and capillaries allow exchange with tissues.",
    Respiratory: "The nose, pharynx, larynx, trachea, bronchi and lungs conduct air. Gas exchange occurs across the thin alveolar-capillary membrane, where oxygen enters blood and carbon dioxide leaves it.",
    Digestive: "The mouth, oesophagus, stomach and intestines move and break down food. The liver, gallbladder and pancreas support digestion; most nutrient absorption occurs in the small intestine, while the large intestine absorbs water and forms stool.",
    Urinary: "The kidneys filter blood and regulate water, electrolytes and acid-base balance while producing urine. Ureters carry urine to the bladder, which stores it before it leaves through the urethra.",
    Nervous: "The brain and spinal cord form the central nervous system; peripheral nerves connect them to the rest of the body. Sensory pathways carry information inward and motor pathways help coordinate responses.",
    Skeletal: "Bones, cartilage, ligaments and joints support the body, protect organs and provide levers for movement. Bone marrow forms blood cells, while bone tissue stores minerals such as calcium and phosphate.",
    Muscular: "Skeletal muscles move the skeleton and help maintain posture; smooth muscle moves material through organs and controls vessel diameter; cardiac muscle contracts to pump blood.",
    Endocrine: "The hypothalamus, pituitary, thyroid, parathyroids, adrenal glands, pancreatic islets and gonads release hormones. These chemical signals help regulate growth, energy use, stress responses and reproduction.",
    Reproductive: "Reproductive anatomy includes internal and external organs that produce gametes and support reproductive processes. Structures and functions vary with the individual's anatomy and developmental stage.",
    Lymphatic: "Lymphatic capillaries and vessels return excess tissue fluid to the bloodstream. Lymph nodes filter lymph, while the spleen, thymus and other lymphoid tissues support immune-cell development and responses.",
    Integumentary: "The skin, hair, nails and associated glands form a protective barrier. The system helps limit water loss, detect environmental stimuli and regulate body temperature."
  };
  const bodyRegionDescriptions: Record<string, string> = {
    "Whole body": "Orientation: the axial region (head, neck and trunk) connects with the upper and lower limbs. Use this overview to place each regional system in context.",
    "Head & neck": "The head contains the brain and special-sense organs. The neck carries the airway, food passage, major blood vessels, nerves and the cervical spine between the head and thorax.",
    Thorax: "The thoracic cavity contains the lungs and mediastinum. The mediastinum houses the heart, great vessels, trachea, oesophagus and other structures; the ribs and sternum protect the chest.",
    Abdomen: "The abdominal cavity contains much of the digestive tract, liver, spleen, pancreas and kidneys. The diaphragm forms its roof, and the abdominal wall supports and protects its contents.",
    Pelvis: "The pelvis connects the trunk to the lower limbs. It contains the urinary bladder, portions of the reproductive system and the terminal digestive tract; exact organ anatomy varies between individuals.",
    "Upper limbs": "The upper limb is organised into shoulder, arm, forearm, wrist and hand. The shoulder girdle attaches it to the axial skeleton; nerves and vessels travel from the neck and axilla into the limb.",
    "Lower limbs": "The lower limb is organised into hip, thigh, leg, ankle and foot. The hip joint transfers body weight to the limb, while the knee and ankle support mobility and balance."
  };
  useEffect(() => {
    const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const compactScreen = window.matchMedia("(max-width: 680px)");
    // Keep conservative graphics settings when the browser does not expose deviceMemory.
    // Only opt into the higher render tier when the device reports more than 4 GB.
    const updateGraphicsTier = () => {
      setLowMemory(compactScreen.matches || typeof deviceMemory !== "number" || deviceMemory <= 4);
    };

    updateGraphicsTier();
    // Retain viewport-tier updates on older Safari releases as well.
    if (typeof compactScreen.addEventListener === "function") compactScreen.addEventListener("change", updateGraphicsTier);
    else compactScreen.addListener(updateGraphicsTier);
    return () => {
      if (typeof compactScreen.removeEventListener === "function") compactScreen.removeEventListener("change", updateGraphicsTier);
      else compactScreen.removeListener(updateGraphicsTier);
    };
  }, []);
  const [system, setSystem] = useState<SystemId>("chambers");
  const [selectedId, setSelectedId] = useState<StructureId | null>("right-atrium");
  const [hidden, setHidden] = useState<Set<StructureId>>(() => new Set());
  const [preset, setPreset] = useState<CameraPresetId>("anterior");
  const [query, setQuery] = useState("");
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [modelAttempt, setModelAttempt] = useState(0);
  const reducedMotion = useReducedMotion();

  const structures = useMemo(
    () => STRUCTURES.filter(item => item.system === system && `${item.name} ${item.sourceName} ${item.latinName}`.toLowerCase().includes(query.toLowerCase())),
    [system, query]
  );
  const selected = selectedId ? ANATOMY_CATALOG[selectedId] : null;
  const visibleCount = STRUCTURES.length - hidden.size;
  const male3DSystem = bodySex === "male" ? ({ Skeletal: "skeletal", Respiratory: "respiratory", Endocrine: "endocrine", Urinary: "renal" } as Record<string, MaleSystemId>)[bodySystem] : undefined;

  function chooseStructure(id: StructureId) {
    setSelectedId(id);
    setSystem(ANATOMY_CATALOG[id].system);
    setTourIndex(null);
  }

  function chooseSystem(id: SystemId) {
    setSystem(id);
    const first = STRUCTURES.find(item => item.system === id);
    if (first) {
      setSelectedId(first.id);
      setTourIndex(null);
    }
  }

  function isolate(id: StructureId) {
    setHidden(new Set(STRUCTURES.filter(item => item.id !== id).map(item => item.id)));
  }

  function toggleHidden(id: StructureId) {
    setHidden(previous => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function restoreAll() {
    setHidden(new Set());
  }

  function applyTourStep(index: number) {
    const step = GUIDED_TOUR[index];
    setTourIndex(index);
    setSelectedId(step.structureId);
    setSystem(ANATOMY_CATALOG[step.structureId].system);
    setPreset(step.view);
    setHidden(step.isolate
      ? new Set(STRUCTURES.filter(item => item.id !== step.structureId).map(item => item.id))
      : new Set());
  }

  function resetExplorer() {
    setSelectedId("right-atrium");
    setSystem("chambers");
    setHidden(new Set());
    setPreset("anterior");
    setTourIndex(null);
    setQuery("");
  }

  function retryModel() {
    useGLTF.clear(MODEL_URL);
    setModelAttempt(attempt => attempt + 1);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="./" aria-label="Cardio Atlas home">
          <span className="brand-mark" aria-hidden="true">♥</span>
          <span className="brand-copy">
            <strong>Cardio Atlas</strong>
            <small>ANATOMY · PHYSIOLOGY · EXPLORATION</small>
          </span>
        </a>
        <div className="topbar-meta">
          <span className="status-pill"><i /> Interactive anatomy atlas</span>
          <button className="button primary" onClick={() => setLabMode(mode => mode === "heart" ? "body" : "heart")}>{labMode === "heart" ? "Open full-body lab" : "Return to heart lab"}</button>
          <span className="quality-pill">{lowMemory ? "Eco graphics" : "Balanced graphics"}</span>
        </div>
      </header>

      <section className="intro">
        <div>
          <span className="eyebrow">A STUDY SPACE FOR HUMAN ANATOMY</span>
          <h1>{labMode === "heart" ? "Explore the heart, layer by layer." : "Explore the human body by system."}</h1>
          <p>{labMode === "heart" ? "Explore a detailed, licensed heart reference model with selectable chambers, valve leaflets, papillary muscles, great vessels and cardiac vessels." : "Explore four connected male 3D systems—skeletal, respiratory, endocrine and urinary—alongside schematic navigation for the remaining systems. The female profile remains a schematic."}</p>
        </div>
        <div className="intro-stat">
          <strong>{labMode === "heart" ? STRUCTURES.length : "4"}</strong>
          <span>{labMode === "heart" ? "selectable heart structures" : "male 3D systems connected"}</span>
        </div>
      </section>

      {labMode === "heart" && (
      <section className="workspace">
        <div className="viewer-panel">
          <div className="viewer-heading">
            <div>
              <span className="eyebrow">3D ANATOMY VIEWER</span>
              <h2>{selected?.name ?? "The human heart"}</h2>
              <p>{visibleCount} of {STRUCTURES.length} model structures visible · Drag to rotate, scroll or pinch to zoom</p>
            </div>
            <span className="live-indicator"><i /> MODEL VIEW</span>
          </div>

          <div className="model-stage">
            <ModelErrorBoundary key={modelAttempt} onRetry={retryModel}>
              <Canvas
                camera={{ position: [0, 0.05, 3.5], fov: 37, near: 0.1, far: 100 }}
                dpr={lowMemory ? [1, 1] : [1, 1.35]}
                frameloop="demand"
                gl={{ antialias: !lowMemory, powerPreference: "low-power", alpha: false }}
              >
                <color attach="background" args={["#07121d"]} />
                <hemisphereLight args={["#dcecf5", "#172231", 1.5]} />
                <ambientLight intensity={0.62} />
                <directionalLight position={[4, 5, 5]} intensity={2.05} color="#fff0e5" />
                <directionalLight position={[-4, 1, -3]} intensity={1.05} color="#79bfe4" />
                <directionalLight position={[0, -4, 2]} intensity={0.42} color="#f18b86" />
                <Suspense fallback={<ModelProgress />}>
                  <HeartModel selectedId={selectedId} hidden={hidden} onSelect={chooseStructure} />
                </Suspense>
                <CameraRig preset={preset} />
                <OrbitControls
                  makeDefault
                  enableDamping={!reducedMotion}
                  dampingFactor={0.075}
                  enablePan={false}
                  minDistance={1.55}
                  maxDistance={8.2}
                  rotateSpeed={0.62}
                  zoomSpeed={0.82}
                />
              </Canvas>
            </ModelErrorBoundary>

            {selected && (
              <div className="selection-chip">
                <span className="structure-swatch" style={{ background: selected.color }} />
                <span>{selected.name}</span>
                <button aria-label="Clear structure selection" onClick={() => setSelectedId(null)}>×</button>
              </div>
            )}

            <div className="stage-controls">
              <div className="view-switcher" role="group" aria-label="Camera views">
                {CAMERA_PRESETS.map(view => (
                  <button key={view.id} className={preset === view.id ? "active" : ""} onClick={() => setPreset(view.id)}>{view.label}</button>
                ))}
              </div>
              <button className="reset-view" onClick={resetExplorer} aria-label="Reset explorer">↺ <span>Reset</span></button>
            </div>
            <div className="orientation-note">ANTERIOR · POSTERIOR · PATIENT LEFT</div>
          </div>

          <div className="viewer-foot">
            <span><i className="key-dot blue" /> Oxygen-poor blood is conventionally shown in blue</span>
            <span><i className="key-dot red" /> Oxygen-rich blood is conventionally shown in red</span>
          </div>
        </div>

        <aside className="inspector">
          <div className="inspector-top">
            <div>
              <span className="eyebrow">ANATOMY INSPECTOR</span>
              <h2>Explore structures</h2>
            </div>
            <span className="count-badge">{STRUCTURES.length} mapped</span>
          </div>

          <div className="system-tabs" role="tablist" aria-label="Anatomical groups">
            {SYSTEMS.map(item => (
              <button key={item.id} role="tab" aria-selected={system === item.id} className={system === item.id ? "active" : ""} onClick={() => chooseSystem(item.id)}>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <p className="system-caption">{SYSTEMS.find(item => item.id === system)?.caption}</p>

          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a structure…" />
            {query && <button onClick={() => setQuery("")} aria-label="Clear search">×</button>}
          </label>

          <div className="structure-list" aria-label="Available model structures">
            {structures.length ? structures.map(item => (
              <StructureCard key={item.id} structure={item} active={selectedId === item.id} hidden={hidden.has(item.id)} onClick={() => chooseStructure(item.id)} />
            )) : <p className="empty-list">No matching structures in this group.</p>}
          </div>

          {selected ? (
            <section className="detail-card" aria-live="polite">
              <div className="detail-label">SELECTED STRUCTURE</div>
              <div className="detail-title-row">
                <span className="large-swatch" style={{ background: selected.color }} />
                <h3>{selected.name}</h3>
              </div>
              <p>{selected.clinicalFunction}</p>
              <div className="detail-note">{selected.note}</div>
              <div className="detail-meta"><span>{selected.latinName}</span><span>{selected.group}</span></div>
              <div className="detail-actions">
                <button onClick={() => toggleHidden(selected.id)}>{hidden.has(selected.id) ? "Show structure" : "Hide"}</button>
                <button onClick={() => isolate(selected.id)}>Isolate</button>
                <button onClick={restoreAll}>Restore all</button>
              </div>
            </section>
          ) : (
            <div className="detail-empty">Select a structure in the model or list to see its details.</div>
          )}

          <section className="tour-card">
            <div className="tour-topline"><span className="eyebrow">GUIDED EXPLORATION</span><span>{tourIndex === null ? `${GUIDED_TOUR.length} stops` : `${tourIndex + 1} / ${GUIDED_TOUR.length}`}</span></div>
            <h3>{tourIndex === null ? "Take a short tour" : GUIDED_TOUR[tourIndex].title}</h3>
            <p>{tourIndex === null ? "Follow blood through the chambers, valve leaflets, great vessels and coronary supply." : GUIDED_TOUR[tourIndex].explanation}</p>
            <div className="tour-actions">
              <button className="button primary" onClick={() => applyTourStep(tourIndex === null ? 0 : (tourIndex + 1) % GUIDED_TOUR.length)}>{tourIndex === null ? "Start tour" : tourIndex === GUIDED_TOUR.length - 1 ? "Restart tour" : "Next stop"} <span>→</span></button>
              {tourIndex !== null && <button className="text-button" onClick={() => { setTourIndex(null); restoreAll(); }}>End tour</button>}
            </div>
          </section>
        </aside>
      </section>

      )}
      {labMode === "body" && (
        <section className="workspace full-body-lab" aria-label="Full-body anatomy lab">
          <div className="viewer-panel">
            <div className="viewer-heading"><div><span className="eyebrow">FULL-BODY ANATOMY LAB</span><h2>{bodySex === "male" ? "Male" : "Female"} anatomy · {bodyRegion}</h2><p>Educational overview. Select a system or region to explore the available anatomy.</p></div></div>
            <div className="model-stage body-stage">
              {!male3DSystem && (
              <svg viewBox="0 0 360 560" role="group" aria-label={`${bodySex} body-region selector schematic`} aria-describedby="body-region-help" className="body-schematic">
                <g fill="#b9c9d8" stroke="#e3edf5" strokeWidth="2">
                  <circle cx="180" cy="52" r="34"/><path d="M151 91 Q125 105 119 145 L103 244 Q100 260 113 264 Q125 267 130 250 L145 165 L148 256 L138 389 Q137 405 151 407 Q164 408 166 391 L180 283 L194 391 Q196 408 209 407 Q223 405 222 389 L212 256 L215 165 L230 250 Q235 267 247 264 Q260 260 257 244 L241 145 Q235 105 209 91 Z"/>
                  <path d="M145 404 L138 515 Q137 535 151 536 Q165 537 168 516 L180 438 L192 516 Q195 537 209 536 Q223 535 222 515 L215 404 Z"/>
                </g>
                <g fill={bodySystem === "Cardiovascular" ? "#e35c68" : "#71889d"} stroke="#f5a3a8" strokeWidth="2"><path d="M180 146 C155 127 137 151 150 174 L180 204 L210 174 C223 151 205 127 180 146Z"/><path d="M180 153 L180 126 M180 126 Q168 111 160 121 M180 126 Q192 111 200 121" fill="none" strokeWidth="5"/></g>
                <g fill={bodySystem === "Respiratory" ? "#62b8d1" : "#8198aa"} stroke="#d8e6ef" strokeWidth="1.5"><path d="M169 126 Q144 116 143 150 L148 184 Q162 194 174 177 Z"/><path d="M191 126 Q216 116 217 150 L212 184 Q198 194 186 177 Z"/></g>
                <g fill={bodySystem === "Digestive" ? "#dba45f" : "#8198aa"} stroke="#d8e6ef" strokeWidth="1.5"><path d="M155 218 Q180 204 205 218 L207 273 Q180 289 153 273Z"/><path d="M158 230 Q180 220 202 230 M158 243 Q180 233 202 243 M158 256 Q180 246 202 256" fill="none"/></g>
                <g fill={bodySystem === "Urinary" ? "#68bba1" : "#8198aa"} stroke="#d8e6ef" strokeWidth="1.5"><ellipse cx="157" cy="284" rx="12" ry="19"/><ellipse cx="203" cy="284" rx="12" ry="19"/><path d="M157 303 L180 328 L203 303" fill="none"/></g>
                <g fill="none" stroke={bodySystem === "Nervous" ? "#d7bb65" : "#8198aa"} strokeWidth="5"><path d="M180 88 L180 392 M180 115 L151 149 M180 115 L209 149 M180 270 L151 350 M180 270 L209 350"/></g>
                <g fill="none" stroke={bodySex === "female" ? "#c9a8df" : "#8daecb"} strokeWidth="3" opacity=".9" aria-label={`${bodySex} schematic pelvic outline`}><path d={bodySex === "female" ? "M145 314 Q126 330 139 355 L161 374 L180 364 L199 374 L221 355 Q234 330 215 314 M161 374 L154 393 M199 374 L206 393" : "M150 316 L139 348 L160 367 L180 361 L200 367 L221 348 L210 316 M160 367 L155 389 M200 367 L205 389"} /></g>
                <g fill="none" stroke="#8de0ff" strokeWidth="2.5" strokeDasharray="5 4">
                  {bodyRegion === "Head & neck" && <ellipse cx="180" cy="85" rx="43" ry="62" />}
                  {bodyRegion === "Thorax" && <ellipse cx="180" cy="174" rx="76" ry="83" />}
                  {bodyRegion === "Abdomen" && <ellipse cx="180" cy="267" rx="48" ry="58" />}
                  {bodyRegion === "Pelvis" && <ellipse cx="180" cy="337" rx="49" ry="40" />}
                  {bodyRegion === "Upper limbs" && <><ellipse cx="117" cy="230" rx="25" ry="105" /><ellipse cx="243" cy="230" rx="25" ry="105" /></>}
                  {bodyRegion === "Lower limbs" && <><ellipse cx="158" cy="458" rx="23" ry="93" /><ellipse cx="202" cy="458" rx="23" ry="93" /></>}
                  {bodyRegion === "Whole body" && <rect x="99" y="14" width="162" height="528" rx="76" />}
                </g>
                <g fill="transparent" stroke="transparent" strokeWidth="1" aria-label="Choose an anatomical region">
                  <ellipse cx="180" cy="85" rx="43" ry="62" role="button" tabIndex={0} aria-label="Select Head & neck" aria-pressed={bodyRegion === "Head & neck"} onClick={() => setBodyRegion("Head & neck")} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setBodyRegion("Head & neck"); } }} />
                  <ellipse cx="180" cy="174" rx="76" ry="83" role="button" tabIndex={0} aria-label="Select Thorax" aria-pressed={bodyRegion === "Thorax"} onClick={() => setBodyRegion("Thorax")} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setBodyRegion("Thorax"); } }} />
                  <ellipse cx="180" cy="267" rx="48" ry="58" role="button" tabIndex={0} aria-label="Select Abdomen" aria-pressed={bodyRegion === "Abdomen"} onClick={() => setBodyRegion("Abdomen")} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setBodyRegion("Abdomen"); } }} />
                  <ellipse cx="180" cy="337" rx="49" ry="40" role="button" tabIndex={0} aria-label="Select Pelvis" aria-pressed={bodyRegion === "Pelvis"} onClick={() => setBodyRegion("Pelvis")} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setBodyRegion("Pelvis"); } }} />
                  <ellipse cx="117" cy="230" rx="25" ry="105" role="button" tabIndex={0} aria-label="Select right upper limb (viewer left)" aria-pressed={bodyRegion === "Upper limbs"} onClick={() => setBodyRegion("Upper limbs")} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setBodyRegion("Upper limbs"); } }} />
                  <ellipse cx="243" cy="230" rx="25" ry="105" role="button" tabIndex={0} aria-label="Select left upper limb (viewer right)" aria-pressed={bodyRegion === "Upper limbs"} onClick={() => setBodyRegion("Upper limbs")} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setBodyRegion("Upper limbs"); } }} />
                  <ellipse cx="158" cy="458" rx="23" ry="93" role="button" tabIndex={0} aria-label="Select right lower limb (viewer left)" aria-pressed={bodyRegion === "Lower limbs"} onClick={() => setBodyRegion("Lower limbs")} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setBodyRegion("Lower limbs"); } }} />
                  <ellipse cx="202" cy="458" rx="23" ry="93" role="button" aria-label="Select left lower limb (viewer right)" aria-pressed={bodyRegion === "Lower limbs"} tabIndex={0} onClick={() => setBodyRegion("Lower limbs")} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setBodyRegion("Lower limbs"); } }} />
                </g>
              </svg>
              )}
              {male3DSystem && (
                <MaleSystemViewer
                  selectedNode={selectedBodyStructure}
                  onSelect={setSelectedBodyStructure}
                  lowMemory={lowMemory}
                  retryKey={bodyModelRetry}
                  onRetry={() => { if (male3DSystem) useGLTF.clear(MALE_SYSTEM_ASSET_URLS[male3DSystem]); setBodyModelRetry(value => value + 1); }}
                  system={male3DSystem}
                />
              )}
              <p className="body-region-help" id="body-region-help">{male3DSystem ? "The 3D viewer shows the selected male anatomy system. Select a structure from the list or directly on the model." : "Choose a highlighted region with a pointer, or focus a region and press Enter or Space. The system selector changes illustrative emphasis; it does not load organ-level anatomy."}</p>
              {!(bodySex === "male" && bodySystem === "Skeletal") && (
              <div className="body-legend" aria-label="Schematic highlight legend">
                <span><i className="legend-system" aria-hidden="true" /> System emphasis (illustrated systems only)</span>
                <span><i className="legend-region" aria-hidden="true" /> Selected region outline</span>
                <span className="legend-note">Illustrative shapes only; not an anatomical model.</span>
              </div>
              )}
              <div className="body-controls">
                <label>Profile <select value={bodySex} onChange={event => { setBodySex(event.target.value as "male" | "female"); setSelectedBodyStructure(null); }}><option value="male">Male</option><option value="female">Female</option></select></label>
                <label>Anatomical system <select value={bodySystem} onChange={event => { setBodySystem(event.target.value); setSelectedBodyStructure(null); }}>{["Cardiovascular","Respiratory","Digestive","Urinary","Nervous","Skeletal","Muscular","Endocrine","Reproductive","Lymphatic","Integumentary"].map(name => <option key={name}>{name}</option>)}</select></label>
                <label>Body region (schematic) <select value={bodyRegion} disabled={Boolean(male3DSystem)} onChange={event => setBodyRegion(event.target.value)}>{["Whole body","Head & neck","Thorax","Abdomen","Pelvis","Upper limbs","Lower limbs"].map(name => <option key={name}>{name}</option>)}</select></label>
                <button type="button" className="body-reset" onClick={() => { setBodySex("male"); setBodySystem("Cardiovascular"); setBodyRegion("Whole body"); setSelectedBodyStructure(null); }}>Reset body view</button>
              </div>
              <p className="body-system-availability" aria-live="polite">{bodySex === "female" ? "Female profile: the reference dataset covers the trunk only (264 structures); it does not include a complete female head or limbs, and no female 3D asset is connected yet." : male3DSystem ? `Male ${MALE_SYSTEM_LABELS[male3DSystem]} 3D asset connected (${MALE_SYSTEM_STRUCTURE_COUNTS[male3DSystem]} manifest-linked structures). The other male systems are not imported yet.` : "Male profile: only four selected system assets are currently imported and connected; the remaining categories are schematic or text-only."}</p>
              <div className="body-context" aria-live="polite"><strong>{bodySystem}</strong><p>{bodySystemDescriptions[bodySystem]}</p><p className="body-system-availability">{male3DSystem ? "This male system has a connected, lazily loaded 3D model. It is a selected subset of the upstream atlas, not a complete representation of every structure in the system." : ["Cardiovascular", "Respiratory", "Digestive", "Urinary", "Nervous"].includes(bodySystem) ? "This system has a simplified illustrative highlight in the schematic; it is not a complete organ or tissue representation." : "This system is currently a text-only catalogue entry. Its structures are not drawn or selectable in this schematic."}</p><strong>{bodyRegion}</strong><p>{bodyRegionDescriptions[bodyRegion]}</p><p className="body-disclaimer">{male3DSystem ? "This is one male system only, not a complete 3D body. The female reference asset has not been imported; the female profile remains a schematic." : "This panel is a schematic navigation preview—not a realistic, selectable 3D body. A limited set of male systems has connected 3D assets."}</p></div>
            </div>
          </div>
        </section>
      )}
      <section className="learning-strip">
        {labMode === "heart" ? (
          <>
            <div><span className="eyebrow">BLOOD FLOW · IN ONE LINE</span><p>Body → right atrium → right ventricle → pulmonary trunk → lungs → pulmonary veins → left atrium → left ventricle → aorta → body</p></div>
            <div className="flow-note">This heart-focused subset is not complete: some AV valve leaflets, papillary muscles, peripheral branches, conduction tissue and full septal detail are absent. Blood-flow colouring is illustrative, not natural tissue colour.</div>
          </>
        ) : (
          <>
            <div><span className="eyebrow">BODY SYSTEMS · OVERVIEW</span><p>Explore the illustrated system categories and body regions using the schematic controls.</p></div>
            <div className="flow-note">The full-body panel is a navigation schematic. It does not display connected 3D organs or anatomical relationships.</div>
          </>
        )}
      </section>

      <footer className="site-footer">
        <div><strong>Model credit</strong> · BodyParts3D / DBCLS · Z-Anatomy · Anatria3D adaptation. The React model is CC BY-SA 4.0.</div>
        <div><a href="https://github.com/ram1234598766-dotcom/Heart/blob/main/MODEL_ATTRIBUTION.md" target="_blank" rel="noreferrer">Model provenance & attribution ↗</a><span>Educational use only · Not for diagnosis or clinical decisions</span></div>
      </footer>
    </main>
  );
}
