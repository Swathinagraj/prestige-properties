
import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';

function Window({ position }) {
    return (
        <group position={position}>
            <mesh>
                <boxGeometry args={[0.85, 0.75, 0.08]} />
                <meshStandardMaterial color="#9bd4e8" />
            </mesh>
            <mesh position={[0, 0, 0.05]}>
                <boxGeometry args={[0.06, 0.8, 0.04]} />
                <meshStandardMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0, 0, 0.06]}>
                <boxGeometry args={[0.9, 0.06, 0.04]} />
                <meshStandardMaterial color="#ffffff" />
            </mesh>
        </group>
    );
}

function HouseModel({ type }) {
    const isApartment = type === 'Modern Apartment';
    const isVilla = type === 'Luxury Villa';

    return (
        <group>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
                <planeGeometry args={[12, 10]} />
                <meshStandardMaterial color="#8cae79" />
            </mesh>

            <mesh position={[0, isApartment ? 1.7 : 1.25, 0]} castShadow receiveShadow>
                <boxGeometry args={isApartment ? [3.8, 3.4, 3.2] : [4.5, 2.5, 3.6]} />
                <meshStandardMaterial color={isVilla ? '#f1eee7' : '#e7e7e7'} />
            </mesh>

            {isVilla && (
                <mesh position={[0, 3.1, -0.15]} castShadow>
                    <boxGeometry args={[3.5, 1.25, 2.8]} />
                    <meshStandardMaterial color="#f7f5ef" />
                </mesh>
            )}

            <mesh position={[0, isApartment ? 3.5 : isVilla ? 3.85 : 2.65, 0]} castShadow>
                <boxGeometry args={isApartment ? [4.1, 0.2, 3.5] : [4.9, 0.25, 3.9]} />
                <meshStandardMaterial color="#303b49" />
            </mesh>

            <Window position={[-1.15, 1.5, isApartment ? 1.65 : 1.85]} />
            <Window position={[1.15, 1.5, isApartment ? 1.65 : 1.85]} />

            {isVilla && (
                <>
                    <Window position={[-0.9, 3.1, 1.27]} />
                    <Window position={[0.9, 3.1, 1.27]} />
                </>
            )}

            <mesh position={[0, 0.8, isApartment ? 1.66 : 1.86]} castShadow>
                <boxGeometry args={[0.85, 1.6, 0.12]} />
                <meshStandardMaterial color="#805334" />
            </mesh>

            <mesh position={[0, 0.12, 2.2]}>
                <boxGeometry args={[1.5, 0.2, 0.65]} />
                <meshStandardMaterial color="#b8b8b8" />
            </mesh>

            {isVilla && (
                <group position={[0, 2.65, 1.6]}>
                    <mesh position={[0, -0.35, 0]}>
                        <boxGeometry args={[3.7, 0.12, 0.65]} />
                        <meshStandardMaterial color="#b5b5b5" />
                    </mesh>
                    <mesh position={[0, 0, 0.28]}>
                        <boxGeometry args={[3.7, 0.65, 0.06]} />
                        <meshStandardMaterial color="#b7d4dd" transparent opacity={0.7} />
                    </mesh>
                </group>
            )}

            {isApartment && (
                <mesh position={[0, 1.7, 1.64]}>
                    <boxGeometry args={[3.85, 0.1, 0.08]} />
                    <meshStandardMaterial color="#b58b45" />
                </mesh>
            )}

            {[-3.1, 3.1].map((x, index) => (
                <group key={index} position={[x, 0, -0.2]}>
                    <mesh position={[0, 0.65, 0]} castShadow>
                        <cylinderGeometry args={[0.09, 0.12, 1.3, 8]} />
                        <meshStandardMaterial color="#765034" />
                    </mesh>
                    <mesh position={[0, 1.55, 0]} castShadow>
                        <sphereGeometry args={[0.65, 16, 16]} />
                        <meshStandardMaterial color="#39834b" />
                    </mesh>
                </group>
            ))}
        </group>
    );
}

export default function House3D() {
    const [selectedType, setSelectedType] = useState('Luxury Villa');
    const houseTypes = ['Luxury Villa', 'Modern Apartment', 'Family Home'];

    return (
        <section className="house3d-section" id="exterior">
            <div className="section-heading">
                <p className="section-tagline">INTERACTIVE EXPERIENCE</p>
                <h2>Explore Your Dream Home in 3D</h2>
                <p>Choose a house model and explore it from every angle.</p>
            </div>

            <div className="house3d-controls">
                {houseTypes.map((type) => (
                    <button
                        key={type}
                        className={`house3d-button ${selectedType === type ? 'active' : ''}`}
                        onClick={() => setSelectedType(type)}
                    >
                        {type}
                    </button>
                ))}
            </div>

            <div className="house3d-viewer">
                <Canvas
                    shadows
                    camera={{ position: [8, 6, 9], fov: 38 }}
                    dpr={[1, 1.5]}
                >
                    <color attach="background" args={['#dce8ef']} />
                    <ambientLight intensity={1.1} />
                    <directionalLight position={[6, 10, 7]} intensity={2} castShadow />
                    <HouseModel type={selectedType} />
                    <ContactShadows position={[0, -0.05, 0]} opacity={0.35} scale={12} blur={2} />
                    <OrbitControls
                        makeDefault
                        minDistance={5}
                        maxDistance={17}
                        maxPolarAngle={Math.PI / 2.05}
                    />
                </Canvas>
            </div>

            <p className="house3d-help">
                Drag to rotate · Scroll to zoom · Right-click to move
            </p>
        </section>
    );
}
