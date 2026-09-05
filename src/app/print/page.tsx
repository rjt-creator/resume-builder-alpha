"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useResumeStore } from "@/store/resumeStore";
import ResumePreview from "@/components/templates/ResumePreview";
import { getFixture } from "@/utils/printFixtures";

function PrintContent() {
    const params = useSearchParams();
    const id = params.get("id");
    const fixture = params.get("fixture");
    const template = params.get("template");
    const autoprint = params.get("autoprint") === "1";

    const stored = useResumeStore((s) => s.resumes.find((r) => r.id === s.currentResumeId));
    const byId = useResumeStore((s) => (id ? s.resumes.find((r) => r.id === id) : undefined));
    const [ready, setReady] = useState(false);

    const resume = useMemo(() => {
        if (fixture) return getFixture(fixture, template);
        const r = byId ?? stored ?? null;
        if (!r) return null;
        return template ? { ...r, templateId: template } : r;
    }, [fixture, template, byId, stored]);

    // Wait for fonts + images so the printed PDF matches the preview exactly,
    // then notify a hosting iframe (editor download flow) that we are ready.
    useEffect(() => {
        if (!resume) return;
        let cancelled = false;
        (async () => {
            try {
                await (document as any).fonts?.ready;
            } catch { /* system fonts render synchronously */ }
            try {
                const imgs = Array.from(document.images);
                await Promise.all(
                    imgs.map((img) =>
                        img.complete && img.naturalWidth > 0
                            ? Promise.resolve()
                            : new Promise<void>((resolve) => {
                                img.onload = () => resolve();
                                img.onerror = () => resolve();
                                setTimeout(() => resolve(), 2500);
                            })
                    )
                );
            } catch { /* images are decorative; never block printing */ }
            await new Promise((r) => setTimeout(r, 250));
            if (!cancelled) {
                setReady(true);
                try {
                    window.parent?.postMessage("resume-print-ready", "*");
                } catch { /* top-level tab: no parent to notify */ }
                if (autoprint && window.parent === window) {
                    window.print();
                }
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [resume, autoprint]);

    if (!resume) {
        return (
            <div style={{ fontFamily: "sans-serif", padding: 40, color: "#333" }}>
                No resume found. Open this page from the editor or add ?fixture=short.
            </div>
        );
    }

    return (
        <div className="resume-sheet-bg">
            <div className="no-print" style={{ textAlign: "center", padding: "24px 0 16px", display: "flex", gap: 8, justifyContent: "center" }}>
                <button
                    onClick={() => window.print()}
                    disabled={!ready}
                    style={{
                        background: ready ? "#B91C1C" : "#888",
                        color: "#fff",
                        border: "none",
                        borderRadius: 999,
                        padding: "10px 28px",
                        fontSize: 14,
                        fontWeight: 600,
                        cursor: ready ? "pointer" : "wait",
                    }}
                >
                    {ready ? "Print / Save as PDF" : "Preparing…"}
                </button>
                <button
                    onClick={() => window.close()}
                    style={{ background: "transparent", color: "#fff", border: "1px solid #888", borderRadius: 999, padding: "10px 20px", fontSize: 14, cursor: "pointer" }}
                >
                    Close
                </button>
            </div>
            <div id="resume-print-root" style={{ width: "210mm", margin: "0 auto" }}>
                <div className="resume-print-page" style={{ width: "210mm", background: "#fff" }}>
                    <ResumePreview resume={resume} forExport />
                </div>
            </div>
        </div>
    );
}

export default function PrintPage() {
    return (
        <Suspense fallback={<div style={{ padding: 40, fontFamily: "sans-serif" }}>Loading…</div>}>
            <PrintContent />
        </Suspense>
    );
}
