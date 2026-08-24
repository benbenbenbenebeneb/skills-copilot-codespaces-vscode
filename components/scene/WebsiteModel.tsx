"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { COLORS, UNIT_PLANE, createGlowTexture, lerp } from "./shared";
import type { ScanStatus } from "@/lib/demoScan";

type Vec3 = [number, number, number];

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

function Bar({
  position,
  width,
  height,
  color,
  emissive = 0,
  opacity = 1,
}: {
  position: Vec3;
  width: number;
  height: number;
  color: string;
  emissive?: number;
  opacity?: number;
}) {
  return (
    <mesh position={position} geometry={UNIT_PLANE} scale={[width, height, 1]}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={emissive}
        roughness={0.55}
        metalness={0.15}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
}

/** A red → green accessibility marker pinned to a spot on the interface. */
function Marker({
  position,
  resolved,
  active,
  index,
  reduceMotion,
}: {
  position: Vec3;
  resolved: boolean;
  active: boolean;
  index: number;
  reduceMotion: boolean;
}) {
  const ring = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.MeshBasicMaterial>(null);
  const dotMaterial = useRef<THREE.MeshBasicMaterial>(null);
  const target = useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const color = target.set(resolved ? COLORS.ok : COLORS.high);
    material.current?.color.lerp(color, 0.08);
    dotMaterial.current?.color.lerp(color, 0.08);

    if (!ring.current) return;
    const base = active ? 1 : 0.001;
    if (reduceMotion) {
      ring.current.scale.setScalar(base);
      return;
    }
    const pulse =
      1 + Math.sin(state.clock.elapsedTime * 2.4 + index * 1.3) * 0.14;
    ring.current.scale.setScalar(base * pulse);
  });

  return (
    <group position={position}>
      <mesh ref={ring}>
        <torusGeometry args={[0.075, 0.007, 8, 28]} />
        <meshBasicMaterial ref={material} transparent opacity={0.9} />
      </mesh>
      <mesh scale={active ? 1 : 0.001}>
        <circleGeometry args={[0.024, 16]} />
        <meshBasicMaterial ref={dotMaterial} />
      </mesh>
    </group>
  );
}

/** A handful of additive motes that drift while the simulation runs. */
function ScanParticles({ reduceMotion }: { reduceMotion: boolean }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 46;
    const array = new Float32Array(count * 3);
    // Deterministic scatter (mulberry32) — stable across re-renders.
    let seed = 0x9e3779b9;
    const random = () => {
      seed = (seed + 0x6d2b79f5) >>> 0;
      let t = seed;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    for (let i = 0; i < count; i += 1) {
      array[i * 3] = (random() - 0.5) * 3.4;
      array[i * 3 + 1] = (random() - 0.5) * 2.3;
      array[i * 3 + 2] = 0.16 + random() * 0.5;
    }
    return array;
  }, []);

  useFrame((state) => {
    if (!points.current || reduceMotion) return;
    const material = points.current.material as THREE.PointsMaterial;
    material.opacity = 0.34 + Math.sin(state.clock.elapsedTime * 2.6) * 0.16;
    points.current.rotation.z = state.clock.elapsedTime * 0.04;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.024}
        color="#a9bcff"
        transparent
        opacity={0.4}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* The floating website                                                */
/* ------------------------------------------------------------------ */

const MARKER_SPOTS: Vec3[] = [
  [-1.28, 0.52, 0.09],
  [0.86, 0.62, 0.09],
  [-1.42, -0.52, 0.09],
  [0.42, -0.44, 0.09],
  [1.28, -0.44, 0.09],
  [-0.4, 0.06, 0.09],
  [1.42, 0.98, 0.09],
];

export type WebsiteModelProps = {
  status: ScanStatus;
  /** How many markers are still unresolved (audit scene drives this). */
  unresolved?: number;
  quality: "low" | "high";
  reduceMotion: boolean;
  labels?: string[];
  /** Restart key for the sweeping beam. */
  runId?: number;
};

export function WebsiteModel({
  status,
  unresolved,
  quality,
  reduceMotion,
  labels = [],
  runId = 0,
}: WebsiteModelProps) {
  const group = useRef<THREE.Group>(null);
  const beam = useRef<THREE.Group>(null);
  const beamStarted = useRef<number | null>(null);
  const glow = useMemo(() => createGlowTexture(), []);
  const beamGlow = useMemo(
    () => createGlowTexture("rgba(169,188,255,0.55)", "rgba(169,188,255,0)"),
    [],
  );

  const scanning = status === "scanning" || status === "analyzing";
  const markerCount = quality === "high" ? MARKER_SPOTS.length : 4;
  // Markers stay visible at rest so the interface reads as "issues detected".
  const stillBroken = unresolved ?? (status === "complete" ? 0 : markerCount);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (group.current) {
      if (reduceMotion) {
        group.current.rotation.set(0.03, -0.14, 0);
        group.current.position.y = 0;
      } else {
        const pointerX = state.pointer.x;
        const pointerY = state.pointer.y;
        group.current.rotation.y = lerp(
          group.current.rotation.y,
          -0.16 + pointerX * 0.16,
          Math.min(delta * 2.2, 1),
        );
        group.current.rotation.x = lerp(
          group.current.rotation.x,
          0.04 - pointerY * 0.1,
          Math.min(delta * 2.2, 1),
        );
        group.current.position.y = Math.sin(t * 0.55) * 0.055;
        group.current.rotation.z = Math.sin(t * 0.4) * 0.012;
      }
    }

    if (beam.current) {
      if (scanning) {
        if (beamStarted.current === null) beamStarted.current = t;
        const elapsed = t - beamStarted.current;
        const cycle = reduceMotion ? 1 : (elapsed % 1.6) / 1.6;
        beam.current.visible = true;
        beam.current.position.y = 1.28 - cycle * 2.56;
      } else {
        beamStarted.current = null;
        beam.current.visible = false;
      }
    }
  });

  // Reset the beam timer whenever a new run starts.
  useEffect(() => {
    beamStarted.current = null;
  }, [runId]);

  return (
    <group ref={group} position={[-0.12, 0, 0]} dispose={null}>
      {/* Ambient glow behind the panel */}
      <mesh
        position={[0, 0, -0.85]}
        scale={[6.4, 4.6, 1]}
        geometry={UNIT_PLANE}
      >
        <meshBasicMaterial
          map={glow}
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Main plate */}
      <RoundedBox args={[3.6, 2.5, 0.1]} radius={0.07} smoothness={3}>
        <meshStandardMaterial
          color={COLORS.plate}
          roughness={0.42}
          metalness={0.55}
        />
      </RoundedBox>

      {/* Screen face */}
      <Bar
        position={[0, 0, 0.052]}
        width={3.44}
        height={2.34}
        color={COLORS.screen}
      />

      {/* Browser chrome */}
      <Bar
        position={[0, 1.02, 0.06]}
        width={3.44}
        height={0.26}
        color={COLORS.chrome}
      />
      {[-1.6, -1.5, -1.4].map((x) => (
        <mesh key={x} position={[x, 1.02, 0.07]}>
          <circleGeometry args={[0.022, 12]} />
          <meshBasicMaterial color="#3a4363" />
        </mesh>
      ))}
      <Bar
        position={[-0.9, 1.02, 0.07]}
        width={1.1}
        height={0.11}
        color={COLORS.soft}
      />
      {[0.85, 1.15, 1.45].map((x) => (
        <Bar
          key={x}
          position={[x, 1.02, 0.07]}
          width={0.22}
          height={0.06}
          color={COLORS.line}
        />
      ))}

      {/* Left column: headline, copy, CTA */}
      <Bar
        position={[-0.86, 0.52, 0.065]}
        width={1.5}
        height={0.26}
        color={COLORS.accentSoft}
        emissive={0.25}
      />
      <Bar
        position={[-1.03, 0.24, 0.065]}
        width={1.16}
        height={0.08}
        color={COLORS.soft}
      />
      <Bar
        position={[-1.13, 0.09, 0.065]}
        width={0.96}
        height={0.08}
        color={COLORS.soft}
      />
      <Bar
        position={[-1.25, -0.06, 0.065]}
        width={0.72}
        height={0.08}
        color={COLORS.line}
      />
      <Bar
        position={[-1.3, -0.34, 0.065]}
        width={0.62}
        height={0.17}
        color={COLORS.accent}
        emissive={0.55}
      />
      <Bar
        position={[-0.72, -0.34, 0.065]}
        width={0.46}
        height={0.17}
        color={COLORS.line}
      />

      {/* Right column: media placeholder */}
      <Bar
        position={[0.92, 0.36, 0.065]}
        width={1.44}
        height={0.9}
        color={COLORS.soft}
      />
      <mesh position={[0.92, 0.36, 0.07]}>
        <circleGeometry args={[0.14, 20]} />
        <meshBasicMaterial color={COLORS.line} />
      </mesh>

      {/* Card row */}
      {[-1.14, -0.38, 0.38, 1.14].map((x) => (
        <group key={x}>
          <Bar
            position={[x, -0.78, 0.065]}
            width={0.66}
            height={0.42}
            color={COLORS.soft}
          />
          <Bar
            position={[x - 0.14, -0.7, 0.07]}
            width={0.34}
            height={0.05}
            color={COLORS.line}
          />
          <Bar
            position={[x - 0.06, -0.82, 0.07]}
            width={0.5}
            height={0.04}
            color={COLORS.line}
          />
        </group>
      ))}

      {/* Floating side data panel */}
      {quality === "high" ? (
        <>
          <group position={[2.16, 0.58, 0.62]} rotation={[0, -0.42, 0.03]}>
            <RoundedBox args={[1.1, 0.86, 0.05]} radius={0.05} smoothness={3}>
              <meshStandardMaterial
                color="#101731"
                roughness={0.35}
                metalness={0.5}
              />
            </RoundedBox>
            <Bar
              position={[-0.28, 0.28, 0.035]}
              width={0.42}
              height={0.05}
              color={COLORS.line}
            />
            {[
              [-0.34, 0.34],
              [-0.14, 0.5],
              [0.06, 0.24],
              [0.26, 0.42],
            ].map(([x, h]) => (
              <Bar
                key={x}
                position={[x, -0.32 + h / 2, 0.035]}
                width={0.12}
                height={h}
                color={COLORS.accent}
                emissive={0.35}
                opacity={0.9}
              />
            ))}
          </group>

          {/* Floating small panel */}
          <group position={[-2.12, -0.72, 0.5]} rotation={[0, 0.44, -0.02]}>
            <RoundedBox args={[0.94, 0.5, 0.05]} radius={0.05} smoothness={3}>
              <meshStandardMaterial
                color="#101731"
                roughness={0.35}
                metalness={0.5}
              />
            </RoundedBox>
            <Bar
              position={[-0.16, 0.1, 0.035]}
              width={0.5}
              height={0.05}
              color={COLORS.line}
            />
            <Bar
              position={[-0.24, -0.04, 0.035]}
              width={0.34}
              height={0.05}
              color={COLORS.aqua}
              emissive={0.4}
            />
            <Bar
              position={[-0.1, -0.16, 0.035]}
              width={0.62}
              height={0.04}
              color={COLORS.line}
            />
          </group>
        </>
      ) : null}

      {/* Accessibility markers */}
      {MARKER_SPOTS.slice(0, markerCount).map((spot, index) => (
        <Marker
          key={spot.join(",")}
          position={spot}
          index={index}
          active
          resolved={index >= stillBroken}
          reduceMotion={reduceMotion}
        />
      ))}

      {/* Scanning beam */}
      <group ref={beam} visible={false}>
        <Bar
          position={[0, 0, 0.12]}
          width={3.5}
          height={0.012}
          color="#c7d4ff"
          emissive={1.2}
        />
        <mesh
          position={[0, 0, 0.11]}
          scale={[3.9, 0.75, 1]}
          geometry={UNIT_PLANE}
        >
          <meshBasicMaterial
            map={beamGlow}
            transparent
            opacity={0.5}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {quality === "high" && scanning ? (
        <ScanParticles reduceMotion={reduceMotion} />
      ) : null}

      {/* Floating data labels */}
      {labels.map((label, index) => {
        const spots: Vec3[] = [
          [-1.92, 1.52, 0.4],
          [1.78, 1.68, 0.3],
          [2.18, -1.06, 0.4],
          [-2.08, 0.28, 0.35],
          [-1.2, -1.64, 0.4],
          [1.3, -1.6, 0.35],
        ];
        const base = spots[index % spots.length];
        const spot: Vec3 =
          quality === "high" ? base : [base[0] * 0.62, base[1] * 0.9, base[2]];
        return (
          <Html
            key={label}
            position={spot}
            center
            distanceFactor={4.4}
            zIndexRange={[10, 0]}
            style={{ pointerEvents: "none" }}
          >
            <span
              aria-hidden="true"
              className="whitespace-nowrap rounded-full border border-white/12 bg-ink-900/70 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-signal-300/90 uppercase backdrop-blur-sm"
            >
              {label}
            </span>
          </Html>
        );
      })}
    </group>
  );
}
