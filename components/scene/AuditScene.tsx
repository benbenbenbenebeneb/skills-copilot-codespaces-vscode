"use client";

import { useReducedMotion } from "framer-motion";
import { SceneCanvas } from "./SceneCanvas";
import { WebsiteModel } from "./WebsiteModel";
import { useDeviceTier } from "@/lib/useDeviceTier";

/**
 * Second 3D scene: the same interface with a scroll-driven number of
 * unresolved accessibility markers. Purely illustrative.
 */
export default function AuditScene({ unresolved }: { unresolved: number }) {
  const tier = useDeviceTier();
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <SceneCanvas quality={tier} cameraZ={tier === "high" ? 8.6 : 7.8}>
      <group scale={tier === "high" ? 1 : 0.96}>
        <WebsiteModel
          status="idle"
          unresolved={unresolved}
          quality={tier}
          reduceMotion={reduceMotion}
          labels={[]}
        />
      </group>
    </SceneCanvas>
  );
}
