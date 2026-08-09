"use client";

import { Float, RoundedBox, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { globalPointer, startGlobalPointer } from "@/lib/global-pointer";

const GREEN = "#4ade80";
const CYAN = "#22d3ee";
const AMBER = "#fbbf24";
const PANEL = "#132420";
/** Body shell — a desaturated green steel, light enough to catch highlights. */
const METAL = "#4a6b5b";
/** Recessed parts (ear pods, antenna, limbs) sit a shade darker. */
const METAL_DARK = "#35513f";

/**
 * Shared shell material.
 *
 * Metalness is kept moderate on purpose: fully metallic surfaces only show
 * what they reflect, so with no environment behind them they render black.
 * A mid metalness plus a decent envMapIntensity keeps the panels reading as
 * brushed metal while still picking up the scene lights.
 */
function ShellMaterial({ tone = METAL }: { tone?: string }) {
  return (
    <meshStandardMaterial
      color={tone}
      metalness={0.55}
      roughness={0.34}
      envMapIntensity={1.6}
    />
  );
}

/** Things the bot says on its face screen, cycled slowly. */
const MOODS = ["< / >", "[ ok ]", "~/dev", "npm i", "> _", "0x1F"];

/** Glowing ring that orbits the bot. */
function OrbitRing({
  radius,
  speed,
  tilt,
  color,
}: {
  radius: number;
  speed: number;
  tilt: [number, number, number];
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.z += delta * speed;
  });

  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, 0.012, 8, 96]} />
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </mesh>
  );
}

/** Small data cubes circling the bot. */
function DataCubes({ count = 7, boost }: { count?: number; boost: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  const cubes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        return {
          angle,
          radius: 1.9 + Math.random() * 0.5,
          y: (Math.random() - 0.5) * 1.6,
          scale: 0.05 + Math.random() * 0.05,
          speed: 0.25 + Math.random() * 0.3,
        };
      }),
    [count]
  );

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y += delta * (0.18 + boost.current * 1.8);
    group.current.children.forEach((child, i) => {
      child.rotation.x += delta * cubes[i].speed;
      child.rotation.y += delta * cubes[i].speed * 0.7;
      child.position.y =
        cubes[i].y + Math.sin(state.clock.elapsedTime * 0.7 + i) * 0.12;
    });
  });

  return (
    <group ref={group}>
      {cubes.map((c, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(c.angle) * c.radius,
            c.y,
            Math.sin(c.angle) * c.radius,
          ]}
          scale={c.scale}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? GREEN : CYAN}
            emissive={i % 2 === 0 ? GREEN : CYAN}
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export function RobotBot() {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const antennaRef = useRef<THREE.Mesh>(null);
  const antennaMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);

  const reducedMotion = useReducedMotion();
  // Frame-rate state lives in refs; using React state here would re-render 60x/s.
  const blinkT = useRef(0);
  const nextBlink = useRef(3.5);
  const boost = useRef(0);
  const spin = useRef(0);

  const [mood, setMood] = useState(0);
  const [alert, setAlert] = useState(false);

  useEffect(() => startGlobalPointer(), []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => setMood((m) => (m + 1) % MOODS.length), 2600);
    return () => clearInterval(id);
  }, [reducedMotion]);

  /** Poke the bot: it spins, flashes amber and speeds up its orbit. */
  const poke = () => {
    boost.current = 1;
    spin.current = Math.PI * 2;
    setAlert(true);
    setTimeout(() => setAlert(false), 900);
  };

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const t = state.clock.elapsedTime;
    boost.current = THREE.MathUtils.damp(boost.current, 0, 2.2, delta);

    if (rootRef.current) {
      // Work off the spin budget from the last poke.
      const step = Math.min(spin.current, delta * 9);
      spin.current -= step;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        globalPointer.x * 0.5,
        0.05
      ) + step;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -globalPointer.y * 0.22,
        0.05
      );
    }

    // Head tracks a little further for a "looking at you" feel.
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        globalPointer.x * 0.4,
        0.08
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        -globalPointer.y * 0.22,
        0.08
      );
    }

    // Blink on an irregular schedule so it never looks metronomic.
    blinkT.current += delta;
    if (blinkT.current > nextBlink.current + 0.16) {
      blinkT.current = 0;
      nextBlink.current = 2.5 + Math.random() * 3.5;
    }
    const blinking = blinkT.current > nextBlink.current;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(
        leftEyeRef.current.scale.y,
        blinking ? 0.12 : 1,
        0.4
      );
      rightEyeRef.current.scale.y = leftEyeRef.current.scale.y;
    }

    if (antennaRef.current) {
      antennaRef.current.scale.setScalar(
        1 + Math.sin(t * 3) * 0.22 + boost.current * 0.6
      );
    }
    if (antennaMatRef.current) {
      antennaMatRef.current.emissiveIntensity = 3 + boost.current * 6;
    }

    // Idle arm sway, exaggerated right after a poke.
    const swing = 1 + boost.current * 2.5;
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = 0.35 + Math.sin(t * 1.2) * 0.12 * swing;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z =
        -0.35 - Math.sin(t * 1.2 + 0.5) * 0.12 * swing;
    }
  });

  const eyeColor = alert ? AMBER : GREEN;

  return (
    <group scale={0.92} position={[0, -0.15, 0]} onClick={poke}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.14}
        floatIntensity={reducedMotion ? 0 : 0.55}
      >
        <group ref={rootRef}>
          {/* ---------- Head ---------- */}
          <group ref={headRef} position={[0, 0.92, 0]}>
            <RoundedBox args={[1.35, 1.0, 0.95]} radius={0.2} smoothness={5}>
              <ShellMaterial />
            </RoundedBox>

            {/* Face screen */}
            <RoundedBox
              args={[1.08, 0.66, 0.06]}
              radius={0.08}
              smoothness={4}
              position={[0, 0.02, 0.49]}
            >
              <meshStandardMaterial
                color={PANEL}
                emissive={GREEN}
                emissiveIntensity={0.45}
                metalness={0.15}
                roughness={0.35}
              />
            </RoundedBox>

            {/* Eyes */}
            <mesh ref={leftEyeRef} position={[-0.24, 0.06, 0.54]}>
              <capsuleGeometry args={[0.075, 0.1, 4, 12]} />
              <meshStandardMaterial
                color={eyeColor}
                emissive={eyeColor}
                emissiveIntensity={3.2}
                toneMapped={false}
              />
            </mesh>
            <mesh ref={rightEyeRef} position={[0.24, 0.06, 0.54]}>
              <capsuleGeometry args={[0.075, 0.1, 4, 12]} />
              <meshStandardMaterial
                color={eyeColor}
                emissive={eyeColor}
                emissiveIntensity={3.2}
                toneMapped={false}
              />
            </mesh>

            {/* Mouth readout. Text pulls a webfont, so it renders inside its
                own boundary — a slow font must not blank out the whole bot. */}
            <Suspense fallback={null}>
              <Text
                position={[0, -0.22, 0.55]}
                fontSize={0.11}
                color={alert ? AMBER : CYAN}
                anchorX="center"
                anchorY="middle"
              >
                {alert ? "!! hey !!" : MOODS[mood]}
              </Text>
            </Suspense>

            {/* Ear pods */}
            <mesh position={[-0.73, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.16, 0.16, 0.12, 16]} />
              <ShellMaterial tone={METAL_DARK} />
            </mesh>
            <mesh position={[0.73, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.16, 0.16, 0.12, 16]} />
              <ShellMaterial tone={METAL_DARK} />
            </mesh>

            {/* Antenna */}
            <mesh position={[0, 0.62, 0]}>
              <cylinderGeometry args={[0.022, 0.022, 0.34, 8]} />
              <ShellMaterial tone={METAL_DARK} />
            </mesh>
            <mesh ref={antennaRef} position={[0, 0.84, 0]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial
                ref={antennaMatRef}
                color={alert ? AMBER : CYAN}
                emissive={alert ? AMBER : CYAN}
                emissiveIntensity={3}
                toneMapped={false}
              />
            </mesh>
          </group>

          {/* ---------- Body ---------- */}
          <group position={[0, -0.28, 0]}>
            <RoundedBox args={[1.15, 1.15, 0.8]} radius={0.16} smoothness={5}>
              <ShellMaterial />
            </RoundedBox>

            {/* Chest plate, a touch lighter so the torso doesn't read flat */}
            <RoundedBox
              args={[0.72, 0.78, 0.04]}
              radius={0.05}
              smoothness={4}
              position={[0, 0.02, 0.41]}
            >
              <meshStandardMaterial
                color="#5c8271"
                metalness={0.5}
                roughness={0.42}
                envMapIntensity={1.4}
              />
            </RoundedBox>

            {/* Chest core */}
            <mesh position={[0, 0.1, 0.42]}>
              <ringGeometry args={[0.12, 0.19, 32]} />
              <meshBasicMaterial color={GREEN} toneMapped={false} />
            </mesh>
            <mesh position={[0, 0.1, 0.43]}>
              <circleGeometry args={[0.1, 24]} />
              <meshStandardMaterial
                color={GREEN}
                emissive={GREEN}
                emissiveIntensity={2.6}
                toneMapped={false}
              />
            </mesh>

            {/* Status LEDs */}
            {[-0.3, -0.1, 0.1, 0.3].map((x, i) => (
              <mesh key={i} position={[x, -0.32, 0.42]}>
                <boxGeometry args={[0.06, 0.06, 0.02]} />
                <meshStandardMaterial
                  color={i % 2 === 0 ? CYAN : GREEN}
                  emissive={i % 2 === 0 ? CYAN : GREEN}
                  emissiveIntensity={2}
                  toneMapped={false}
                />
              </mesh>
            ))}
          </group>

          {/* ---------- Arms ---------- */}
          <group ref={leftArmRef} position={[-0.72, -0.16, 0]}>
            <mesh position={[-0.1, -0.3, 0]}>
              <capsuleGeometry args={[0.085, 0.5, 4, 12]} />
              <ShellMaterial tone={METAL_DARK} />
            </mesh>
            <mesh position={[-0.16, -0.64, 0]}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial
                color={GREEN}
                emissive={GREEN}
                emissiveIntensity={1.2}
                toneMapped={false}
              />
            </mesh>
          </group>

          <group ref={rightArmRef} position={[0.72, -0.16, 0]}>
            <mesh position={[0.1, -0.3, 0]}>
              <capsuleGeometry args={[0.085, 0.5, 4, 12]} />
              <ShellMaterial tone={METAL_DARK} />
            </mesh>
            <mesh position={[0.16, -0.64, 0]}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial
                color={CYAN}
                emissive={CYAN}
                emissiveIntensity={1.2}
                toneMapped={false}
              />
            </mesh>
          </group>

          {/* ---------- Hover base ---------- */}
          <mesh position={[0, -1.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.3, 0.52, 40]} />
            <meshBasicMaterial
              color={GREEN}
              transparent
              opacity={0.28}
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          </mesh>

          {/* Orbiting rings + data cubes */}
          <OrbitRing radius={1.75} speed={0.3} tilt={[Math.PI / 2.1, 0, 0]} color={GREEN} />
          <OrbitRing radius={2.05} speed={-0.22} tilt={[Math.PI / 2.6, 0.5, 0]} color={CYAN} />
          <DataCubes boost={boost} />

          {/* Transparent hit target so the whole bot is clickable, not just
              the thin geometry the pointer happens to land on. Raycasting
              skips `visible={false}` meshes, hence the zero-opacity material. */}
          <mesh>
            <sphereGeometry args={[1.7, 8, 8]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}
