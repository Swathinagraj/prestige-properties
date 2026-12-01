
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
    OrbitControls,
    useGLTF,
    Center,
    Environment,
    Html
} from '@react-three/drei';

const MODEL_URL = `${import.meta.env.BASE_URL}models/3bhk-house-on-a-60-x-120-ft-plot-3d-model.glb`;

function HouseModel() {
    const { scene } = useGLTF(MODEL_URL);

    return (
        <Center>
            <primitive object={scene} />
        </Center>
    );
}

function LoadingMessage() {
    return (
        <Html center>
            <div className="model-loading">
                Loading exterior 3D model...
            </div>
        </Html>
    );
}

export default function House3D() {
    return (
        <div className="exterior-viewer">
            <div className="viewer-label">
                <span>EXTERIOR 360° VIEW</span>
                <span>Drag to rotate · Scroll to zoom</span>
            </div>

            <Canvas
                camera={{
                    position: [18, 12, 22],
                    fov: 42
                }}
                dpr={[1, 1.5]}
                gl={{ antialias: true }}
            >
                <color attach="background" args={['#d9d6cf']} />

                <ambientLight intensity={1.5} />

                <directionalLight
                    position={[10, 15, 10]}
                    intensity={2}
                />

                <directionalLight
                    position={[-10, 8, -10]}
                    intensity={0.8}
                />

                <Suspense fallback={<LoadingMessage />}>
                    <HouseModel />
                    <Environment preset="city" />
                </Suspense>

                <OrbitControls
                    makeDefault
                    enableDamping
                    dampingFactor={0.06}
                    minDistance={5}
                    maxDistance={45}
                    maxPolarAngle={Math.PI / 2 + 0.15}
                />
            </Canvas>
        </div>
    );
}

useGLTF.preload(MODEL_URL);
