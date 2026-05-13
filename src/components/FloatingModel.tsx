
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function FloatingModel() {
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

    // auto rotate
    meshRef.current.rotation.y += 0.01;

    // scroll interaction
    meshRef.current.rotation.x = scrollY * 0.002;

    // floating effect
    meshRef.current.position.y =
      Math.sin(scrollY * 0.01) * 0.5;
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1, 0.3, 100, 16]} />

      <meshStandardMaterial
        color="#ffffff"
        metalness={1}
        roughness={0.2}
      />
    </mesh>
  );
}