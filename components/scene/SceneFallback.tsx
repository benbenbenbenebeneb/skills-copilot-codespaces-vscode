/**
 * Static, dependency-free stand-in for the 3D scene. Rendered when WebGL is
 * unavailable or the renderer fails, so the page never loses its visual anchor.
 */
export function SceneFallback({ label }: { label?: string }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center p-6"
      aria-hidden="true"
    >
      <div className="af-glass w-full max-w-lg rounded-2xl p-4">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 h-2 w-32 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-5 gap-4">
          <div className="col-span-3 space-y-3">
            <div className="h-8 w-full rounded-lg bg-signal-500/25" />
            <div className="h-2 w-11/12 rounded-full bg-white/10" />
            <div className="h-2 w-9/12 rounded-full bg-white/10" />
            <div className="h-2 w-7/12 rounded-full bg-white/[0.07]" />
            <div className="flex gap-2 pt-1">
              <div className="h-6 w-20 rounded-md bg-signal-500/70" />
              <div className="h-6 w-16 rounded-md bg-white/10" />
            </div>
          </div>
          <div className="col-span-2 rounded-lg bg-white/[0.06]" />
        </div>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="h-14 rounded-lg bg-white/[0.05]" />
          ))}
        </div>
      </div>
      {label ? (
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.2em] text-faint uppercase">
          {label}
        </span>
      ) : null}
    </div>
  );
}
