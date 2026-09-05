"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Briefcase, GraduationCap, Code, Award, FolderGit2, Languages,
  FileText, Download, ArrowLeft, Check, GripVertical,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { useResumeStore } from "@/store/resumeStore";
import TemplateSelector from "@/components/templates/TemplateSelector";
import ScaledResume from "@/components/templates/ScaledResume";
import ResumeImporter from "@/components/import/ResumeImporter";
import { DEFAULT_THEME, ThemeSettings } from "@/types/theme";
import type { Resume } from "@/types/resume";
import { getTemplate } from "@/components/templates/registry";

type Section = "personalInfo" | "summary" | "experience" | "education" | "skills" | "certifications" | "projects" | "languages";
type TopTab = "content" | "customize" | "overview";

const sections: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: "personalInfo", label: "Personal", icon: <User className="w-4 h-4" /> },
  { id: "summary", label: "Summary", icon: <FileText className="w-4 h-4" /> },
  { id: "experience", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
  { id: "education", label: "Education", icon: <GraduationCap className="w-4 h-4" /> },
  { id: "skills", label: "Skills", icon: <Code className="w-4 h-4" /> },
  { id: "projects", label: "Projects", icon: <FolderGit2 className="w-4 h-4" /> },
  { id: "certifications", label: "Certs", icon: <Award className="w-4 h-4" /> },
  { id: "languages", label: "Languages", icon: <Languages className="w-4 h-4" /> },
];

const ACCENTS = ["#1f2937", "#0f172a", "#1d4ed8", "#2563eb", "#0e7490", "#0d9488", "#16a34a", "#4d7c0f", "#b45309", "#ea580c", "#dc2626", "#881337", "#7c3aed", "#8b6f47", "#57534e", "#B91C1C"];

function FitPreview({ resume }: { resume: Resume }) {
  return <ScaledResume resume={resume} />;
}

export default function EditorLayout({ children }: { children: Record<Section, React.ReactNode> }) {
  const [tab, setTab] = useState<TopTab>("content");
  const [activeSection, setActiveSection] = useState<Section>("personalInfo");
  const [showTemplates, setShowTemplates] = useState(false);
  const [showImporter, setShowImporter] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadingWord, setDownloadingWord] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [customNav, setCustomNav] = useState("Document");

  const current = useResumeStore((s) => s.resumes.find((r) => r.id === s.currentResumeId));
  const updateTheme = useResumeStore((s) => s.updateTheme);
  const reorderSections = useResumeStore((s) => s.reorderSections);
  const updatePersonalInfo = useResumeStore((s) => s.updatePersonalInfo);

  const theme: ThemeSettings = { ...DEFAULT_THEME, ...(current?.theme ?? {}) };

  // Word export is generated client-side from the same resume data
  // (grouped companies, true bullets). docx is dynamically imported so the
  // editor bundle stays lean until first use.
  const handleDownloadWord = async () => {
    if (!current || downloadingWord) return;
    setDownloadingWord(true);
    setShowExportMenu(false);
    try {
      const { downloadResumeDocx } = await import("@/utils/exportDocx");
      await downloadResumeDocx(current);
    } catch (e) {
      console.error(e);
      alert("Word export failed. Please try again.");
    } finally {
      setDownloadingWord(false);
    }
  };

  // Print-based export: the /print page renders the SAME ResumePreview component
  // in an isolated document with @page A4 CSS, waits for fonts + images, then
  // this parent frame triggers the browser print-to-PDF. Vector output, so the
  // PDF matches the preview instead of being a re-rasterized approximation.
  const handleDownload = async () => {
    if (!current) return;
    setDownloading(true);
    try {
      const url = `/print?id=${current.id}&autoprint=1`;
      const frame = document.createElement("iframe");
      frame.style.position = "fixed";
      frame.style.right = "0";
      frame.style.bottom = "0";
      frame.style.width = "0";
      frame.style.height = "0";
      frame.style.border = "0";
      frame.style.visibility = "hidden";
      frame.src = url;
      document.body.appendChild(frame);

      await new Promise<void>((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          window.removeEventListener("message", onMessage);
          resolve();
        };
        const onMessage = (e: MessageEvent) => {
          if (e.data === "resume-print-ready") {
            try {
              frame.contentWindow?.print();
            } catch { /* popup/print blocked: user can print from the tab */ }
            setTimeout(() => {
              frame.remove();
              finish();
            }, 500);
          }
        };
        window.addEventListener("message", onMessage);
        // Fallback: print anyway if the ready signal never arrives.
        setTimeout(() => {
          try {
            frame.contentWindow?.print();
          } catch { /* ignore */ }
          setTimeout(() => {
            frame.remove();
            finish();
          }, 500);
        }, 6000);
      });
    } catch (e) {
      console.error(e);
      alert("PDF export failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const handlePhoto = (f: File | undefined) => {
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => updatePersonalInfo({ photo: rd.result as string } as any);
    rd.readAsDataURL(f);
  };

  const Slider = ({ label, value, min, max, step, unit, onChange }: any) => (
    <div className="mb-4">
      <div className="flex justify-between text-[13px] mb-1.5"><span className="text-zinc-400">{label}</span><span className="text-zinc-200 font-medium">{value}{unit}</span></div>
      <div className="flex items-center gap-2">
        <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} className="flex-1 accent-[#B91C1C] h-1" />
      </div>
    </div>
  );

  const Seg = ({ options, value, onPick }: { options: { v: string; label: string }[]; value: string; onPick: (v: any) => void }) => (
    <div className="flex gap-1.5 flex-wrap">
      {options.map((o) => (
        <button key={o.v} onClick={() => onPick(o.v)} className={`text-[12px] px-3 py-1.5 rounded-full border transition-all ${value === o.v ? "bg-white text-black border-white font-semibold" : "border-zinc-800 text-zinc-400 hover:border-zinc-600"}`}>{o.label}</button>
      ))}
    </div>
  );

  const CheckRow = ({ label, checked, onToggle }: any) => (
    <button onClick={() => onToggle(!checked)} className="flex items-center gap-2.5 text-[13px] text-zinc-300 hover:text-white py-1">
      <span className={`w-4.5 h-4.5 w-[18px] h-[18px] rounded-md border flex items-center justify-center ${checked ? "bg-[#B91C1C] border-[#B91C1C] text-white" : "border-zinc-700"}`}>{checked ? <Check className="w-3 h-3" /> : null}</span>
      {label}
    </button>
  );

  const customizeBody = () => {
    switch (customNav) {
      case "Document":
        return <div>
          <label className="label">Language</label>
          <select value={theme.language} onChange={(e) => updateTheme({ language: e.target.value })} className="input mb-4">
            {["English (UK)", "English (US)", "German", "French", "Spanish", "Hindi"].map((l) => <option key={l} className="bg-zinc-900">{l}</option>)}
          </select>
          <label className="label">Date format</label>
          <select value={theme.dateFormat} onChange={(e) => updateTheme({ dateFormat: e.target.value })} className="input mb-4">
            {["MMM yyyy", "MM/yyyy", "dd/MM/yyyy", "yyyy-MM"].map((f) => <option key={f} className="bg-zinc-900">{f}</option>)}
          </select>
          <label className="label">Page format</label>
          <Seg options={[{ v: "A4", label: "A4" }, { v: "Letter", label: "Letter" }]} value={theme.pageFormat} onPick={(v) => updateTheme({ pageFormat: v })} />
        </div>;
      case "Layout":
        return <div className="space-y-4">
          <div><p className="label">Columns</p><Seg options={[{ v: "one", label: "One" }, { v: "two", label: "Two" }, { v: "mix", label: "Mix" }]} value={theme.columns} onPick={(v) => updateTheme({ columns: v })} /></div>
          <div><p className="label">Header position</p><Seg options={[{ v: "top", label: "Top" }, { v: "left", label: "Left" }, { v: "right", label: "Right" }]} value={theme.headerPosition} onPick={(v) => updateTheme({ headerPosition: v })} /></div>
          <Slider label="Sidebar width" value={theme.columnWidthLeft} min={28} max={45} step={1} unit="%" onChange={(v: number) => updateTheme({ columnWidthLeft: v })} />
          <div>
            <p className="label">Section order (click ▲▼)</p>
            <div className="space-y-1.5">
              {theme.sectionOrder.map((s, i) => (
                <div key={s} className="flex items-center gap-2 bg-zinc-900/60 border border-zinc-800 rounded-xl px-3 py-2 text-[13px]">
                  <GripVertical className="w-3.5 h-3.5 text-zinc-600" /><span className="flex-1 capitalize">{s}</span>
                  <button disabled={i === 0} onClick={() => { const o = [...theme.sectionOrder]; [o[i - 1], o[i]] = [o[i], o[i - 1]]; reorderSections(o); }} className="text-zinc-500 hover:text-white disabled:opacity-30">▲</button>
                  <button disabled={i === theme.sectionOrder.length - 1} onClick={() => { const o = [...theme.sectionOrder]; [o[i + 1], o[i]] = [o[i], o[i + 1]]; reorderSections(o); }} className="text-zinc-500 hover:text-white disabled:opacity-30">▼</button>
                </div>
              ))}
            </div>
          </div>
        </div>;
      case "Font Size":
        return <div>
          <Slider label="Base" value={theme.baseFontSize} min={8} max={12} step={0.5} unit="pt" onChange={(v: number) => updateTheme({ baseFontSize: v })} />
          <Slider label="Full name +" value={theme.nameFontSizeDelta} min={6} max={20} step={0.5} unit="pt" onChange={(v: number) => updateTheme({ nameFontSizeDelta: v })} />
          <Slider label="Job title +" value={theme.titleFontSizeDelta} min={0} max={6} step={0.5} unit="pt" onChange={(v: number) => updateTheme({ titleFontSizeDelta: v })} />
          <Slider label="Headings +" value={theme.headingFontSizeDelta} min={0} max={4} step={0.5} unit="pt" onChange={(v: number) => updateTheme({ headingFontSizeDelta: v })} />
          <Slider label="Entry title +" value={theme.entryTitleDelta} min={0} max={2} step={0.25} unit="pt" onChange={(v: number) => updateTheme({ entryTitleDelta: v })} />
        </div>;
      case "Spacing":
        return <div>
          <Slider label="Line height" value={theme.lineHeight} min={1} max={1.8} step={0.05} unit="" onChange={(v: number) => updateTheme({ lineHeight: v })} />
          <Slider label="Element gap" value={theme.elementGap} min={4} max={24} step={1} unit="px" onChange={(v: number) => updateTheme({ elementGap: v })} />
          <Slider label="Side margins" value={theme.marginX} min={8} max={22} step={1} unit="mm" onChange={(v: number) => updateTheme({ marginX: v })} />
          <Slider label="Top/bottom" value={theme.marginY} min={8} max={22} step={1} unit="mm" onChange={(v: number) => updateTheme({ marginY: v })} />
        </div>;
      case "Entries":
        return <div className="space-y-4">
          <div><p className="label">Structure</p><Seg options={[{ v: "full", label: "Full width" }, { v: "columns", label: "Columns" }]} value={theme.entryStructure} onPick={(v) => updateTheme({ entryStructure: v })} /></div>
          <div><p className="label">Date position</p><Seg options={[{ v: "right", label: "Right" }, { v: "left", label: "Left" }, { v: "split", label: "Split" }]} value={theme.datePosition} onPick={(v) => updateTheme({ datePosition: v })} /></div>
          <div><p className="label">Subtitle</p><Seg options={[{ v: "below", label: "Below title" }, { v: "same", label: "Same line" }]} value={theme.subtitleBelow ? "below" : "same"} onPick={(v) => updateTheme({ subtitleBelow: v === "below" })} /></div>
        </div>;
      case "Headings":
        return <div className="space-y-4">
          <p className="label">Style</p>
          <div className="grid grid-cols-2 gap-1.5">
            {(["rule", "block", "minimal", "pill", "underline", "boxed", "accent-bar", "ghost"] as const).map((s) => (
              <button key={s} onClick={() => updateTheme({ headingStyle: s })} className={`text-[12px] px-3 py-2 rounded-xl border capitalize ${theme.headingStyle === s ? "bg-white text-black border-white font-semibold" : "border-zinc-800 text-zinc-400 hover:border-zinc-600"}`}>{s}</button>
            ))}
          </div>
          <div><p className="label">Capitalization</p><Seg options={[{ v: "uppercase", label: "Uppercase" }, { v: "capitalize", label: "Capitalize" }, { v: "none", label: "As-is" }]} value={theme.capitalization} onPick={(v) => updateTheme({ capitalization: v })} /></div>
          <CheckRow label="Show icons" checked={theme.showIcons} onToggle={(v: boolean) => updateTheme({ showIcons: v })} />
        </div>;
      case "Font":
        return <div>
          <label className="label">Body font</label>
          <select value={theme.bodyFont} onChange={(e) => updateTheme({ bodyFont: e.target.value })} className="input mb-4">
            {["Inter, system-ui, sans-serif", "Georgia, serif", "Helvetica, Arial, sans-serif", "Menlo, monospace", "Times New Roman, serif"].map((f) => <option key={f} className="bg-zinc-900">{f.split(",")[0]}</option>)}
          </select>
          <label className="label">Name font</label>
          <select value={theme.nameFont} onChange={(e) => updateTheme({ nameFont: e.target.value })} className="input">
            {["Inter, system-ui, sans-serif", "Georgia, serif", "Helvetica, Arial, sans-serif", "Times New Roman, serif"].map((f) => <option key={f} className="bg-zinc-900">{f.split(",")[0]}</option>)}
          </select>
        </div>;
      case "Colors":
        return <div className="space-y-4">
          <div><p className="label">Background</p><Seg options={[{ v: "none", label: "None" }, { v: "header", label: "Top bar" }, { v: "full", label: "Sidebar" }]} value={theme.backgroundMode} onPick={(v) => updateTheme({ backgroundMode: v })} /></div>
          <p className="label">Accent</p>
          <div className="flex flex-wrap gap-2">
            {ACCENTS.map((c) => (
              <button key={c} onClick={() => updateTheme({ accentColor: c })} className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${theme.accentColor === c ? "border-white" : "border-transparent"}`} style={{ background: c }} />
            ))}
            <input type="color" value={theme.accentColor} onChange={(e) => updateTheme({ accentColor: e.target.value })} className="w-7 h-7 rounded-full bg-transparent cursor-pointer" />
          </div>
          <div className="grid grid-cols-1 gap-0.5 pt-1">
            {(Object.keys(theme.applyAccentTo) as (keyof ThemeSettings["applyAccentTo"])[]).map((k) => (
              <CheckRow key={k} label={`Accent → ${k}`} checked={theme.applyAccentTo[k]} onToggle={(v: boolean) => updateTheme({ applyAccentTo: { ...theme.applyAccentTo, [k]: v } })} />
            ))}
          </div>
        </div>;
      case "Header":
        return <div className="space-y-4">
          <div><p className="label">Alignment</p><Seg options={[{ v: "left", label: "Left" }, { v: "center", label: "Center" }]} value={theme.headerAlign} onPick={(v) => updateTheme({ headerAlign: v })} /></div>
          <div><p className="label">Details style</p><Seg options={[{ v: "icon", label: "Icon" }, { v: "bullet", label: "Bullet" }, { v: "bar", label: "Bar" }, { v: "plain", label: "Plain" }]} value={theme.detailsStyle} onPick={(v) => updateTheme({ detailsStyle: v })} /></div>
        </div>;
      case "Photo":
        return <div>
          <p className="text-sm text-zinc-500 mb-3">Photo appears in header/sidebar. Square images work best.</p>
          <label className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-full border border-zinc-700 hover:border-zinc-500 cursor-pointer w-fit">
            Upload photo
            <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhoto(e.target.files?.[0])} />
          </label>
          {(current?.personalInfo as any)?.photo ? <button onClick={() => updatePersonalInfo({ photo: "" } as any)} className="ml-2 text-[13px] text-red-400 hover:text-red-300">Remove</button> : null}
        </div>;
      case "Links":
        return <div className="space-y-1">
          <CheckRow label="Underline links" checked={theme.underlineLinks} onToggle={(v: boolean) => updateTheme({ underlineLinks: v })} />
          <CheckRow label="Blue links" checked={theme.blueLinks} onToggle={(v: boolean) => updateTheme({ blueLinks: v })} />
          <CheckRow label="Link icons" checked={theme.showLinkIcons} onToggle={(v: boolean) => updateTheme({ showLinkIcons: v })} />
        </div>;
      case "Footer":
        return <div className="space-y-1">
          <CheckRow label="Page numbers" checked={theme.showPageNumbers} onToggle={(v: boolean) => updateTheme({ showPageNumbers: v })} />
          <CheckRow label="Email in footer" checked={theme.showFooterEmail} onToggle={(v: boolean) => updateTheme({ showFooterEmail: v })} />
          <CheckRow label="Name in footer" checked={theme.showFooterName} onToggle={(v: boolean) => updateTheme({ showFooterName: v })} />
        </div>;
      default:
        return <p className="text-sm text-zinc-500">Pick a category on the left.</p>;
    }
  };

  const customNavs = ["Document", "Layout", "Font Size", "Spacing", "Entries", "Headings", "Font", "Colors", "Header", "Photo", "Links", "Footer"];

  return (
    <div className="min-h-screen lg:h-screen bg-[#0a0a0b] text-zinc-100 flex flex-col lg:overflow-hidden">
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0a0a0b]/85 backdrop-blur-xl">
        <div className="px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link href="/resumes"><Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>Resumes</Button></Link>
            <div className="hidden sm:flex bg-zinc-900/80 border border-zinc-800 rounded-full p-1 gap-1">
              {(["content", "customize", "overview"] as TopTab[]).map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`text-[13px] px-4 py-1.5 rounded-full capitalize transition-all ${tab === t ? "bg-white text-black font-semibold" : "text-zinc-400 hover:text-white"}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden md:inline text-[12px] text-zinc-500 max-w-[180px] truncate">{current?.name} · {getTemplate(current?.templateId ?? "").name}</span>
            <Button variant="ghost" size="sm" onClick={() => setShowImporter(true)}>Import</Button>
            <div className="relative">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setShowExportMenu((v) => !v)}
                isLoading={downloading || downloadingWord}
                leftIcon={!downloading && !downloadingWord ? <Download className="w-4 h-4" /> : undefined}
              >
                {downloading ? "Exporting…" : downloadingWord ? "Building…" : "Download"}
              </Button>
              {showExportMenu && (
                <>
                  <button aria-label="Close export menu" className="fixed inset-0 z-40 cursor-default" onClick={() => setShowExportMenu(false)} />
                  <div className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-zinc-800 bg-[#141416] shadow-2xl">
                    <button onClick={() => { setShowExportMenu(false); handleDownload(); }} className="block w-full px-4 py-2.5 text-left text-[13px] text-zinc-200 hover:bg-zinc-800">
                      PDF document
                    </button>
                    <button onClick={handleDownloadWord} className="block w-full px-4 py-2.5 text-left text-[13px] text-zinc-200 hover:bg-zinc-800 border-t border-zinc-800/60">
                      Word (.docx)
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="sm:hidden px-4 pb-2 flex bg-transparent gap-1">
          {(["content", "customize", "overview"] as TopTab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`flex-1 text-[13px] py-1.5 rounded-full capitalize ${tab === t ? "bg-white text-black font-semibold" : "text-zinc-400"}`}>{t}</button>
          ))}
        </div>
      </header>

      <div className="flex-1 flex min-h-0 lg:overflow-hidden">
        {tab === "content" && (
          <>
            <aside className="w-52 shrink-0 border-r border-zinc-800/60 p-3 hidden sm:block overflow-y-auto">
              <div className="space-y-1">
                {sections.map((s) => (
                  <button key={s.id} onClick={() => setActiveSection(s.id)} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-all ${activeSection === s.id ? "bg-white text-black font-semibold" : "text-zinc-400 hover:bg-zinc-900 hover:text-white"}`}>
                    {s.icon}{s.label}
                  </button>
                ))}
              </div>
              <button onClick={() => setShowTemplates(true)} className="mt-3 w-full px-3 py-2 rounded-xl text-[13px] border border-dashed border-zinc-700 text-zinc-400 hover:border-[#B91C1C]/60 hover:text-white">Browse templates</button>
            </aside>
            <main className="flex-1 min-w-0 overflow-y-auto">
              <div className="max-w-2xl mx-auto p-4 sm:p-6">
                <div className="sm:hidden flex gap-1.5 overflow-x-auto pb-3 scrollbar-hide">
                  {sections.map((s) => <button key={s.id} onClick={() => setActiveSection(s.id)} className={`whitespace-nowrap text-[12px] px-3 py-1.5 rounded-full border ${activeSection === s.id ? "bg-white text-black border-white font-semibold" : "border-zinc-800 text-zinc-400"}`}>{s.label}</button>)}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={activeSection} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} className="minimal-panel p-5 sm:p-6 [&_h2]:!text-white [&_p]:!text-zinc-500 [&_label]:!text-zinc-400 [&_input]:!bg-zinc-900 [&_textarea]:!bg-zinc-900 [&_select]:!bg-zinc-900">
                    {children[activeSection]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </main>
          </>
        )}

        {tab === "customize" && (
          <>
            <aside className="w-44 shrink-0 border-r border-zinc-800/60 p-3 hidden sm:block overflow-y-auto">
              {customNavs.map((n) => (
                <button key={n} onClick={() => setCustomNav(n)} className={`w-full text-left px-3 py-2 rounded-xl text-[13px] transition-colors ${customNav === n ? "bg-white text-black font-semibold" : "text-zinc-500 hover:text-white hover:bg-zinc-900"}`}>{n}</button>
              ))}
            </aside>
            <main className="flex-1 min-w-0 overflow-y-auto">
              <div className="max-w-xl mx-auto p-4 sm:p-6">
                <div className="sm:hidden flex gap-1.5 overflow-x-auto pb-3 scrollbar-hide">
                  {customNavs.map((n) => <button key={n} onClick={() => setCustomNav(n)} className={`whitespace-nowrap text-[12px] px-3 py-1.5 rounded-full border ${customNav === n ? "bg-white text-black border-white font-semibold" : "border-zinc-800 text-zinc-400"}`}>{n}</button>)}
                </div>
                <motion.div key={customNav} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="minimal-panel p-5">
                  <h3 className="font-semibold tracking-tight mb-4">{customNav}</h3>
                  {customizeBody()}
                </motion.div>
              </div>
            </main>
          </>
        )}

        {tab === "overview" && (
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-2xl mx-auto p-6">
              <div className="minimal-panel p-6">
                <h3 className="font-semibold text-lg tracking-tight mb-1">{current?.name}</h3>
                <p className="text-sm text-zinc-500 mb-4">Template: {getTemplate(current?.templateId ?? "").name} · Updated {current?.updatedAt ? new Date(current.updatedAt).toLocaleDateString() : ""}</p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[["Sections", Object.values(children).length], ["Template", getTemplate(current?.templateId ?? "").group], ["Format", theme.pageFormat]].map(([k, v]: any) => (
                    <div key={k} className="rounded-xl border border-zinc-800 p-3"><p className="text-[11px] text-zinc-500 uppercase tracking-wider">{k}</p><p className="font-semibold text-sm mt-0.5">{v}</p></div>
                  ))}
                </div>
                <div className="flex gap-2 mt-5">
                  <Button variant="primary" size="sm" onClick={() => setTab("content")}>Add content</Button>
                  <Button variant="outline" size="sm" onClick={() => setTab("customize")}>Customize</Button>
                </div>
              </div>
            </div>
          </main>
        )}

        <aside className="w-[340px] xl:w-[400px] shrink-0 border-l border-zinc-800/60 bg-[#0e0e10] p-4 overflow-hidden hidden lg:block">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-medium text-zinc-300">Live preview</p>
            <button onClick={() => setShowTemplates(true)} className="text-[12px] text-zinc-500 hover:text-white border border-zinc-800 rounded-full px-2.5 py-1">{getTemplate(current?.templateId ?? "").name} · change</button>
          </div>
          {current && <FitPreview resume={current} />}
          <p className="text-[11px] text-zinc-600 mt-2">Preview is scaled. Download exports true A4 at 2x.</p>
        </aside>
      </div>

      {/* Mobile preview: stacked below editor so edits are always visible */}
      {current && (
        <div className="lg:hidden border-t border-zinc-800/60 bg-[#0e0e10] p-4">
          <p className="text-[13px] font-medium text-zinc-300 mb-3">Live preview · {getTemplate(current.templateId).name}</p>
          <FitPreview resume={current} />
        </div>
      )}

            <TemplateSelector isOpen={showTemplates} onClose={() => setShowTemplates(false)} />
            <ResumeImporter isOpen={showImporter} onClose={() => setShowImporter(false)} onImportComplete={() => setShowImporter(false)} />
    </div>
  );
}
