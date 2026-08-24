"use client";

import { useReducedMotion } from "framer-motion";
import { SceneCanvas } from "./SceneCanvas";
import { WebsiteModel } from "./WebsiteModel";
import { useDeviceTier } from "@/lib/useDeviceTier";
import { useScan } from "@/components/ScanProvider";

const FULL_LABELS = [
  "ACCESSIBILITY",
  "CONTRAST",
  "ALT TEXT",
  "KEYBOARD",
  "FORMS",
  "ARIA",
];

export default function HeroScene() {
  const tier = useDeviceTier();
  const reduceMotion = useReducedMotion() ?? false;
  const { status, runId } = useScan();
  const labels = tier === "high" ? FULL_LABELS : FULL_LABELS.slice(0, 2);

  return (
    <SceneCanvas quality={tier} cameraZ={tier === "high" ? 8.4 : 7.6}>
      <group scale={tier === "high" ? 1 : 0.96}>
        <WebsiteModel
          status={status}
          quality={tier}
          reduceMotion={reduceMotion}
          labels={labels}
          runId={runId}
        />
      </group>
    </SceneCanvas>
  );
}
