import Link from "next/link";
import {
  ArrowRight,
  Check,
  FileText,
  Layers,
  Monitor,
  Printer,
  Upload,
  FileSignature,
  Briefcase,
} from "lucide-react";

export default function HomePage() {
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
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm">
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
          <Link
            href="/editor"
            className="inline-flex items-center gap-1.5 bg-white text-black px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-zinc-100 transition-colors"
          >
            Create resume <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px]" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[520px] bg-[#B91C1C]/20 blur-[120px] rounded-full pointer-events-none" />
        </div>

        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 pt-16 sm:pt-24 lg:pt-28 pb-14 sm:pb-20 text-center">
          <h1 className="font-bold tracking-tighter leading-[0.95] text-[44px] sm:text-[60px] lg:text-[72px] max-w-[820px] mx-auto">
            A sharper resume,
            <br />
            <span className="text-zinc-500">built in minutes.</span>
          </h1>

          <p className="mt-6 text-zinc-400 text-[16px] sm:text-[17px] leading-relaxed max-w-[560px] mx-auto">
            Pick a professional template, edit with live preview, and export clean PDF & Word files.
            Everything stays in your browser — no account, no clutter.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/editor"
              className="inline-flex items-center justify-center gap-2 bg-[#B91C1C] hover:bg-[#DC2626] text-white px-7 py-3.5 rounded-full font-semibold text-[15px] transition-colors"
            >
              Build my resume <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/resumes"
              className="inline-flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-800 text-zinc-200 px-7 py-3.5 rounded-full font-medium text-[15px] hover:bg-zinc-800 transition-colors"
            >
              View my resumes
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" /> No signup required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" /> Autosaves in your browser
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" /> PDF & Word export
            </span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.18em] text-[#B91C1C] font-semibold">FEATURES</p>
          <h2 className="mt-2 text-[28px] sm:text-[34px] font-bold tracking-tight leading-none">
            Everything you need. Nothing you don&apos;t.
          </h2>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Layers,
              title: "Professional templates",
              desc: "Five clean, ATS-friendly layouts. Switch between them with one click.",
            },
            {
              icon: Monitor,
              title: "Live preview",
              desc: "Watch your resume update as you type — no save, no refresh, no surprises.",
            },
            {
              icon: Printer,
              title: "PDF & Word export",
              desc: "Print-ready A4 and Letter with true margins, exactly as designed.",
            },
            {
              icon: Upload,
              title: "Import your resume",
              desc: "Upload a PDF, DOCX, or TXT and auto-fill your details. Optional AI parsing.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-[24px] bg-zinc-900 border border-zinc-800 p-6 hover:border-zinc-700 transition-colors"
            >
              <span className="inline-flex w-9 h-9 rounded-xl bg-[#B91C1C]/15 text-[#DC2626] items-center justify-center">
                <f.icon className="w-4 h-4" />
              </span>
              <h3 className="mt-4 font-semibold text-[15px]">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Secondary tools */}
        <div className="mt-4 grid sm:grid-cols-2 gap-4">
          <Link
            href="/cover-letter"
            className="group rounded-[24px] bg-zinc-900 border border-zinc-800 p-6 flex items-center gap-4 hover:border-zinc-700 transition-colors"
          >
            <span className="inline-flex w-9 h-9 shrink-0 rounded-xl bg-zinc-800 text-zinc-300 items-center justify-center group-hover:bg-zinc-700 transition-colors">
              <FileSignature className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-semibold text-[15px]">Cover letter builder</h3>
              <p className="mt-1 text-sm text-zinc-400">Pair your resume with a matching cover letter.</p>
            </div>
            <ArrowRight className="w-4 h-4 ml-auto text-zinc-600 group-hover:text-zinc-300 transition-colors" />
          </Link>
          <Link
            href="/job-tracker"
            className="group rounded-[24px] bg-zinc-900 border border-zinc-800 p-6 flex items-center gap-4 hover:border-zinc-700 transition-colors"
          >
            <span className="inline-flex w-9 h-9 shrink-0 rounded-xl bg-zinc-800 text-zinc-300 items-center justify-center group-hover:bg-zinc-700 transition-colors">
              <Briefcase className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-semibold text-[15px]">Job application tracker</h3>
              <p className="mt-1 text-sm text-zinc-400">Keep track of where you applied and what&apos;s next.</p>
            </div>
            <ArrowRight className="w-4 h-4 ml-auto text-zinc-600 group-hover:text-zinc-300 transition-colors" />
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="process" className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.18em] text-[#B91C1C] font-semibold">HOW IT WORKS</p>
          <h2 className="mt-2 text-[28px] sm:text-[34px] font-bold tracking-tight leading-none">
            From blank page to export in 3 steps.
          </h2>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {[
            {
              n: "01",
              title: "Choose a template",
              desc: "Start with a clean, professional layout that suits your field.",
            },
            {
              n: "02",
              title: "Fill in your details",
              desc: "Type or import from an existing resume. Preview updates live as you go.",
            },
            {
              n: "03",
              title: "Export & apply",
              desc: "Download a pixel-perfect PDF or Word file, ready to send.",
            },
          ].map((s) => (
            <div key={s.n} className="rounded-[24px] bg-zinc-900 border border-zinc-800 p-6">
              <span className="text-xs font-bold tracking-widest text-[#B91C1C]">{s.n}</span>
              <h3 className="mt-2 font-semibold text-[17px]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div className="rounded-[28px] border border-zinc-800 bg-zinc-900 p-8 sm:p-12 text-center">
          <h2 className="text-[28px] sm:text-[34px] font-bold tracking-tight leading-tight">
            Ready when you are.
          </h2>
          <p className="mt-3 text-zinc-400 text-[15px] max-w-[480px] mx-auto">
            Start from scratch or import an existing resume. Your work autosaves locally as you type.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/editor"
              className="inline-flex items-center justify-center gap-2 bg-[#B91C1C] hover:bg-[#DC2626] text-white px-7 py-3.5 rounded-full font-semibold transition-colors"
            >
              Create my resume <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/resumes"
              className="inline-flex items-center justify-center gap-2 bg-zinc-950 border border-zinc-800 text-zinc-200 px-7 py-3.5 rounded-full font-medium hover:bg-zinc-800 transition-colors"
            >
              View my resumes
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 text-zinc-500">
            <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 grid place-items-center">
              <FileText className="w-3.5 h-3.5 text-zinc-400" />
            </div>
            <span>© 2026 Resume Studio. Your data stays in your browser.</span>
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
