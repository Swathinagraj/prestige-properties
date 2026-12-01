
import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';

function Sofa() {
    return (
        <group position={[-1.3, 0, -1]}>
            <mesh position={[0, 0.35, 0]} castShadow>
                <boxGeometry args={[2.3, 0.65, 0.8]} />
                <meshStandardMaterial color="#9a806d" />
            </mesh>
            <mesh position={[0, 0.8, -0.32]} castShadow>
                <boxGeometry args={[2.3, 0.9, 0.18]} />
                <meshStandardMaterial color="#806653" />
            </mesh>
            {[-0.95, 0.95].map((x) => (
                <mesh key={x} position={[x, 0.45, 0.42]}>
                    <boxGeometry args={[0.35, 0.75, 0.9]} />
                    <meshStandardMaterial color="#806653" />
                </mesh>
            ))}
        </group>
    );
}

function Table() {
    return (
        <group position={[0.7, 0, 0.4]}>
            <mesh position={[0, 0.55, 0]} castShadow>
                <boxGeometry args={[1.5, 0.12, 0.9]} />
                <meshStandardMaterial color="#805738" />
            </mesh>
            {[-0.6, 0.6].map((x) =>
                [-0.3, 0.3].map((z) => (
                    <mesh key={`${x}-${z}`} position={[x, 0.27, z]}>
                        <boxGeometry args={[0.08, 0.55, 0.08]} />
                        <meshStandardMaterial color="#513c2e" />
                    </mesh>
                ))
            )}
        </group>
    );
}

function Bed() {
    return (
        <group position={[0, 0, -0.8]}>
            <mesh position={[0, 0.35, 0]} castShadow>
                <boxGeometry args={[2.8, 0.45, 2.5]} />
                <meshStandardMaterial color="#765c4c" />
            </mesh>
            <mesh position={[0, 0.65, 0.05]} castShadow>
                <boxGeometry args={[2.65, 0.2, 2.25]} />
                <meshStandardMaterial color="#f1eee6" />
            </mesh>
            {[-0.65, 0.65].map((x) => (
                <mesh key={x} position={[x, 0.82, -0.65]}>
                    <boxGeometry args={[0.8, 0.2, 0.55]} />
                    <meshStandardMaterial color="#ffffff" />
                </mesh>
            ))}
            <mesh position={[0, 0.9, -1.25]}>
                <boxGeometry args={[2.9, 1.2, 0.12]} />
                <meshStandardMaterial color="#805c45" />
            </mesh>
        </group>
    );
}

function Kitchen() {
    return (
        <group>
            <mesh position={[0, 0.55, -2.2]} castShadow>
                <boxGeometry args={[4.5, 1.1, 0.8]} />
                <meshStandardMaterial color="#d6d0c5" />
            </mesh>
            <mesh position={[0, 1.15, -2.2]}>
                <boxGeometry args={[4.6, 0.12, 0.9]} />
                <meshStandardMaterial color="#454545" />
            </mesh>
            <mesh position={[0, 2.0, -2.55]}>
                <boxGeometry args={[4.4, 0.9, 0.35]} />
                <meshStandardMaterial color="#b58b45" />
            </mesh>
            <mesh position={[0.5, 1.25, -1.7]}>
                <boxGeometry args={[0.8, 0.06, 0.45]} />
                <meshStandardMaterial color="#888888" />
            </mesh>
        </group>
    );
}

function InteriorScene({ room }) {
    return (
        <group>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
                <planeGeometry args={[8, 7]} />
                <meshStandardMaterial color="#c9b79e" />
            </mesh>

            <mesh position={[0, 2, -3.5]} receiveShadow>
                <boxGeometry args={[8, 4, 0.15]} />
                <meshStandardMaterial color="#eeeae2" />
            </mesh>

            <mesh position={[-4, 2, 0]} receiveShadow>
                <boxGeometry args={[0.15, 4, 7]} />
                <meshStandardMaterial color="#ded8ce" />
            </mesh>

            {room === 'Living Room' && (
                <>
                    <Sofa />
                    <Table />
                    <mesh position={[2.7, 1.3, -3.35]}>
                        <boxGeometry args={[1.7, 1.2, 0.08]} />
                        <meshStandardMaterial color="#252525" />
                    </mesh>
                    <mesh position={[0.5, 0.08, 0.6]}>
                        <boxGeometry args={[4, 0.04, 3]} />
                        <meshStandardMaterial color="#b9a48a" />
                    </mesh>
                </>
            )}

            {room === 'Bedroom' && (
                <>
                    <Bed />
                    <mesh position={[-2.7, 0.6, -2]}>
                        <boxGeometry args={[0.9, 1.2, 0.8]} />
                        <meshStandardMaterial color="#805c45" />
                    </mesh>
                    <mesh position={[2.5, 1.4, -3.35]}>
                        <boxGeometry args={[1.7, 1.5, 0.08]} />
                        <meshStandardMaterial color="#8eaaad" />
                    </mesh>
                </>
            )}

            {room === 'Kitchen' && (
                <>
                    <Kitchen />
                    <mesh position={[0, 0.55, 0]}>
                        <boxGeometry args={[2.1, 1.1, 1.2]} />
                        <meshStandardMaterial color="#ded8ce" />
                    </mesh>
                    <mesh position={[0, 1.15, 0]}>
                        <boxGeometry args={[2.2, 0.12, 1.3]} />
                        <meshStandardMaterial color="#454545" />
                    </mesh>
                </>
            )}
        </group>
    );
}

export default function Interior3D() {
    const [selectedRoom, setSelectedRoom] = useState('Living Room');
    const rooms = ['Living Room', 'Bedroom', 'Kitchen'];

    return (
        <section className="interior3d-section" id="interior">
            <div className="section-heading">
                <p className="section-tagline">EXPLORE INSIDE</p>
                <h2>Discover Your Home Interiors</h2>
                <p>Explore the living room, bedroom and kitchen in 3D.</p>
            </div>

            <div className="interior3d-controls">
                {rooms.map((room) => (
                    <button
                        key={room}
                        className={`interior3d-button ${selectedRoom === room ? 'active' : ''}`}
                        onClick={() => setSelectedRoom(room)}
                    >
                        {room}
                    </button>
                ))}
            </div>

            <div className="interior3d-viewer">
                <Canvas
                    shadows
                    camera={{ position: [7, 6, 8], fov: 42 }}
                    dpr={[1, 1.5]}
                >
                    <color attach="background" args={['#e5edf1']} />
                    <ambientLight intensity={1.2} />
                    <directionalLight position={[5, 9, 5]} intensity={1.8} castShadow />
                    <InteriorScene room={selectedRoom} />
                    <ContactShadows position={[0, -0.05, 0]} opacity={0.3} scale={12} blur={2} />
                    <OrbitControls
                        makeDefault
                        target={[0, 1, 0]}
                        minDistance={4}
                        maxDistance={14}
                        maxPolarAngle={Math.PI / 2.05}
                    />
                </Canvas>
            </div>

            <p className="interior3d-help">
                Drag to rotate · Scroll to zoom · Right-click to move
            </p>
        </section>
    );
}
