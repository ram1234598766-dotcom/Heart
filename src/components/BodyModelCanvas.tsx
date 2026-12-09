import { Component, Suspense, useMemo, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import * as THREE from "three";

function ProgressLabel(): JSX.Element {
  const { progress } = useProgress();
  return <Html center><div className="body-model-loading">Loading anatomy · {Math.round(progress)}%</div></Html>;
}

function LoadedBody({ url }: { url: string }): JSX.Element {
  const gltf = useGLTF(url, "/draco/");
  const scene = useMemo(() => {
    const root = gltf.scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(root);
    if (!bounds.isEmpty()) {
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());
      const scale = 2.7 / Math.max(size.x, size.y, size.z, 0.001);
      root.scale.setScalar(scale);
      root.position.copy(center).multiplyScalar(-scale);
    }
    root.traverse(object => {
      if (object instanceof THREE.Mesh) object.frustumCulled = true;
    });
    return root;
  }, [gltf.scene]);
  return <primitive object={scene} dispose={null} />;
}

class BodyLoadBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <div className="body-model-error" role="alert">This model could not be loaded. Check the connection or try again later; the anatomy study topics remain available.</div> : this.props.children; }
}

export default function BodyModelCanvas({ url }: { url: string }): JSX.Element {
  return (
    <div className="body-model-canvas">
      <BodyLoadBoundary><Canvas camera={{ position: [0, 0.1, 3.8], fov: 38, near: 0.01, far: 100 }} dpr={[1, 1.4]} gl={{ antialias: true, powerPreference: "low-power" }}>
        <color attach="background" args={["#07121d"]} />
        <hemisphereLight args={["#e3f1f8", "#172231", 1.7]} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 5, 5]} intensity={2} />
        <directionalLight position={[-4, 1, -3]} intensity={1.1} color="#7dc9e8" />
        <Suspense fallback={<ProgressLabel />}><LoadedBody url={url} /></Suspense>
        <OrbitControls makeDefault enableDamping dampingFactor={0.08} enablePan={false} minDistance={1.3} maxDistance={9} />
      </Canvas></BodyLoadBoundary>
    </div>
  );
}
