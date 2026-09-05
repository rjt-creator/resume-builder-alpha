"use client";
import Link from "next/link";
import Button from "@/components/ui/Button";
export default function CoverLetterPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100 flex items-center justify-center p-6">
      <div className="minimal-panel p-8 max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight mb-2">Cover Letter</h1>
        <p className="text-sm text-zinc-500 mb-5">Coming soon. Your resumes live under My Resumes — templates and PDF export work today.</p>
        <div className="flex gap-2 justify-center">
          <Link href="/resumes"><Button variant="primary" size="sm">My Resumes</Button></Link>
          <Link href="/editor"><Button variant="outline" size="sm">Open Studio</Button></Link>
        </div>
      </div>
    </div>
  );
}
