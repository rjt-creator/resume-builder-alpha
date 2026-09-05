"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
  Zap,
  ShieldCheck,
  FileText,
  Layers,
  Star,
  Users,
  Award,
  ChevronRight,
} from "lucide-react";
import ScaledResume from "@/components/templates/ScaledResume";
import { shortFixture } from "@/utils/printFixtures";
import type { Resume } from "@/types/resume";

// Internet images — Unsplash (no API key needed, hotlinkable)
const IMAGES = {
  heroMain: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&auto=format&fit=crop&q=80",
  heroResume: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80",
  workspace: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&auto=format&fit=crop&q=80",
  collab: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80",
  analytics: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80",
  laptop: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&auto=format&fit=crop&q=80",
  documents: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&auto=format&fit=crop&q=80",
  office: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&auto=format&fit=crop&q=80",
  avatar1: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
  avatar2: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
  avatar3: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
  personWork: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&auto=format&fit=crop&q=80",
};

const TEMPLATE_SHOWCASE: Array<{ id: string; label: string }> = [
  { id: "classic-clear", label: "Classic Clear" },
  { id: "atlantic-blue", label: "Atlantic Blue" },
  { id: "true-blue", label: "True Blue" },
  { id: "hunter-green", label: "Hunter Green" },
];

export default function HomePage() {
  const previews: Resume[] = TEMPLATE_SHOWCASE.map((t) => shortFixture(t.id));

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white selection:bg-[#B91C1C]/40">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#0a0a0b]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-[#B91C1C] flex items-center justify-center group-hover:bg-[#DC2626] transition-colors">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold tracking-tight text-[15px]">Resume Studio</span>
            <span className="hidden sm:inline-flex ml-1 px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-400">
              STUDIO
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm">
            <a href="#templates" className="text-zinc-400 hover:text-white transition-colors">
              Templates
            </a>
            <a href="#features" className="text-zinc-400 hover:text-white transition-colors">
              Features
            </a>
            <a href="#process" className="text-zinc-400 hover:text-white transition-colors">
              How it works
            </a>
            <Link href="/resumes" className="text-zinc-400 hover:text-white transition-colors">
              My Resumes
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/resumes"
              className="hidden sm:inline-flex text-sm text-zinc-300 hover:text-white px-3 py-2 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/editor"
              className="inline-flex items-center gap-1.5 bg-white text-black px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-zinc-100 transition-colors"
            >
              Create resume <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* subtle grid + glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px]" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[520px] bg-[#B91C1C]/25 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute top-24 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
        </div>

        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-10">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-8 items-center">
            {/* Left copy */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-zinc-300">Used by 50,000+ professionals worldwide</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-zinc-500">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> 4.9/5
                </span>
              </div>

              <h1 className="mt-6 font-bold tracking-tighter leading-[0.9] text-[42px] sm:text-[54px] lg:text-[64px]">
                Your resume,
                <br />
                <span className="text-zinc-500">hired.</span>{" "}
                <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                  Faster.
                </span>
              </h1>

              <p className="mt-5 text-zinc-400 text-[16px] sm:text-[17px] leading-relaxed max-w-[560px]">
                Stop wrestling with Word. Build an ATS-ready resume in minutes with 30+ designer templates,
                pixel-perfect PDF & Word export, and zero formatting headaches.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/editor"
                  className="inline-flex items-center justify-center gap-2 bg-[#B91C1C] hover:bg-[#DC2626] text-white px-7 py-3.5 rounded-full font-semibold text-[15px] shadow-[0_0_32px_rgba(185,28,28,0.35)] hover:shadow-[0_0_40px_rgba(185,28,28,0.45)] transition-all"
                >
                  Build my resume free <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#templates"
                  className="inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-7 py-3.5 rounded-full font-medium text-[15px] transition-colors"
                >
                  <Layers className="w-4 h-4" /> View templates
                </a>
              </div>

              <div className="mt-6 flex items-center gap-5 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-500" /> No credit card
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-500" /> Free forever
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-500" /> ATS ready
                </span>
              </div>

              {/* mini social proof avatars + trust */}
              <div className="mt-8 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[IMAGES.avatar1, IMAGES.avatar2, IMAGES.avatar3].map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt="User avatar"
                      className="w-8 h-8 rounded-full object-cover border-2 border-[#0a0a0b]"
                      loading="lazy"
                    />
                  ))}
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-[#0a0a0b] flex items-center justify-center text-[11px] font-semibold text-zinc-300">
                    +2k
                  </div>
                </div>
                <p className="text-sm text-zinc-400">
                  <span className="text-white font-medium">2,400+</span> resumes created this week
                </p>
              </div>
            </motion.div>

            {/* Right visual — image composition + floaters */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="relative rounded-[28px] overflow-hidden bg-zinc-900 border border-zinc-800 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.7)]">
                <img src={IMAGES.heroMain} alt="Team collaborating in modern office" className="w-full h-[420px] sm:h-[480px] lg:h-[520px] object-cover" loading="eager" />
                {/* overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* floater: resume preview card */}
                <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-auto sm:w-[300px] bg-white rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.35)] overflow-hidden hidden sm:block">
                  <div className="px-4 py-3 border-b border-zinc-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-900 tracking-wide">RESUME PREVIEW</span>
                    <span className="text-[11px] px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium">ATS 98%</span>
                  </div>
                  <img src={IMAGES.heroResume} alt="Resume template preview" className="w-full h-[170px] object-cover object-top" loading="lazy" />
                  <div className="px-4 py-3 bg-zinc-50 flex items-center justify-between">
                    <span className="text-xs text-zinc-600">Exporting as PDF…</span>
                    <span className="w-7 h-7 rounded-full bg-zinc-900 text-white grid place-items-center">
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* top badge */}
                <div className="absolute top-4 left-4 sm:left-5 bg-white/90 backdrop-blur-xl rounded-full px-3 py-1.5 flex items-center gap-2 shadow-lg">
                  <span className="w-7 h-7 rounded-full bg-[#B91C1C] grid place-items-center">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  </span>
                  <span className="text-xs font-semibold text-zinc-900 pr-1">AI-assisted writing</span>
                </div>

                {/* right stat */}
                <div className="absolute top-4 right-4 bg-zinc-900/85 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 hidden sm:block">
                  <p className="text-[11px] tracking-wide text-zinc-400">INTERVIEWS</p>
                  <p className="text-xl font-bold text-white leading-none mt-1">+127%</p>
                  <p className="text-[11px] text-emerald-400 mt-1">vs Word templates</p>
                </div>
              </div>

              {/* floating hire badge */}
              <div className="absolute -bottom-6 -right-2 sm:right-4 bg-[#B91C1C] text-white rounded-2xl px-5 py-4 shadow-[0_12px_32px_rgba(185,28,28,0.45)] rotate-[1.2deg] hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 grid place-items-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs opacity-80">Success rate</p>
                  <p className="font-bold leading-none">Hired in 14 days avg.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Trusted by */}
          <div className="mt-10 sm:mt-14 border-y border-zinc-800/80 py-6 flex flex-wrap items-center gap-4 sm:gap-8 text-xs tracking-widest text-zinc-500">
            <span className="font-medium">TRUSTED BY PROFESSIONALS FROM</span>
            <span className="flex items-center gap-6 font-semibold text-zinc-300">
              <span>Google</span>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span>Amazon</span>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span>Microsoft</span>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span>Deloitte</span>
              <span className="w-1 h-1 rounded-full bg-zinc-700 hidden sm:inline-block" />
              <span className="hidden sm:inline">Goldman Sachs</span>
            </span>
            <span className="ml-auto hidden lg:inline-flex items-center gap-2 text-zinc-400 normal-case tracking-normal">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Privacy first — your data never leaves your device
            </span>
          </div>
        </div>
      </section>

      {/* FEATURES BENTO */}
      <section id="features" className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#B91C1C] font-semibold">WHY RESUME STUDIO</p>
            <h2 className="mt-2 text-[28px] sm:text-[34px] font-bold tracking-tight leading-none">Everything to get hired.</h2>
            <p className="mt-3 text-zinc-400 max-w-[560px]">Designer templates, deep customization, and export that never breaks — all in one calm, fast workspace.</p>
          </div>
          <Link href="/editor" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-white hover:text-zinc-300">
            Start building <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-8 grid lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Large card */}
          <div className="lg:col-span-7 rounded-[24px] overflow-hidden bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row">
            <div className="p-6 sm:p-7 flex-1">
              <span className="inline-flex w-9 h-9 rounded-xl bg-[#B91C1C] text-white place-items-center grid">
                <Layers className="w-4 h-4" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">30+ recruiter-tested templates</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Single column, sidebar, top-accent, photo-top and dark — each with its own layout, heading style, and column logic. Switch in one click.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 mt-0.5" /> A4 & Letter, true margins</li>
                <li className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 mt-0.5" /> ATS-safe fonts & structure</li>
              </ul>
            </div>
            <div className="sm:w-[42%] bg-zinc-950 p-4 flex items-center">
              <img src={IMAGES.documents} alt="Documents and templates" className="w-full h-[200px] sm:h-[220px] object-cover rounded-2xl" loading="lazy" />
            </div>
          </div>

          {/* Stacked two */}
          <div className="lg:col-span-5 grid gap-4 sm:gap-5">
            <div className="rounded-[24px] bg-zinc-900 border border-zinc-800 p-6 flex gap-4">
              <img src={IMAGES.analytics} alt="ATS analytics dashboard" className="w-[120px] h-[120px] rounded-2xl object-cover hidden sm:block" loading="lazy" />
              <div>
                <span className="inline-flex w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 place-items-center grid">
                  <Zap className="w-4 h-4" />
                </span>
                <h3 className="mt-2 font-semibold">Instant PDF & Word</h3>
                <p className="mt-1 text-sm text-zinc-400">Pixel-matched export. No cut-offs, no shifting. Grouped companies stay grouped.</p>
              </div>
            </div>
            <div className="rounded-[24px] bg-zinc-900 border border-zinc-800 p-6 flex gap-4">
              <img src={IMAGES.collab} alt="Team collaborating" className="w-[120px] h-[120px] rounded-2xl object-cover hidden sm:block" loading="lazy" />
              <div>
                <span className="inline-flex w-8 h-8 rounded-lg bg-blue-500/15 text-blue-400 place-items-center grid">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <h3 className="mt-2 font-semibold">Private by design</h3>
                <p className="mt-1 text-sm text-zinc-400">Autosaves locally. No account needed to start. Your resume never touches a server.</p>
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div className="lg:col-span-4 rounded-[24px] bg-gradient-to-br from-[#B91C1C] to-[#7f1d1d] p-6 sm:p-7 text-white relative overflow-hidden">
            <img src={IMAGES.office} alt="Modern office" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" loading="lazy" />
            <div className="relative">
              <p className="text-white/80 text-xs tracking-widest font-semibold">CUSTOMIZE</p>
              <h3 className="mt-2 text-xl font-bold leading-tight">Make it yours down to the pixel.</h3>
              <p className="mt-2 text-sm text-white/85">Fonts, colors, spacing, columns, header styles — tune everything live.</p>
              <Link href="/editor" className="mt-5 inline-flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full text-sm font-semibold">
                Open studio <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4 rounded-[24px] bg-zinc-900 border border-zinc-800 p-6">
            <img src={IMAGES.laptop} alt="Laptop workspace" className="w-full h-[140px] object-cover rounded-2xl" loading="lazy" />
            <h3 className="mt-4 font-semibold">AI parse & autofill</h3>
            <p className="mt-1 text-sm text-zinc-400">Drop a PDF, we extract your experience, skills and education in seconds.</p>
          </div>
          <div className="lg:col-span-4 rounded-[24px] bg-zinc-900 border border-zinc-800 p-6 flex flex-col">
            <div className="flex items-center gap-2 text-amber-400">
              <Star className="w-4 h-4 fill-amber-400" />
              <Star className="w-4 h-4 fill-amber-400" />
              <Star className="w-4 h-4 fill-amber-400" />
              <Star className="w-4 h-4 fill-amber-400" />
              <Star className="w-4 h-4 fill-amber-400" />
              <span className="ml-2 text-sm font-semibold text-white">4.9/5</span>
            </div>
            <p className="mt-3 text-sm text-zinc-300 leading-relaxed">“The only builder where the PDF looks exactly like the editor. Got 3 callbacks in a week.”</p>
            <div className="mt-4 flex items-center gap-3">
              <img src={IMAGES.avatar2} alt="Reviewer" className="w-9 h-9 rounded-full object-cover" loading="lazy" />
              <div>
                <p className="text-sm font-medium text-white">Priya S.</p>
                <p className="text-xs text-zinc-500">Product Designer, Bangalore</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEMPLATES SHOWCASE — real live resumes + internet lifestyle image */}
      <section id="templates" className="relative overflow-hidden border-y border-zinc-800 bg-zinc-950">
        <div className="absolute inset-0 pointer-events-none">
          <img src={IMAGES.workspace} alt="" className="absolute right-0 top-0 w-[55%] h-full object-cover opacity-[0.06]" loading="lazy" />
        </div>
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.18em] text-zinc-500 font-semibold">TEMPLATES</p>
              <h2 className="mt-2 text-[26px] sm:text-[32px] font-bold tracking-tight">Pick a starting point. Make it iconic.</h2>
              <p className="mt-2 text-zinc-400 max-w-[640px]">Live previews — these are real resumes from the editor, not mockups.</p>
            </div>
            <Link
              href="/editor"
              className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-zinc-100"
            >
              Explore all templates <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previews.map((resume) => (
              <Link
                key={resume.templateId}
                href="/editor"
                className="group rounded-[20px] bg-zinc-900 border border-zinc-800 overflow-hidden hover:border-zinc-700 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="bg-[#f0f0ee] p-3">
                  <div className="rounded-xl overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.25)] pointer-events-none">
                    <ScaledResume resume={resume} className="[&>div]:!rounded-none [&>div]:!border-0" />
                  </div>
                </div>
                <div className="px-4 py-3.5 flex items-center justify-between">
                  <span className="text-sm font-medium text-white group-hover:text-zinc-100">
                    {TEMPLATE_SHOWCASE.find((t) => t.id === resume.templateId)?.label}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-zinc-800 group-hover:bg-white group-hover:text-black grid place-items-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-zinc-500">All templates are ATS-friendly, print-perfect, and fully customizable.</p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="process" className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.18em] text-[#B91C1C] font-semibold">HOW IT WORKS</p>
          <h2 className="mt-2 text-[28px] sm:text-[34px] font-bold tracking-tight leading-none">From blank page to hired in 3 steps.</h2>
        </div>

        <div className="mt-8 grid lg:grid-cols-3 gap-5">
          {[
            {
              n: "01",
              title: "Choose a template",
              desc: "Start with a recruiter-tested layout. Single, sidebar, or header-accent — all responsive to your content.",
              img: IMAGES.documents,
              alt: "Choosing a resume template",
            },
            {
              n: "02",
              title: "Customize instantly",
              desc: "Edit text, reorder sections, tweak fonts and colors. See every change live — no save, no refresh.",
              img: IMAGES.personWork,
              alt: "Person customizing resume on laptop",
            },
            {
              n: "03",
              title: "Export & apply",
              desc: "Download a pixel-perfect PDF or Word file. Grouped companies, bullets and spacing stay exactly as designed.",
              img: IMAGES.heroResume,
              alt: "Exported resume document",
            },
          ].map((s) => (
            <div key={s.n} className="rounded-[24px] overflow-hidden bg-zinc-900 border border-zinc-800">
              <img src={s.img} alt={s.alt} className="w-full h-[200px] object-cover" loading="lazy" />
              <div className="p-6">
                <span className="text-xs font-bold tracking-widest text-[#B91C1C]">{s.n}</span>
                <h3 className="mt-2 font-semibold text-[17px]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div className="rounded-[28px] bg-zinc-900 border border-zinc-800 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Loved by people who got hired.</h2>
            <span className="inline-flex items-center gap-2 text-sm text-zinc-400">
              <Users className="w-4 h-4" /> 50,000+ resumes created
            </span>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {[
              {
                quote: "Cleanest export I’ve seen. The Word file looked identical to the PDF — recruiter didn’t even ask for a reformat.",
                name: "Aarav Mehta",
                role: "Data Analyst, Mumbai",
                avatar: IMAGES.avatar1,
              },
              {
                quote: "Switched templates mid-edit and nothing broke. Spent 10 minutes, got shortlisted the next day.",
                name: "Sofia R.",
                role: "UX Researcher, Berlin",
                avatar: IMAGES.avatar2,
              },
              {
                quote: "Finally a builder that respects margins. A4 and Letter both perfect on print.",
                name: "James Carter",
                role: "Project Manager, Toronto",
                avatar: IMAGES.avatar3,
              },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl bg-zinc-950 border border-zinc-800 p-5">
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">“{t.quote}”</p>
                <div className="mt-4 flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" loading="lazy" />
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div className="relative overflow-hidden rounded-[28px] bg-[#B91C1C] p-8 sm:p-10 lg:p-12">
          <img
            src={IMAGES.office}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay pointer-events-none"
            loading="lazy"
          />
          <div className="absolute -right-20 -top-20 w-[380px] h-[380px] bg-white/15 blur-[60px] rounded-full pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[620px]">
              <h2 className="text-[30px] sm:text-[36px] font-bold tracking-tight leading-none text-white">Build a resume that gets read.</h2>
              <p className="mt-3 text-white/85 text-[15px] leading-relaxed">
                Free, private, and ridiculously fast. Start now — export in minutes.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/editor" className="inline-flex items-center justify-center gap-2 bg-white text-black px-7 py-3.5 rounded-full font-semibold hover:bg-zinc-100 transition-colors">
                Create my resume <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/resumes"
                className="inline-flex items-center justify-center gap-2 bg-black/15 backdrop-blur border border-white/20 text-white px-7 py-3.5 rounded-full font-medium hover:bg-black/25 transition-colors"
              >
                View my resumes
              </Link>
            </div>
          </div>
          <p className="relative mt-6 text-xs text-white/70">No signup required to start · PDF & Word export · ATS optimized</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 text-zinc-500">
            <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 grid place-items-center">
              <FileText className="w-3.5 h-3.5 text-zinc-400" />
            </div>
            <span>© 2026 Resume Studio. Privacy-first resume builder.</span>
          </div>
          <div className="flex items-center gap-5 text-zinc-400">
            <Link href="/editor" className="hover:text-white transition-colors">
              Editor
            </Link>
            <Link href="/resumes" className="hover:text-white transition-colors">
              My Resumes
            </Link>
            <Link href="/cover-letter" className="hover:text-white transition-colors">
              Cover Letter
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
