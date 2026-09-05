"use client";

import { useRef, useState, useEffect } from "react";
import type { Resume } from "@/types/resume";
import ResumePreview from "@/components/templates/ResumePreview";

// A4 source size in px (794px == 210mm @96dpi). The wrapper measures the
// PARENT width (stable layout size) and scales the page proportionally —
// visual only, aspect ratio kept. Measuring the parent (never the scaled
// box itself) avoids an aspect-ratio feedback loop.
export const A4_W = 794;
export const A4_H = 1123;

export default function ScaledResume({ resume, className = "" }: { resume: Resume; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const next = el.clientWidth;
      setW((prev) => (prev === next ? prev : next));
    });
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  const scale = w > 0 ? w / A4_W : 0;
  return (
    <div ref={wrapRef} style={{ width: "100%" }} className={className}>
      <div
        className="rounded-xl overflow-hidden border border-zinc-800 bg-white"
        style={
          w > 0
            ? { width: w, height: Math.round(A4_H * scale) }
            : { width: "100%", aspectRatio: "210 / 297" }
        }
      >
        <div style={{ width: A4_W, transform: `scale(${scale || 0.36})`, transformOrigin: "top left" }} className="pointer-events-none">
          <ResumePreview resume={resume} />
        </div>
      </div>
    </div>
  );
}
