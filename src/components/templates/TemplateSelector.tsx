"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useResumeStore } from "@/store/resumeStore";
import { TEMPLATE_REGISTRY, TemplateLayout } from "./registry";
import { X, Check, Search } from "lucide-react";
import Button from "@/components/ui/Button";

const GROUPS: { id: TemplateLayout | "All"; label: string }[] = [
  { id: "All", label: "All" },
  { id: "single", label: "Single column" },
  { id: "sidebar-left", label: "Sidebar left" },
  { id: "sidebar-right", label: "Sidebar right" },
  { id: "top-accent", label: "Top band" },
  { id: "photo-top", label: "Photo" },
  { id: "dark", label: "Dark" },
];

function Thumb({ layout, accent }: { layout: TemplateLayout; accent: string }) {
  const bar = <div className="h-1.5 rounded-full w-1/2 mb-1" style={{ background: accent }} />;
  const lines = [100, 85, 70].map((w, i) => <div key={i} className="h-1 bg-zinc-200 rounded mb-1" style={{ width: `${w}%` }} />);
  if (layout === "sidebar-left" || layout === "sidebar-right") {
    const left = layout === "sidebar-left";
    return (
      <div className="w-full h-full bg-white rounded-md p-2 flex gap-1">
        {left && <div className="w-1/3 rounded-sm p-1" style={{ background: accent }}>{bar}<div className="h-1 bg-white/40 rounded mb-1" /><div className="h-1 bg-white/40 rounded w-4/5" /></div>}
        <div className="flex-1">{!left && bar}{lines}</div>
        {!left && <div className="w-1/3 rounded-sm p-1" style={{ background: accent }}><div className="h-1 bg-white/40 rounded mb-1" /><div className="h-1 bg-white/40 rounded w-4/5" /></div>}
      </div>
    );
  }
  if (layout === "top-accent") {
    return (
      <div className="w-full h-full bg-white rounded-md overflow-hidden">
        <div className="p-2" style={{ background: accent }}><div className="h-1.5 bg-white/90 rounded-full w-1/2 mb-1" /><div className="h-1 bg-white/50 rounded w-2/3" /></div>
        <div className="p-2">{lines}</div>
      </div>
    );
  }
  if (layout === "photo-top") {
    return (
      <div className="w-full h-full bg-white rounded-md p-2 text-center">
        <div className="w-6 h-6 rounded-full mx-auto mb-1" style={{ background: `${accent}33`, border: `2px solid ${accent}` }} />
        <div className="h-1.5 rounded-full w-1/2 mx-auto mb-1" style={{ background: accent }} />
        {lines}
      </div>
    );
  }
  if (layout === "dark") {
    return (
      <div className="w-full h-full rounded-md p-2" style={{ background: "#131315" }}>
        <div className="h-1.5 rounded-full w-1/2 mb-1" style={{ background: accent }} />
        {[100, 85, 70].map((w, i) => <div key={i} className="h-1 bg-zinc-700 rounded mb-1" style={{ width: `${w}%` }} />)}
      </div>
    );
  }
  return <div className="w-full h-full bg-white rounded-md p-2">{bar}<div className="h-px bg-zinc-200 mb-1.5" />{lines}</div>;
}

export default function TemplateSelector({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const current = useResumeStore((s) => s.resumes.find((r) => r.id === s.currentResumeId));
    const updateTemplate = useResumeStore((s) => s.updateTemplate);
    const [q, setQ] = useState("");
    const [group, setGroup] = useState<TemplateLayout | "All">("All");

    const list = useMemo(() => TEMPLATE_REGISTRY
      .filter((t) => (group === "All" || t.group === group) && t.name.toLowerCase().includes(q.toLowerCase()))
      .sort((a, b) => a.group.localeCompare(b.group) || a.name.localeCompare(b.name)),
      [group, q]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <motion.div initial={{ opacity: 0, scale: 0.97, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="bg-[#111113] border border-zinc-800 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                <div className="flex items-center justify-between p-5 border-b border-zinc-800">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight">Templates <span className="text-zinc-500 font-normal">· {TEMPLATE_REGISTRY.length}</span></h2>
                        <p className="text-[13px] text-zinc-500">Each template changes layout, not just color. Content is preserved.</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full"><X className="w-5 h-5" /></button>
                </div>
                <div className="flex items-center gap-2 p-4 border-b border-zinc-800/60">
                    <div className="relative flex-1 max-w-xs">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search templates" className="input !py-2 !pl-9" />
                    </div>
                    <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
                        {GROUPS.map((g) => (
                            <button key={g.id} onClick={() => setGroup(g.id)} className={`text-[12px] px-3 py-1.5 rounded-full border whitespace-nowrap transition-colors ${group === g.id ? "bg-[#B91C1C] text-white border-[#B91C1C] font-semibold" : "border-zinc-800 text-zinc-400 hover:border-zinc-600"}`}>{g.label}</button>
                        ))}
                    </div>
                </div>
                <div className="p-5 overflow-y-auto scrollbar-thin grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {list.map((t) => {
                        const sel = current?.templateId === t.id;
                        return (
                            <button key={t.id} onClick={() => { updateTemplate(t.id); onClose(); }}
                                className={`group text-left rounded-xl overflow-hidden border transition-all hover:-translate-y-0.5 ${sel ? "border-[#B91C1C] ring-1 ring-[#B91C1C]/40" : "border-zinc-800 hover:border-zinc-600"}`}>
                                <div className="aspect-[8.5/11] p-3 relative bg-[#0c0c0e]">
                                    <Thumb layout={t.group} accent={t.accent} />
                                    {sel && <div className="absolute top-2 right-2 bg-[#B91C1C] text-white rounded-full p-1"><Check className="w-3.5 h-3.5" /></div>}
                                </div>
                                <div className="p-2.5 bg-[#141416]">
                                    <p className="text-[12px] font-medium text-white truncate">{t.name}</p>
                                    <p className="text-[11px] text-zinc-500">{t.group} · {t.description}</p>
                                </div>
                            </button>
                        );
                    })}
                </div>
                <div className="p-4 border-t border-zinc-800 flex justify-end"><Button variant="outline" size="sm" onClick={onClose}>Close</Button></div>
            </motion.div>
        </div>
    );
}
