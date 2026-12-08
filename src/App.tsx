import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";
import { ANATOMY_CATALOG } from "./data/anatomyCatalog";

const MODEL_URL = "https://cdn.jsdelivr.net/gh/organui/heart-3d@main/public/models/heart.glb";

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
  const featured = ANATOMY_CATALOG.left_ventricle;
  return <main className="shell">
    <header><span> CARDIO ATLAS · ANATOMY LAB </span><h1>Interactive Heart Explorer</h1></header>
    <section className="layout">
      <div className="canvas"><Canvas camera={{ position: [0, 0.2, 3.5], fov: 38 }} dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: "low-power" }}>
        <color attach="background" args={["#07111c"]}/><ambientLight intensity={1.1}/>
        <directionalLight position={[3, 4, 5]} intensity={2}/><directionalLight position={[-4, 1, -3]} intensity={0.8} color="#6bbde8"/>
        <HeartModel/><OrbitControls enableDamping dampingFactor={0.07} minDistance={1.6} maxDistance={8.5}/>
      </Canvas><span className="hint">Drag to orbit · Scroll to zoom</span></div>
      <aside><small>STRUCTURE INSPECTOR</small><h2>{featured.name}</h2><i>{featured.latinName}</i><p>{featured.clinicalFunction}</p><p>{featured.wallThicknessNote}</p><small>Oxygenation: {featured.oxygenation}</small></aside>
    </section>
    <footer>Educational visualization. Not for diagnosis or clinical decision-making.</footer>
  </main>;
}