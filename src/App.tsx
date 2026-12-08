import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useMemo, useState } from "react";
import * as THREE from "three";
import { ANATOMY_CATALOG, CAMERA_PRESETS } from "./data/anatomyCatalog";
import type { AnatomyStructure, SystemId } from "./types/anatomy";

const MODEL_URL = "https://cdn.jsdelivr.net/gh/organui/heart-3d@main/public/models/heart.glb";
const systems: {id:SystemId;label:string}[] = [
  {id:"chambers",label:"Chambers"},{id:"great_vessels",label:"Great vessels"},
  {id:"valves",label:"Valves"},{id:"coronary_system",label:"Coronary system"},
  {id:"conduction_septum",label:"Conduction & septum"}
];

function HeartModel(): JSX.Element {
  const gltf = useGLTF(MODEL_URL);
  const model = useMemo(() => {
    const root = gltf.scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(root);
    const size = bounds.getSize(new THREE.Vector3());
    root.scale.setScalar(2.4 / Math.max(size.x, size.y, size.z, 0.001));
    return root;
  }, [gltf.scene]);
  return <primitive object={model} />;
}
useGLTF.preload(MODEL_URL);

export default function App(): JSX.Element {
  const [system, setSystem] = useState<SystemId>("chambers");
  const [selectedId, setSelectedId] = useState<keyof typeof ANATOMY_CATALOG>("left_ventricle");
  const [preset, setPreset] = useState("anterior");
  const structures = Object.values(ANATOMY_CATALOG).filter(s => s.system === system);
  const selected: AnatomyStructure = ANATOMY_CATALOG[selectedId];
  const currentPreset = CAMERA_PRESETS.find(p => p.id === preset) ?? CAMERA_PRESETS[0];

  return <main className="shell">
    <header><span>CARDIO ATLAS · ANATOMY LAB</span><h1>Interactive Heart Explorer</h1><p>Explore a licensed anatomical reference model with a structured learning catalog.</p></header>
    <section className="layout">
      <div className="viewer-column">
        <nav className="preset-bar" aria-label="Camera viewpoints">{CAMERA_PRESETS.map(p => <button key={p.id} className={preset===p.id?"active":""} onClick={()=>setPreset(p.id)}>{p.label}</button>)}</nav>
        <div className="canvas"><Canvas camera={{position:currentPreset.position,fov:38}} dpr={[1,1.5]} gl={{antialias:true,powerPreference:"low-power"}} key={preset}>
          <color attach="background" args={["#07111c"]}/><ambientLight intensity={1.1}/>
          <directionalLight position={[3,4,5]} intensity={2}/><directionalLight position={[-4,1,-3]} intensity={0.8} color="#6bbde8"/>
          <HeartModel/><OrbitControls enableDamping dampingFactor={0.07} minDistance={1.6} maxDistance={8.5}/>
        </Canvas><span className="hint">Drag to orbit · Scroll to zoom</span></div>
      </div>
      <aside><small>STRUCTURE INSPECTOR</small>
        <div className="system-tabs">{systems.map(s=><button key={s.id} className={system===s.id?"active":""} onClick={()=>{setSystem(s.id);const first=Object.values(ANATOMY_CATALOG).find(x=>x.system===s.id);if(first)setSelectedId(first.id as keyof typeof ANATOMY_CATALOG)}}>{s.label}</button>)}</div>
        <label className="structure-label" htmlFor="structure">Structures</label>
        <select id="structure" value={selectedId} onChange={e=>setSelectedId(e.target.value as keyof typeof ANATOMY_CATALOG)}>{structures.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select>
        <h2>{selected.name}</h2><i>{selected.latinName}</i><p>{selected.clinicalFunction}</p><p>{selected.wallThicknessNote}</p>
        <small>Oxygenation: {selected.oxygenation}</small>
        <p className="disclaimer">Structure selection currently updates this catalog inspector. Individual mesh isolation/highlighting awaits verified mesh-name mapping.</p>
      </aside>
    </section>
    <footer>Educational visualization. Not for diagnosis or clinical decision-making.</footer>
  </main>;
}