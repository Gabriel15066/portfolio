import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

/* Placeholder scene (v1): a small low-poly structure slowly rotating.
   v2 will turn it into the self-assembling building. Kept in its own
   lazy-loaded chunk so the text renders before any 3D code downloads. */

const REDUCED_MOTION =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Structure() {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (REDUCED_MOTION || !group.current) return;
    group.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={group} rotation={[0.1, 0.6, 0]}>
      {/* Slabs */}
      <mesh position={[0, -1.1, 0]}>
        <boxGeometry args={[2.6, 0.18, 2.6]} />
        <meshStandardMaterial color="#2a3d7a" />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[2.2, 0.15, 2.2]} />
        <meshStandardMaterial color="#2a3d7a" />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[1.7, 0.15, 1.7]} />
        <meshStandardMaterial color="#192658" />
      </mesh>
      {/* Columns */}
      {[
        [-0.9, -0.9],
        [0.9, -0.9],
        [-0.9, 0.9],
        [0.9, 0.9],
      ].map(([x, z]) => (
        <mesh key={`${x}:${z}`} position={[x, -0.5, z]}>
          <boxGeometry args={[0.14, 1.1, 0.14]} />
          <meshStandardMaterial color="#8fa8ec" />
        </mesh>
      ))}
      {/* The gold beam — the brand marker */}
      <mesh position={[0, 0.65, 0]} rotation={[0, 0, 0.04]}>
        <boxGeometry args={[1.9, 0.12, 0.12]} />
        <meshStandardMaterial color="#efc046" />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.6, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      // The scene is decorative: screen readers skip it entirely.
      aria-hidden
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 3]} intensity={1.4} />
      <directionalLight position={[-4, -2, -3]} intensity={0.3} color="#efc046" />
      <Structure />
    </Canvas>
  );
}
