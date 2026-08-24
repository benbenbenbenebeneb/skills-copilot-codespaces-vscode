"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import {
  PHASE_TIMELINE,
  REDUCED_MOTION_SCALE,
  type ScanStatus,
} from "@/lib/demoScan";

type ScanContextValue = {
  status: ScanStatus;
  label: string;
  /** Host of the address the visitor typed — display only, never requested. */
  target: string | null;
  /** Increments on every run so animations can restart cleanly. */
  runId: number;
  start: (host: string) => void;
  reset: () => void;
};

const ScanContext = createContext<ScanContextValue | null>(null);

export function ScanProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<ScanStatus>("idle");
  const [label, setLabel] = useState(PHASE_TIMELINE[0].label);
  const [target, setTarget] = useState<string | null>(null);
  const [runId, setRunId] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const reduceMotion = useReducedMotion();

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const start = useCallback(
    (host: string) => {
      clearTimers();
      setTarget(host);
      setRunId((id) => id + 1);
      const scale = reduceMotion ? REDUCED_MOTION_SCALE : 1;

      PHASE_TIMELINE.forEach((phase) => {
        const run = () => {
          setStatus(phase.status);
          setLabel(phase.label);
        };
        if (phase.at === 0) {
          run();
          return;
        }
        timers.current.push(setTimeout(run, phase.at * scale));
      });
    },
    [clearTimers, reduceMotion],
  );

  const reset = useCallback(() => {
    clearTimers();
    setStatus("idle");
    setLabel(PHASE_TIMELINE[0].label);
    setTarget(null);
  }, [clearTimers]);

  const value = useMemo<ScanContextValue>(
    () => ({ status, label, target, runId, start, reset }),
    [status, label, target, runId, start, reset],
  );

  return (
    <ScanContext.Provider value={value}>
      {/* "user" keeps opacity fades but drops movement for reduced-motion visitors. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ScanContext.Provider>
  );
}

export function useScan(): ScanContextValue {
  const context = useContext(ScanContext);
  if (!context) {
    throw new Error("useScan must be used inside <ScanProvider>");
  }
  return context;
}
