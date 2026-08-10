"use client";

import { Billboard, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/components/providers/motion-provider";
import { skills } from "@/content/skills";
import { globalPointer, startGlobalPointer } from "@/lib/global-pointer";

const RADIUS = 2.3;
const GREEN = new THREE.Color("#4ade80");
const CYAN = new THREE.Color("#22d3ee");

function fibonacciSphere(count: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const offset = 2 / count;
  const increment = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = i * offset - 1 + offset / 2;
    const r = Math.sqrt(1 - y * y);
    const phi = i * increment;
    points.push(
      new THREE.Vector3(
        Math.cos(phi) * r * radius,
        y * radius,
        Math.sin(phi) * r * radius
      )
    );
  }
  return points;
}

/**
 * Line mesh connecting each node to its nearest neighbours, so the sphere
 * reads as a network graph rather than floating words.
 */
function Connections({ points }: { points: THREE.Vector3[] }) {
  const geometry = useMemo(() => {
    const vertices: number[] = [];
    const colors: number[] = [];

    points.forEach((a, i) => {
      const neighbours = points
        .map((b, j) => ({ b, j, d: a.distanceTo(b) }))
        .filter((n) => n.j !== i)
        .sort((m, n) => m.d - n.d)
        .slice(0, 2);

      neighbours.forEach(({ b }) => {
        vertices.push(a.x, a.y, a.z, b.x, b.y, b.z);
        const c = i % 3 === 0 ? CYAN : GREEN;
        colors.push(c.r, c.g, c.b, c.r, c.g, c.b);
      });
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return geo;
  }, [points]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial vertexColors transparent opacity={0.22} />
    </lineSegments>
  );
}

/** Pulsing node marker. Always visible even if the label font is slow. */
function Node({
  position,
  color,
  index,
}: {
  position: THREE.Vector3;
  color: string;
  index: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    const pulse =
      1 + Math.sin(state.clock.elapsedTime * 1.6 + index * 0.7) * 0.28;
    ref.current.scale.setScalar(pulse);
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

export function SkillsSphereContent() {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  const displaySkills = useMemo(
    () => skills.filter((s) => s.featured).slice(0, 22),
    []
  );
  const positions = useMemo(
    () => fibonacciSphere(displaySkills.length, RADIUS),
    [displaySkills.length]
  );

  useEffect(() => startGlobalPointer(), []);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g || reducedMotion) return;

    // Constant drift, nudged by where the pointer is on the page.
    g.rotation.y += delta * (0.16 + globalPointer.x * 0.22);
    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      Math.sin(state.clock.elapsedTime * 0.25) * 0.12 + globalPointer.y * 0.28,
      0.04
    );
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <group ref={groupRef}>
        {/* Wireframe cage */}
        <mesh>
          <icosahedronGeometry args={[RADIUS, 1]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.09}
          />
        </mesh>

        <Connections points={positions} />

        {positions.map((p, i) => (
          <Node
            key={displaySkills[i].name}
            position={p}
            color={i % 3 === 0 ? "#22d3ee" : "#4ade80"}
            index={i}
          />
        ))}

        {/* Labels load a webfont via troika. Keeping them behind their own
            boundary means the graph still renders if the font is slow. */}
        <Suspense fallback={null}>
          {positions.map((p, i) => (
            <Billboard
              key={`${displaySkills[i].name}-label`}
              position={[p.x * 1.14, p.y * 1.14, p.z * 1.14]}
            >
              <Text
                fontSize={0.14}
                color={i % 3 === 0 ? "#22d3ee" : "#4ade80"}
                anchorX="center"
                anchorY="middle"
                maxWidth={1.5}
                outlineWidth={0.006}
                outlineColor="#04120b"
              >
                {displaySkills[i].name}
              </Text>
            </Billboard>
          ))}
        </Suspense>
      </group>
    </>
  );
}
