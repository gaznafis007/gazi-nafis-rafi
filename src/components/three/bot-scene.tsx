"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { RobotBot } from "@/components/three/robot-bot";
import { SceneFrame } from "@/components/three/scene-frame";
import { BotFallback } from "@/components/effects/bot-fallback";

export function BotScene() {
  return (
    <SceneFrame
      className="absolute inset-0"
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      fallback={<BotFallback />}
    >
      {/* Key / fill / rim. The rim light is what separates the bot's silhouette
          from the dark page behind it. */}
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} color="#c8ffe0" />
      <pointLight position={[-4, -1, 3]} intensity={2.2} color="#22d3ee" />
      <pointLight position={[0, 1.5, -4]} intensity={2.6} color="#4ade80" />
      <spotLight
        position={[0, 5, -3]}
        angle={0.7}
        penumbra={1}
        intensity={2.4}
        color="#86efac"
      />

      {/* Built from lightformers rather than an HDR preset, so there is no
          remote file to fetch and the reflections stay on-palette. */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3}
          color="#4ade80"
          scale={[10, 10, 1]}
          position={[-6, 3, -4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#22d3ee"
          scale={[10, 10, 1]}
          position={[6, -2, -3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={3.2}
          color="#ffffff"
          scale={5}
          position={[0, 7, 3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#86efac"
          scale={[12, 3, 1]}
          position={[0, -6, 2]}
          target={[0, 0, 0]}
        />
      </Environment>

      <RobotBot />
    </SceneFrame>
  );
}
