import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type { Group } from "three";
import { REDUCED_MOTION } from "./motion";

/* Zone 1 — the developer's corner: Gabriel's context. A warm little
   workspace: desk, glowing screen full of "code", chair, plant, and a
   floating gold cube as the brand charm. */

const C = {
  navy: "#192658",
  navyMid: "#2a3d7a",
  blue: "#8fa8ec",
  gold: "#efc046",
  wood: "#b08952",
  woodDark: "#8f6c3e",
  paper: "#e8e4da",
  screen: "#0e1430",
  plant: "#7fa66a",
  plantDark: "#5d8050",
};

function Desk() {
  return (
    <group>
      <RoundedBox args={[2.3, 0.1, 1.1]} radius={0.03} position={[0, 0.78, 0]} castShadow>
        <meshStandardMaterial color={C.wood} />
      </RoundedBox>
      {[
        [-1.05, -0.45],
        [1.05, -0.45],
        [-1.05, 0.45],
        [1.05, 0.45],
      ].map(([x, z]) => (
        <mesh key={`${x}:${z}`} position={[x, 0.38, z]} castShadow>
          <boxGeometry args={[0.07, 0.76, 0.07]} />
          <meshStandardMaterial color={C.woodDark} />
        </mesh>
      ))}
    </group>
  );
}

function Monitor() {
  return (
    <group position={[0, 0.84, -0.25]}>
      {/* Stand */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.16, 0.2, 0.04, 16]} />
        <meshStandardMaterial color={C.navy} />
      </mesh>
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[0.06, 0.35, 0.05]} />
        <meshStandardMaterial color={C.navy} />
      </mesh>
      {/* Screen */}
      <RoundedBox args={[1.5, 0.85, 0.06]} radius={0.02} position={[0, 0.78, 0]} castShadow>
        <meshStandardMaterial color={C.navy} />
      </RoundedBox>
      <mesh position={[0, 0.78, 0.035]}>
        <boxGeometry args={[1.38, 0.73, 0.01]} />
        <meshStandardMaterial color={C.screen} emissive={C.screen} emissiveIntensity={0.6} />
      </mesh>
      {/* Lines of "code": gold keywords, blue text */}
      {[
        { y: 1.05, w: 0.5, x: -0.38, c: C.gold },
        { y: 0.97, w: 0.8, x: -0.2, c: C.blue },
        { y: 0.89, w: 0.62, x: -0.29, c: C.blue },
        { y: 0.81, w: 0.4, x: -0.24, c: C.gold },
        { y: 0.73, w: 0.86, x: -0.13, c: C.blue },
        { y: 0.65, w: 0.52, x: -0.3, c: C.blue },
        { y: 0.57, w: 0.3, x: -0.43, c: C.gold },
        { y: 0.49, w: 0.68, x: -0.22, c: C.blue },
      ].map((l, i) => (
        <mesh key={i} position={[l.x, l.y, 0.045]}>
          <boxGeometry args={[l.w, 0.035, 0.005]} />
          <meshStandardMaterial color={l.c} emissive={l.c} emissiveIntensity={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function ChairAndProps() {
  return (
    <group>
      {/* Chair */}
      <group position={[0, 0, 0.85]}>
        <RoundedBox args={[0.55, 0.08, 0.55]} radius={0.03} position={[0, 0.48, 0]} castShadow>
          <meshStandardMaterial color={C.navyMid} />
        </RoundedBox>
        <RoundedBox args={[0.55, 0.6, 0.08]} radius={0.03} position={[0, 0.82, 0.26]} castShadow>
          <meshStandardMaterial color={C.navyMid} />
        </RoundedBox>
        <mesh position={[0, 0.26, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.4, 10]} />
          <meshStandardMaterial color={C.navy} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.3, 0.34, 0.05, 5]} />
          <meshStandardMaterial color={C.navy} />
        </mesh>
      </group>
      {/* Keyboard + mug */}
      <RoundedBox args={[0.62, 0.03, 0.22]} radius={0.01} position={[0, 0.85, 0.12]}>
        <meshStandardMaterial color={C.paper} />
      </RoundedBox>
      <group position={[0.75, 0.9, 0.15]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.07, 0.06, 0.14, 14]} />
          <meshStandardMaterial color={C.gold} />
        </mesh>
      </group>
      {/* Plant */}
      <group position={[-1.6, 0, -0.5]}>
        <mesh position={[0, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.12, 0.36, 12]} />
          <meshStandardMaterial color="#c96f4a" />
        </mesh>
        {[
          [0, 0.52, 0, 0.2],
          [-0.12, 0.44, 0.08, 0.14],
          [0.13, 0.46, -0.06, 0.15],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <sphereGeometry args={[r, 10, 10]} />
            <meshStandardMaterial color={i === 0 ? C.plant : C.plantDark} />
          </mesh>
        ))}
      </group>
      {/* Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0.3]} receiveShadow>
        <circleGeometry args={[2.3, 40]} />
        <meshStandardMaterial color={C.paper} />
      </mesh>
    </group>
  );
}

/** The floating gold charm above the desk — slowly spinning. */
function Charm() {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (REDUCED_MOTION || !group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.5;
    group.current.position.y = 2.25 + Math.sin(clock.elapsedTime * 0.9) * 0.07;
  });
  return (
    <group ref={group} position={[0, 2.25, -0.25]}>
      <mesh castShadow>
        <octahedronGeometry args={[0.18]} />
        <meshStandardMaterial color={C.gold} emissive={C.gold} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

export function Studio(props: { position?: [number, number, number] }) {
  return (
    <group position={props.position ?? [0, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <circleGeometry args={[5.5, 48]} />
        <meshStandardMaterial color="#ded9cc" />
      </mesh>
      <Desk />
      <Monitor />
      <ChairAndProps />
      <Charm />
    </group>
  );
}
