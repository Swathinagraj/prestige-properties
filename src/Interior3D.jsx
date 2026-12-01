
import { Suspense, useEffect, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import {
    OrbitControls,
    useGLTF,
    Html,
    Environment
} from '@react-three/drei';

const MODEL_URL = `${import.meta.env.BASE_URL}models/3bhk-house-on-a-60-x-120-ft-plot-3d-model.glb`;

const HIDDEN_OBJECTS = new Set([
    'Wall',
    'Roof slab',
    'Roof finish gravel',
    'Parapet coping'
]);

function InteriorModel() {
    const { scene } = useGLTF(MODEL_URL);

    // Clone the model so hiding walls here does not affect the exterior viewer.
    const model = useMemo(() => scene.clone(true), [scene]);

    useEffect(() => {
        model.traverse((object) => {
            if (HIDDEN_OBJECTS.has(object.name)) {
                object.visible = false;
            }
        });
    }, [model]);

    return (
        <group position={[-6.096, 0, 7.62]}>
            <primitive object={model} />
        </group>
    );
}

function LoadingMessage() {
    return (
        <Html center>
            <div className="model-loading">
                Loading interior 3D model...
            </div>
        </Html>
    );
}

export default function Interior3D() {
    return (
        <div className="interior-viewer">
            <div className="viewer-label">
                <span>INTERIOR 3D CUTAWAY VIEW</span>
                <span>Drag to rotate · Scroll to zoom</span>
            </div>

            <Canvas
                camera={{
                    position: [16, 12, 18],
                    fov: 45
                }}
                dpr={[1, 1.5]}
                gl={{ antialias: true }}
            >
                <color attach="background" args={['#e8e5df']} />

                <ambientLight intensity={1.7} />

                <directionalLight
                    position={[10, 15, 10]}
                    intensity={2}
                />

                <directionalLight
                    position={[-10, 8, -10]}
                    intensity={0.8}
                />

                <Suspense fallback={<LoadingMessage />}>
                    <InteriorModel />
                    <Environment preset="city" />
                </Suspense>

                <OrbitControls
                    makeDefault
                    enableDamping
                    dampingFactor={0.06}
                    minDistance={4}
                    maxDistance={35}
                    maxPolarAngle={Math.PI / 2 + 0.2}
                    target={[0, 2, 0]}
                />
            </Canvas>
        </div>
    );
}

useGLTF.preload(MODEL_URL);
