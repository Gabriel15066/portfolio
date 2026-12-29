import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { REDUCED_MOTION } from "./motion";

/* The construction-site diorama: ground, the building under construction,
   the tower crane, the site sign and a few props. Procedural low-poly —
   every shape is a box or a cylinder, colored from the brand palette. */

const COLORS = {
  navy: "#192658",
  navyMid: "#2a3d7a",
  blue: "#8fa8ec",
  gold: "#efc046",
  concrete: "#c9c5bb",
  concreteDark: "#a8a398",
  ground: "#d8d2c3",
  wood: "#b08952",
};

export function Ground() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <circleGeometry args={[14, 48]} />
        <meshStandardMaterial color={COLORS.ground} />
      </mesh>
      {/* Dirt patch under the building */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.6, 0, -0.4]} receiveShadow>
        <circleGeometry args={[4.2, 32]} />
        <meshStandardMaterial color={COLORS.concreteDark} />
      </mesh>
    </>
  );
}

/** The building under construction: finished floors below, raw slabs and
    columns above, one gold beam waiting on top. */
export function Building(props: { position?: [number, number, number] }) {
  return (
    <group position={props.position ?? [1.6, 0, -0.4]}>
      {/* Finished lower floors */}
      {[0, 1].map((floor) => (
        <group key={floor} position={[0, floor * 1.1, 0]}>
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[3, 1.1, 2.4]} />
            <meshStandardMaterial color={floor === 0 ? COLORS.navy : COLORS.navyMid} />
          </mesh>
          {/* Window band with mullions, on both long faces */}
          {[1.21, -1.21].map((z) => (
            <group key={z} position={[0, 0.55, z]}>
              <mesh>
                <boxGeometry args={[2.6, 0.5, 0.02]} />
                <meshStandardMaterial
                  color={COLORS.blue}
                  emissive={COLORS.blue}
                  emissiveIntensity={floor === 0 ? 0.25 : 0.1}
                />
              </mesh>
              {[-0.87, 0, 0.87].map((x) => (
                <mesh key={x} position={[x, 0, 0.005]}>
                  <boxGeometry args={[0.07, 0.5, 0.03]} />
                  <meshStandardMaterial color={floor === 0 ? COLORS.navy : COLORS.navyMid} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}
      {/* Raw slab */}
      <mesh position={[0, 2.26, 0]} castShadow>
        <boxGeometry args={[3.1, 0.14, 2.5]} />
        <meshStandardMaterial color={COLORS.concrete} />
      </mesh>
      {/* Columns of the floor being built */}
      {[
        [-1.3, -1],
        [1.3, -1],
        [-1.3, 1],
        [1.3, 1],
        [0, -1],
        [0, 1],
      ].map(([x, z]) => (
        <mesh key={`${x}:${z}`} position={[x, 2.8, z]} castShadow>
          <boxGeometry args={[0.16, 0.95, 0.16]} />
          <meshStandardMaterial color={COLORS.concrete} />
        </mesh>
      ))}
      {/* The gold beam resting on top — the brand marker */}
      <mesh position={[0.2, 3.33, 0]} rotation={[0, 0.12, 0]} castShadow>
        <boxGeometry args={[2.4, 0.14, 0.14]} />
        <meshStandardMaterial color={COLORS.gold} />
      </mesh>
      {/* Scaffolding on one side */}
      <group position={[-1.75, 0, 0]}>
        {[0.5, 1.5, 2.5].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <boxGeometry args={[0.06, 0.06, 2.4]} />
            <meshStandardMaterial color={COLORS.gold} />
          </mesh>
        ))}
        {[-1.1, 1.1].map((z) => (
          <mesh key={z} position={[0, 1.5, z]}>
            <boxGeometry args={[0.06, 3, 0.06]} />
            <meshStandardMaterial color={COLORS.gold} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** The tower crane. Its top slowly slews back and forth; the cable carries
    a small navy module toward the building. */
export function Crane(props: { position?: [number, number, number] }) {
  const top = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (REDUCED_MOTION || !top.current) return;
    top.current.rotation.y = 0.5 + Math.sin(clock.elapsedTime * 0.18) * 0.45;
  });

  return (
    <group position={props.position ?? [-2.8, 0, -2.2]}>
      {/* Base + mast */}
      <mesh position={[0, 0.15, 0]} castShadow>
        <boxGeometry args={[1, 0.3, 1]} />
        <meshStandardMaterial color={COLORS.concreteDark} />
      </mesh>
      <mesh position={[0, 2.4, 0]} castShadow>
        <boxGeometry args={[0.34, 4.5, 0.34]} />
        <meshStandardMaterial color={COLORS.gold} />
      </mesh>
      {/* Slewing top */}
      <group ref={top} position={[0, 4.75, 0]}>
        {/* Cab */}
        <mesh position={[0, 0, 0.1]} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.7]} />
          <meshStandardMaterial color={COLORS.navy} />
        </mesh>
        {/* Jib + counter-jib */}
        <mesh position={[1.9, 0.3, 0]} castShadow>
          <boxGeometry args={[4, 0.18, 0.18]} />
          <meshStandardMaterial color={COLORS.gold} />
        </mesh>
        <mesh position={[-1.1, 0.3, 0]} castShadow>
          <boxGeometry args={[1.6, 0.18, 0.18]} />
          <meshStandardMaterial color={COLORS.gold} />
        </mesh>
        {/* Counterweight */}
        <mesh position={[-1.8, 0.05, 0]} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color={COLORS.concreteDark} />
        </mesh>
        {/* Tie bars */}
        <mesh position={[0.95, 0.65, 0]} rotation={[0, 0, -0.35]}>
          <boxGeometry args={[2.1, 0.05, 0.05]} />
          <meshStandardMaterial color={COLORS.gold} />
        </mesh>
        <mesh position={[0, 1, 0]}>
          <boxGeometry args={[0.1, 0.9, 0.1]} />
          <meshStandardMaterial color={COLORS.gold} />
        </mesh>
        {/* Cable + load */}
        <group position={[2.9, 0.2, 0]}>
          <mesh position={[0, -1.1, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 2.2]} />
            <meshStandardMaterial color={COLORS.navy} />
          </mesh>
          <mesh position={[0, -2.35, 0]} castShadow>
            <boxGeometry args={[0.55, 0.3, 0.55]} />
            <meshStandardMaterial color={COLORS.navyMid} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/** The site sign: the "about me" board at the entrance. */
export function SiteSign(props: { position?: [number, number, number] }) {
  return (
    <group position={props.position ?? [3.4, 0, 2.6]} rotation={[0, -0.6, 0]}>
      {[-0.55, 0.55].map((x) => (
        <mesh key={x} position={[x, 0.65, 0]} castShadow>
          <boxGeometry args={[0.08, 1.3, 0.08]} />
          <meshStandardMaterial color={COLORS.wood} />
        </mesh>
      ))}
      <mesh position={[0, 1.05, 0.02]} castShadow>
        <boxGeometry args={[1.5, 0.9, 0.06]} />
        <meshStandardMaterial color={COLORS.navy} />
      </mesh>
      <mesh position={[0, 1.28, 0.06]}>
        <boxGeometry args={[1.2, 0.14, 0.02]} />
        <meshStandardMaterial color={COLORS.gold} />
      </mesh>
      <mesh position={[0, 0.98, 0.06]}>
        <boxGeometry args={[1.2, 0.07, 0.02]} />
        <meshStandardMaterial color={COLORS.blue} />
      </mesh>
      <mesh position={[0, 0.82, 0.06]}>
        <boxGeometry args={[0.8, 0.07, 0.02]} />
        <meshStandardMaterial color={COLORS.blue} />
      </mesh>
    </group>
  );
}

/** Site hoarding: navy panels with a gold rail, around the front. */
export function Fence() {
  const panels: { x: number; z: number; ry: number }[] = [
    { x: 5.2, z: -1.5, ry: Math.PI / 2 },
    { x: 5.2, z: -0.1, ry: Math.PI / 2 },
    { x: 4.9, z: 1.9, ry: Math.PI / 2.6 },
    { x: -0.8, z: 4.4, ry: 0.1 },
    { x: -2.2, z: 4.2, ry: 0.18 },
    { x: -4.6, z: 2.9, ry: 0.9 },
  ];
  return (
    <group>
      {panels.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]} rotation={[0, p.ry, 0]}>
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[1.35, 1.1, 0.05]} />
            <meshStandardMaterial color={COLORS.navy} />
          </mesh>
          <mesh position={[0, 1.13, 0]}>
            <boxGeometry args={[1.35, 0.07, 0.07]} />
            <meshStandardMaterial color={COLORS.gold} />
          </mesh>
          {[-0.6, 0.6].map((x) => (
            <mesh key={x} position={[x, 0.5, 0]}>
              <boxGeometry args={[0.07, 1, 0.09]} />
              <meshStandardMaterial color={COLORS.navyMid} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/** A mound of earth with a shovel-less charm — freshly dug. */
export function DirtMound() {
  return (
    <group position={[-1.6, 0, 3.1]}>
      <mesh position={[0, 0.12, 0]} scale={[1, 0.38, 0.8]} castShadow>
        <sphereGeometry args={[0.7, 16, 12]} />
        <meshStandardMaterial color="#9b7e5a" />
      </mesh>
      <mesh position={[0.5, 0.07, 0.3]} scale={[1, 0.3, 1]}>
        <sphereGeometry args={[0.3, 12, 10]} />
        <meshStandardMaterial color="#8a6e4b" />
      </mesh>
    </group>
  );
}

/** Pallets, cones and a container — set dressing. */
export function Props() {
  return (
    <group>
      {/* Container */}
      <mesh position={[-3.6, 0.45, 1.8]} rotation={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[1.9, 0.9, 0.9]} />
        <meshStandardMaterial color={COLORS.navyMid} />
      </mesh>
      {/* Pallet of slabs */}
      <group position={[0.2, 0, 2.3]} rotation={[0, 0.2, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, 0.08 + i * 0.16, 0]} castShadow>
            <boxGeometry args={[0.9, 0.14, 0.6]} />
            <meshStandardMaterial color={i === 1 ? COLORS.concrete : COLORS.concreteDark} />
          </mesh>
        ))}
      </group>
      {/* Cones */}
      {[
        [4.6, 0.9],
        [4.1, 1.8],
        [-1.2, 3.4],
      ].map(([x, z]) => (
        <mesh key={`${x}:${z}`} position={[x, 0.18, z]} castShadow>
          <coneGeometry args={[0.14, 0.36, 12]} />
          <meshStandardMaterial color={COLORS.gold} />
        </mesh>
      ))}
    </group>
  );
}
