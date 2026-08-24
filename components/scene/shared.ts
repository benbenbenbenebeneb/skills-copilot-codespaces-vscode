import * as THREE from "three";

/** Shared geometry — every flat UI element in the 3D website reuses this. */
export const UNIT_PLANE = new THREE.PlaneGeometry(1, 1);

export const COLORS = {
  plate: "#111a30",
  screen: "#16203c",
  chrome: "#212c4d",
  soft: "#2c3859",
  line: "#44527d",
  accent: "#7d99ff",
  accentSoft: "#4a5da8",
  aqua: "#2bc7b8",
  high: "#ff7a6b",
  ok: "#4fd08a",
} as const;

/** Builds a soft radial-gradient texture on a canvas (no network request). */
export function createGlowTexture(
  inner = "rgba(139,163,255,0.85)",
  outer = "rgba(139,163,255,0)",
): THREE.Texture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, inner);
    gradient.addColorStop(1, outer);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
