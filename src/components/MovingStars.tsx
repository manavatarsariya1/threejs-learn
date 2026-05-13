import { Stars } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function MovingStars() {
  const starsRef = useRef<THREE.Group>(null);

  const { camera } = useThree();

  useFrame(() => {
    if (!starsRef.current) return;

    starsRef.current.position.copy(
      camera.position
    );
  });

  return (
    <group ref={starsRef}>
      <Stars
        radius={300}
        depth={100}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
    </group>
  );
}