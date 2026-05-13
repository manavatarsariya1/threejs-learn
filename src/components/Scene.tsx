

// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import FloatingModel from "./FloatingModel";
// import Mountain from "./Mountain";

// export default function Scene() {
//   return (
//     // <div className="h-screen w-full">
//     //   <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
//     //     <ambientLight intensity={1} />

//     //     <directionalLight
//     //       position={[2, 2, 5]}
//     //       intensity={2}
//     //     />

//     //     <FloatingModel />

//     //     <OrbitControls enableZoom={false} />
//     //   </Canvas>
//     // </div>

//     <div className="h-screen w-full bg-black">
//       <Canvas
//         camera={{
//           position: [0, 2, 8],
//           fov: 60,
//         }}
//       >
//         {/* Lights */}
//         <ambientLight intensity={0.5} />

//         <directionalLight
//           position={[5, 10, 5]}
//           intensity={2}
//         />

//         {/* Fog for cinematic depth */}
//         <fog attach="fog" args={["#000000", 5, 20]} />

//         <Mountain />
//       </Canvas>
//     </div>
//   );
// }


// import { Canvas } from "@react-three/fiber";
// import CardModel from "./CardModel";

// export default function Scene() {
//   return (
//     <div className="h-screen w-full bg-black">
//       <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
//         {/* LIGHTS */}
//         <ambientLight intensity={2} />

//         <directionalLight
//           position={[2, 5, 5]}
//           intensity={3}
//         />

//         {/* MODEL */}
//         <CardModel />
//       </Canvas>
//     </div>
//   );
// }


import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import CardModel from "./CardModel";
import {
  EffectComposer,
  Bloom,
} from "@react-three/postprocessing";
import MovingStars from "./MovingStars";
import { Stars } from "@react-three/drei";
import { Physics } from "@react-three/rapier";

export default function Scene() {
  return (
    <div className="h-screen w-full bg-black">
      <Canvas camera={{ position: [0, 2, 10], fov: 50 }}>
        <fog attach="fog" args={["#020617", 20, 200]} />
        {/* LIGHTS */}
        <ambientLight intensity={3} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={5}
        />

        {/* stars  */}
        <MovingStars />

        {/* MODEL */}
        <Physics debug={false}>
          <CardModel />
        </Physics>
        {/* DEBUG */}
        {/* <axesHelper args={[5]} /> */}

        <OrbitControls />
        <EffectComposer>
          <Bloom
            intensity={1.5}
            luminanceThreshold={0}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>
      </Canvas>

    </div>
  );
}