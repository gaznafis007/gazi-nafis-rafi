"use client";

import { SceneFrame } from "@/components/three/scene-frame";
import { SkillsSphereContent } from "@/components/three/skills-sphere-content";
import { SkillsFallback } from "@/components/effects/skills-fallback";

export function SkillsScene() {
  return (
    <SceneFrame
      className="absolute inset-0"
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      fallback={<SkillsFallback />}
    >
      <SkillsSphereContent />
    </SceneFrame>
  );
}
