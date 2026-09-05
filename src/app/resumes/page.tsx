"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useResumeStore } from "@/store/resumeStore";
import { FileText, Copy, Trash2, ArrowLeft, Briefcase, Mail, LayoutGrid } from "lucide-react";
import { format } from "date-fns";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import { getTemplate } from "@/components/templates/registry";

export default function ResumesPage() {
    const { resumes, createResume, duplicateResume, deleteResume, setCurrentResume } = useResumeStore();
    const [showCreate, setShowCreate] = useState(false);
    const [name, setName] = useState("");
    const [delId, setDelId] = useState<string | null>(null);

    const doCreate = () => {
        if (name.trim()) { createResume(name.trim()); setName(""); setShowCreate(false); }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0b] text-zinc-100 flex">
            <aside className="hidden md:flex w-60 shrink-0 flex-col border-r border-zinc-800/80 bg-[#0e0e10] p-5">
                <Link href="/" className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-8 bg-[#B91C1C] rounded-lg flex items-center justify-center"><FileText className="w-4 h-4 text-white" /></div>
                    <span className="font-semibold tracking-tight">Resume Studio</span>
                </Link>
                <nav className="space-y-1 text-sm">
                    <p className="px-3 py-2 rounded-xl bg-zinc-900 text-white font-medium flex items-center gap-2"><LayoutGrid className="w-4 h-4" /> Resume</p>
                    <Link href="/cover-letter" className="px-3 py-2 rounded-xl text-zinc-400 hover:bg-zinc-900 hover:text-white flex items-center gap-2"><Mail className="w-4 h-4" /> Cover Letter <span className="ml-auto text-[10px] border border-zinc-800 rounded-full px-1.5">soon</span></Link>
                    <Link href="/job-tracker" className="px-3 py-2 rounded-xl text-zinc-400 hover:bg-zinc-900 hover:text-white flex items-center gap-2"><Briefcase className="w-4 h-4" /> Job Tracker <span className="ml-auto text-[10px] border border-zinc-800 rounded-full px-1.5">soon</span></Link>
                </nav>
                <div className="mt-auto text-[12px] text-zinc-500">Local-first · auto-saved<br />PDF export included</div>
            </aside>

            <div className="flex-1 min-w-0">
                <header className="sticky top-0 z-10 border-b border-zinc-800/80 bg-[#0a0a0b]/85 backdrop-blur-xl">
                    <div className="px-5 sm:px-8 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Link href="/" className="md:hidden"><Button variant="ghost" size="sm"><ArrowLeft className="w-4 h-4" /></Button></Link>
                            <div>
                                <h1 className="text-xl font-semibold tracking-tight">My Resumes</h1>
                                <p className="text-[13px] text-zinc-500">First resume free forever · stored in this browser</p>
                            </div>
                        </div>
                        <Button variant="primary" size="sm" onClick={() => setShowCreate(true)}>New resume</Button>
                    </div>
                </header>

                <main className="px-5 sm:px-8 py-6">
                    {resumes.length === 0 ? (
                        <div className="text-center py-20 minimal-panel">
                            <FileText className="w-8 h-8 mx-auto mb-3 text-zinc-600" />
                            <p className="font-medium">No resumes yet</p>
                            <p className="text-sm text-zinc-500 mb-4">Create your first to get started</p>
                            <Button variant="primary" onClick={() => setShowCreate(true)}>Create resume</Button>
                        </div>
                    ) : (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            <button onClick={() => setShowCreate(true)} className="aspect-[8.5/11] rounded-2xl border border-dashed border-zinc-700 hover:border-[#B91C1C]/60 hover:bg-zinc-900/40 transition-all flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-white group">
                                <span className="text-sm font-medium">New resume</span>
                            </button>
                            {resumes.map((r, i) => {
                                const t = getTemplate(r.templateId);
                                return (
                                    <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.3) }} className="group rounded-2xl overflow-hidden border border-zinc-800 bg-[#111113] hover:border-zinc-600 transition-all hover:-translate-y-0.5">
                                        <Link href={`/editor?id=${r.id}`} onClick={() => setCurrentResume(r.id)} className="block aspect-[8.5/11] relative p-4" style={{ background: `linear-gradient(165deg, ${t.accent}26, transparent 60%), #141416` }}>
                                            <div className="w-full h-full bg-white rounded-lg p-3 overflow-hidden">
                                                <div className="text-[11px] font-bold text-black truncate">{r.personalInfo.fullName || r.name}</div>
                                                <div className="text-[9px] text-zinc-500 truncate mb-2">{r.personalInfo.professionalTitle || t.name}</div>
                                                <div className="h-1 rounded-full w-2/3 mb-1.5" style={{ background: t.accent }} />
                                                {[100, 90, 80, 95].map((w, k) => <div key={k} className="h-1 bg-zinc-200 rounded mb-1" style={{ width: `${w}%` }} />)}
                                            </div>
                                            <span className="absolute top-3 right-3 text-[10px] px-2 py-0.5 rounded-full bg-black/70 text-white border border-white/10">A4</span>
                                        </Link>
                                        <div className="p-3 border-t border-zinc-800 flex items-center gap-2">
                                            <div className="min-w-0 flex-1">
                                                <p className="text-[13px] font-medium truncate">{r.name}</p>
                                                <p className="text-[11px] text-zinc-500">edited {format(new Date(r.updatedAt), "MMM d")} · {t.name}</p>
                                            </div>
                                            <button onClick={() => duplicateResume(r.id)} title="Duplicate" className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400"><Copy className="w-4 h-4" /></button>
                                            <button onClick={() => setDelId(r.id)} title="Delete" className="p-2 rounded-lg hover:bg-red-500/10 text-zinc-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </main>
            </div>

            <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="New resume" size="sm">
                <div className="space-y-4">
                    <Input label="Resume name" placeholder="e.g. Product Designer" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && doCreate()} autoFocus />
                    <div className="flex justify-end gap-2"><Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button><Button variant="primary" onClick={doCreate} disabled={!name.trim()}>Create</Button></div>
                </div>
            </Modal>
            <Modal isOpen={delId !== null} onClose={() => setDelId(null)} title="Delete resume?" size="sm">
                <p className="text-sm text-zinc-400 mb-4">This cannot be undone.</p>
                <div className="flex justify-end gap-2"><Button variant="ghost" onClick={() => setDelId(null)}>Cancel</Button><Button variant="danger" onClick={() => { if (delId) deleteResume(delId); setDelId(null); }}>Delete</Button></div>
            </Modal>
        </div>
    );
}
