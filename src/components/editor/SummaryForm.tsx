"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { Sparkles } from "lucide-react";

export default function SummaryForm() {
  const currentResume = useResumeStore((s) => s.resumes.find((r) => r.id === s.currentResumeId));
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);

  const [isGenerating, setIsGenerating] = useState(false);

  const personalInfo = currentResume?.personalInfo;

  if (!personalInfo) return null;

  const handleGenerateSummary = async () => {
    setIsGenerating(true);

    // AI generation placeholder - will implement AI service later
    setTimeout(() => {
      const generatedSummary = `Results-driven ${personalInfo.professionalTitle || "professional"} with proven expertise in delivering innovative solutions. Passionate about leveraging technology to solve complex challenges and drive business impact.`;
      updatePersonalInfo({ summary: generatedSummary });
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[15px] font-semibold text-white tracking-tight">Professional Summary</h2>
        <p className="text-[13px] text-zinc-500 mb-6">
          Write a compelling summary that highlights your key qualifications and career goals.
        </p>
      </div>

      <div className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-4 mb-4">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-semibold text-white mb-1">
              AI-Powered Suggestion
            </h3>
            <p className="text-[13px] text-zinc-400 mb-3">
              Let our AI generate a professional summary based on your information.
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={handleGenerateSummary}
              isLoading={isGenerating}
              disabled={!personalInfo.professionalTitle}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Summary
            </Button>
          </div>
        </div>
      </div>

      <Textarea
        label="Summary"
        placeholder="Write 2-3 sentences highlighting your experience, skills, and what makes you unique..."
        value={personalInfo.summary || ""}
        onChange={(e) => updatePersonalInfo({ summary: e.target.value })}
        maxCount={400}
        helperText="Recommended: 200-400 characters for maximum impact"
        rows={5}
        autoResize
      />

      <div className="bg-zinc-900 rounded-lg p-4">
        <h4 className="font-medium text-white mb-2 text-sm">
          Pro Tips:
        </h4>
        <ul className="text-[13px] text-zinc-400 space-y-1">
          <li>Start with your years of experience and job title</li>
          <li>Include 2-3 key skills or achievements</li>
          <li>Mention the role you want next</li>
          <li>Keep it concise and impactful</li>
        </ul>
      </div>
    </div>
  );
}
