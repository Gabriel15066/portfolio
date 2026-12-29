import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { CameraControls, ContactShadows } from "@react-three/drei";
import type CameraControlsImpl from "camera-controls";
import type { Mesh } from "three";
import { Building, Crane, DirtMound, Fence, Ground, Props, SiteSign } from "./site";
import { Studio } from "./studio";
import { REDUCED_MOTION } from "./motion";
import type { View, Zone } from "../ui/views";

/* The whole portfolio IS this world: two islands in the fog.
   Zone 1 (origin): the developer's corner — Gabriel's context.
   Zone 2 (SITE at [26,0,-6]): the Build2B construction site.
   Selecting the project is a camera JOURNEY from one to the other. */

const SITE: [number, number, number] = [26, 0, -6];

type WorldProps = {
  zone: Zone;
  activeView: View | null;
  onSelect: (view: View) => void;
  onEnterSite: () => void;
};

/* Camera stops: [camX, camY, camZ, targetX, targetY, targetZ] */
const STOPS = {
  intro: [4.4, 2.5, 5.2, 0, 1, 0],
  about: [2.7, 1.9, 3.4, 0, 1.1, 0.1],
  siteDefault: [SITE[0] + 8.5, 5.5, SITE[2] + 8.5, SITE[0], 1.2, SITE[2]],
  project: [SITE[0] + 5.6, 3.4, SITE[2] + 3.6, SITE[0] + 1.6, 1.8, SITE[2] - 0.4],
  contact: [SITE[0] + 0.4, 5.4, SITE[2] + 4.4, SITE[0] - 2.8, 4.4, SITE[2] - 2.2],
} satisfies Record<string, [number, number, number, number, number, number]>;

function stopFor(zone: Zone, view: View | null): [number, number, number, number, number, number] {
  if (view === "about") return STOPS.about;
  if (view === "project") return STOPS.project;
  if (view === "contact") return STOPS.contact;
  return zone === "intro" ? STOPS.intro : STOPS.siteDefault;
}

function Marker({
  position,
  label,
  onClick,
}: {
  position: [number, number, number];
  label: string;
  onClick: () => void;
}) {
  const mesh = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const pulse = REDUCED_MOTION ? 1 : 1 + Math.sin(clock.elapsedTime * 2.4) * 0.14;
    mesh.current.scale.setScalar(pulse);
  });

  return (
    <mesh
      ref={mesh}
      name={label}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <sphereGeometry args={[0.17, 20, 20]} />
      <meshStandardMaterial color="#efc046" emissive="#efc046" emissiveIntensity={0.55} />
      {/* Larger invisible hit zone: easy to tap on mobile */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </mesh>
  );
}

function Rig({ zone, activeView }: { zone: Zone; activeView: View | null }) {
  const controls = useRef<CameraControlsImpl>(null);

  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    const [px, py, pz, tx, ty, tz] = stopFor(zone, activeView);
    void c.setLookAt(px, py, pz, tx, ty, tz, !REDUCED_MOTION);
  }, [zone, activeView]);

  return (
    <CameraControls
      ref={controls}
      makeDefault
      minDistance={3}
      maxDistance={18}
      maxPolarAngle={Math.PI / 2.15}
      minPolarAngle={0.3}
      smoothTime={0.6}
    />
  );
}

export default function World({ zone, activeView, onSelect, onEnterSite }: WorldProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [14, 9, 14], fov: 38 }}
      gl={{ antialias: true }}
      className="touch-none"
    >
      <color attach="background" args={["#e9eefb"]} />
      <fog attach="fog" args={["#e9eefb", 14, 30]} />

      <hemisphereLight intensity={0.55} color="#ffffff" groundColor="#d8d2c3" />
      <directionalLight
        position={[6, 9, 4]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-5, 3, -4]} intensity={0.35} color="#efc046" />

      {/* Zone 1 — the developer's corner */}
      <Studio />
      <Marker position={[0, 1.9, -0.25]} label="À propos" onClick={() => onSelect("about")} />
      {/* The way out: the gold marker floating toward the site */}
      <Marker position={[3.2, 1.1, -1.6]} label="Vers le chantier" onClick={onEnterSite} />

      {/* Zone 2 — the Build2B construction site */}
      <group position={SITE}>
        <Ground />
        <Building />
        <Crane />
        <SiteSign />
        <Fence />
        <DirtMound />
        <Props />
      </group>
      <Marker
        position={[SITE[0] + 1.6, 3.9, SITE[2] - 0.4]}
        label="Le projet Build2B"
        onClick={() => onSelect("project")}
      />
      <Marker
        position={[SITE[0] - 2.8, 5.6, SITE[2] - 2.2]}
        label="Contact"
        onClick={() => onSelect("contact")}
      />

      <ContactShadows position={[0, 0.01, 0]} opacity={0.3} scale={14} blur={2.2} far={5} />

      <Rig zone={zone} activeView={activeView} />
    </Canvas>
  );
}
