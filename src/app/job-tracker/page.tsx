"use client";
import Link from "next/link";
import Button from "@/components/ui/Button";
export default function JobTrackerPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100 flex items-center justify-center p-6">
      <div className="minimal-panel p-8 max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight mb-2">Job Tracker</h1>
        <p className="text-sm text-zinc-500 mb-5">Coming soon. Track applications per resume in a future update.</p>
        <div className="flex gap-2 justify-center">
          <Link href="/resumes"><Button variant="primary" size="sm">My Resumes</Button></Link>
          <Link href="/editor"><Button variant="outline" size="sm">Open Studio</Button></Link>
        </div>
      </div>
    </div>
  );
}
