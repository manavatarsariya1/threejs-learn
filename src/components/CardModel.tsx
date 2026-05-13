import { Center, useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";

import * as THREE from "three";

export default function CardModel() {
    const gltf = useGLTF("/Car.glb");

    const carRef = useRef<THREE.Group>(null);
    const roadRef = useRef<THREE.Mesh>(null);
    

    const { camera } = useThree();

    const keys = useRef({
        ArrowUp: false,
        ArrowDown: false,
        ArrowLeft: false,
        ArrowRight: false,
    });

    useEffect(() => {
        const handleDown = (e: KeyboardEvent) => {
            if (e.code in keys.current) {
                keys.current[e.code as keyof typeof keys.current] = true;
            }
        };

        const handleUp = (e: KeyboardEvent) => {
            if (e.code in keys.current) {
                keys.current[e.code as keyof typeof keys.current] = false;
            }
        };

        window.addEventListener("keydown", handleDown);
        window.addEventListener("keyup", handleUp);

        return () => {
            window.removeEventListener("keydown", handleDown);
            window.removeEventListener("keyup", handleUp);
        };
    }, []);

    useFrame(() => {
        if (!carRef.current) return;


        if (roadRef.current && carRef.current) {
            roadRef.current.position.z =
                carRef.current.position.z;
        }

        // =========================
        // ROTATION
        // =========================

        if (keys.current.ArrowLeft) {
            carRef.current.rotation.y += 0.03;
        }

        if (keys.current.ArrowRight) {
            carRef.current.rotation.y -= 0.03;
        }

        // =========================
        // MOVEMENT
        // =========================

        const direction = new THREE.Vector3();

        carRef.current.getWorldDirection(direction);

        // forward
        if (keys.current.ArrowUp) {
            carRef.current.position.add(
                direction.multiplyScalar(0.50)
            );
        }

        // backward
        if (keys.current.ArrowDown) {
            carRef.current.position.add(
                direction.multiplyScalar(-0.20)
            );
        }

        // limit road width
        carRef.current.position.x = THREE.MathUtils.clamp(
            carRef.current.position.x,
            -4.5,
            4.5
        );
        // =========================
        // CAMERA FOLLOW
        // =========================

        // camera behind car
        const cameraOffset = new THREE.Vector3(
            0,
            4,
            -10
        );

        // rotate offset with car
        cameraOffset.applyQuaternion(
            carRef.current.quaternion
        );

        // target camera position
        const targetPosition =
            carRef.current.position
                .clone()
                .add(cameraOffset);

        // smooth follow
        camera.position.lerp(
            targetPosition,
            0.08
        );

        // look slightly above car
        camera.lookAt(
            carRef.current.position.x,
            carRef.current.position.y + 1,
            carRef.current.position.z
        );
    });

    return (
        <>
            {/* ===================== */}
            {/* CAR */}
            {/* ===================== */}

            <Center>
                <fog attach="fog" args={["#020617", 20, 80]} />
                <primitive
                    ref={carRef}
                    object={gltf.scene}
                    scale={1}
                    rotation={[0, Math.PI, 0]}
                />
            </Center>

            {/* ===================== */}
            {/* GROUND */}
            {/* ===================== */}

            {/* ROAD */}
            <mesh
                ref={roadRef}
                rotation={[-Math.PI / 2, 0, 0]}
                position={[0, -1.9, 0]}
            >
                <planeGeometry args={[12, 2000]} />

                <meshStandardMaterial color="#222" />
            </mesh>

            

            {/* CENTER  LINES */}
            {Array.from({ length: 100 }).map((_, i) => (
                <mesh
                    key={i}
                    rotation={[-Math.PI / 2, 0, 0]}
                    position={[0, -1.88, i * 20 - 1000]}
                >
                    <planeGeometry args={[0.3, 10]} />

                    <meshStandardMaterial
                        color="#ffffff"
                        emissive="#ffffff"
                        emissiveIntensity={0.5}
                    />
                </mesh>
            ))}
            {/* <div> */}

            {/* LEFT NEON */}
            <mesh
                rotation={[-Math.PI / 2, 0, 0]}
                position={[-5.5, -1.87, 0]}
            >
                <planeGeometry args={[0.15, 2000]} />

                <meshStandardMaterial
                    color="#00ffff"
                    emissive="#00ffff"
                    emissiveIntensity={3}
                />
            </mesh>

            {/* RIGHT NEON */}
            <mesh
                rotation={[-Math.PI / 2, 0, 0]}
                position={[5.5, -1.87, 0]}
            >
                <planeGeometry args={[0.15, 2000]} />

                <meshStandardMaterial
                    color="#00ffff"
                    emissive="#00ffff"
                    emissiveIntensity={10}
                />
            </mesh>

            {Array.from({ length: 40 }).map((_, i) => {
                const side = i % 2 === 0 ? -25 : 25;

                return (
                    <mesh
                        key={i}
                        position={[
                            side + (Math.random() * 8 - 4),
                            5,
                            i * 50 - 1000,
                        ]}
                    >
                        <coneGeometry args={[8, 20, 4]} />

                        <meshStandardMaterial
                            color="#7c3aed"
                            flatShading
                        />
                    </mesh>
                );
            })}

            {Array.from({ length: 80 }).map((_, i) => (
                <group key={i}>
                    {/* LEFT POLE */}
                    <mesh
                        position={[-8, 2, i * 30 - 1200]}
                    >
                        <cylinderGeometry args={[0.1, 0.1, 4]} />

                        <meshStandardMaterial color="#222" />
                    </mesh>

                    {/* LEFT LIGHT */}
                    <mesh
                        position={[-8, 4.5, i * 30 - 1200]}
                    >
                        <sphereGeometry args={[0.3, 16, 16]} />

                        <meshStandardMaterial
                            color="#00ffff"
                            emissive="#00ffff"
                            emissiveIntensity={2}
                        />
                    </mesh>

                    {/* RIGHT POLE */}
                    <mesh
                        position={[8, 2, i * 30 - 1200]}
                    >
                        <cylinderGeometry args={[0.1, 0.1, 4]} />

                        <meshStandardMaterial color="#222" />
                    </mesh>

                    {/* RIGHT LIGHT */}
                    <mesh
                        position={[8, 4.5, i * 30 - 1200]}
                    >
                        <sphereGeometry args={[0.3, 16, 16]} />

                        <meshStandardMaterial
                            color="#00ffff"
                            emissive="#00ffff"
                            emissiveIntensity={2}
                        />
                    </mesh>
                </group>
            ))}

            
            {/* </div> */}
        </>
    );
}