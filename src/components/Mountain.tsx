import { useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function Mountain() {
  const meshRef = useRef<THREE.Mesh>(null);

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useFrame(() => {
    if (!meshRef.current) return;

    // Slight mountain rotation
    meshRef.current.rotation.z =
      scrollY * 0.0003;

    // Slight floating movement
    meshRef.current.position.y =
      Math.sin(scrollY * 0.002) * 0.3;
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-1.2, 0, 0]}
      position={[0, -2, 0]}
    >
      {/* Terrain geometry */}
      <planeGeometry args={[20, 20, 100, 100]} />

      <meshStandardMaterial
        color="yellowgreen"
        wireframe
      />
    </mesh>
  );
}