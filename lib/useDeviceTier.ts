"use client";

import { useSyncExternalStore } from "react";

export type DeviceTier = "low" | "high";

const TIER_QUERY = "(min-width: 768px) and (pointer: fine)";

function subscribeToTier(onChange: () => void) {
  const query = window.matchMedia(TIER_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function readTier(): DeviceTier {
  const cores = navigator.hardwareConcurrency ?? 4;
  return window.matchMedia(TIER_QUERY).matches && cores >= 4 ? "high" : "low";
}

/**
 * Coarse device capability hint used to scale the 3D scenes down on phones,
 * low-core machines and touch devices. Renders as "low" on the server so the
 * first paint is always the cheap variant.
 */
export function useDeviceTier(): DeviceTier {
  return useSyncExternalStore(subscribeToTier, readTier, () => "low");
}

let webGLSupport: boolean | null = null;

function readWebGL(): boolean {
  if (webGLSupport !== null) return webGLSupport;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ??
      canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl");
    webGLSupport = Boolean(gl);
    (gl as WebGLRenderingContext | null)
      ?.getExtension("WEBGL_lose_context")
      ?.loseContext();
  } catch {
    webGLSupport = false;
  }

  return webGLSupport;
}

function noopSubscribe() {
  return () => {};
}

/** True when the browser can give us a WebGL context; null while unknown (SSR). */
export function useHasWebGL(): boolean | null {
  return useSyncExternalStore(noopSubscribe, readWebGL, () => null);
}
