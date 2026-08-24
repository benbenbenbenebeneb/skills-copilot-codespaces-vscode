"use client";

import { useId, useRef, useState } from "react";
import { checkUrl } from "@/lib/demoScan";
import { useScan } from "@/components/ScanProvider";

type ScanFormProps = {
  /** Must be unique per instance; the navbar focuses `scan-url`. */
  inputId?: string;
  label?: string;
  buttonLabel?: string;
  hint?: string;
  className?: string;
};

export function ScanForm({
  inputId,
  label = "Website address",
  buttonLabel = "Start free scan",
  hint = "No credit card required. Nothing is sent to your website.",
  className = "",
}: ScanFormProps) {
  const generatedId = useId();
  const id = inputId ?? `scan-url-${generatedId}`;
  const errorId = `${id}-error`;
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { start, status } = useScan();

  const running = status === "scanning" || status === "analyzing";

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = checkUrl(value);

    if (!result.ok) {
      setError(result.message);
      inputRef.current?.focus();
      return;
    }

    setError(null);
    start(result.host);

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document.getElementById("report")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <form onSubmit={onSubmit} noValidate className={className}>
      <label htmlFor={id} className="af-eyebrow mb-2 block text-mute/90">
        {label}
      </label>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          ref={inputRef}
          id={id}
          name="website"
          type="text"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          maxLength={200}
          placeholder="https://yourwebsite.nl"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (error) setError(null);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="af-input min-w-0 flex-1 px-4 py-3.5 text-base"
        />
        <button
          type="submit"
          className="af-btn af-btn-primary shrink-0 px-6 py-3.5 text-sm sm:text-base"
        >
          {running
            ? "Running demo…"
            : status === "complete"
              ? "Run demo again"
              : buttonLabel}
        </button>
      </div>

      <p
        id={errorId}
        role="alert"
        className={`mt-2 text-sm text-sev-high ${error ? "" : "sr-only"}`}
      >
        {error ?? ""}
      </p>

      {hint ? <p className="mt-2.5 text-sm text-faint">{hint}</p> : null}
    </form>
  );
}
