"use client";

import {
  Component,
  type ReactNode,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import { Canvas } from "@react-three/fiber";
import { SceneFallback } from "./SceneFallback";
import { useHasWebGL } from "@/lib/useDeviceTier";

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

type SceneCanvasProps = {
  children: ReactNode;
  quality: "low" | "high";
  className?: string;
  cameraZ?: number;
};

/**
 * Thin wrapper around <Canvas> that adds device-aware quality settings, a
 * WebGL capability check and a graceful static fallback.
 */
export function SceneCanvas({
  children,
  quality,
  className,
  cameraZ = 6.4,
}: SceneCanvasProps) {
  const hasWebGL = useHasWebGL();
  const wrapper = useRef<HTMLDivElement>(null);
  // Stop rendering entirely while the canvas is off-screen.
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = wrapper.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasWebGL]);

  if (hasWebGL === false) {
    return <SceneFallback label="3D preview unavailable" />;
  }

  return (
    <SceneErrorBoundary
      fallback={<SceneFallback label="3D preview unavailable" />}
    >
      <div ref={wrapper} className="h-full w-full">
        <Canvas
          frameloop={visible ? "always" : "never"}
          className={className}
          dpr={[1, quality === "high" ? 1.75 : 1.3]}
          gl={{
            antialias: quality === "high",
            alpha: true,
            powerPreference: "high-performance",
          }}
          camera={{ position: [0, 0, cameraZ], fov: 34 }}
          style={{ touchAction: "pan-y" }}
        >
          <ambientLight intensity={1.35} />
          <directionalLight
            position={[4, 5, 7]}
            intensity={2.4}
            color="#e8edff"
          />
          <directionalLight
            position={[-6, -2, 4]}
            intensity={0.9}
            color="#4ee0d0"
          />
          <pointLight
            position={[0, 0.4, 3.2]}
            intensity={26}
            color="#7d99ff"
            distance={11}
          />

          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
