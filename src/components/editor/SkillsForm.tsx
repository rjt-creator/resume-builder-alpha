"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { Skill } from "@/types/resume";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { Trash2 } from "lucide-react";

export default function SkillsForm() {
  const currentResume = useResumeStore((s) => s.resumes.find((r) => r.id === s.currentResumeId));
  const addSkill = useResumeStore((s) => s.addSkill);
  const updateSkill = useResumeStore((s) => s.updateSkill);
  const deleteSkill = useResumeStore((s) => s.deleteSkill);

  const skills = currentResume?.skills || [];

  const [newSkill, setNewSkill] = useState({
    name: "",
    category: "Technical" as Skill["category"],
    proficiency: "Intermediate" as Skill["proficiency"],
  });

  const handleAddSkill = () => {
    if (newSkill.name.trim()) {
      addSkill(newSkill);
      setNewSkill({ name: "", category: "Technical", proficiency: "Intermediate" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[15px] font-semibold text-white tracking-tight">Skills</h2>
          <p className="text-[13px] text-zinc-500">
            Add skills, then edit any entry inline below
          </p>
        </div>
      </div>

      <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-5">
        <h3 className="text-[13px] font-semibold text-white mb-4">Add skill</h3>
        <div className="grid md:grid-cols-4 gap-4">
          <Input
            label="Skill name"
            placeholder="e.g., React, Leadership"
            value={newSkill.name}
            onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
          />
          <Select
            label="Category"
            value={newSkill.category}
            onChange={(e) =>
              setNewSkill({ ...newSkill, category: e.target.value as Skill["category"] })
            }
            options={[
              { value: "Technical", label: "Technical" },
              { value: "Soft", label: "Soft Skills" },
              { value: "Language", label: "Programming Language" },
              { value: "Tool", label: "Tools & Software" },
            ]}
          />
          <Select
            label="Proficiency"
            value={newSkill.proficiency}
            onChange={(e) =>
              setNewSkill({ ...newSkill, proficiency: e.target.value as Skill["proficiency"] })
            }
            options={[
              { value: "Beginner", label: "Beginner" },
              { value: "Intermediate", label: "Intermediate" },
              { value: "Advanced", label: "Advanced" },
              { value: "Expert", label: "Expert" },
            ]}
          />
          <div className="flex flex-col">
            <span className="label invisible select-none" aria-hidden="true">Add</span>
            <Button
              onClick={handleAddSkill}
              variant="primary"
              className="w-full"
              disabled={!newSkill.name.trim()}
            >
              Add
            </Button>
          </div>
        </div>
      </div>

      {skills.length === 0 ? (
        <div className="text-center py-10 bg-zinc-900/40 rounded-2xl border border-dashed border-zinc-800">
          <p className="text-[13px] text-zinc-500">
            No skills added yet. Start adding your skills above.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <p className="text-[13px] font-semibold text-white truncate">
                  {skill.name || "Untitled skill"}
                </p>
                <button
                  onClick={() => deleteSkill(skill.id)}
                  title="Delete skill"
                  className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <Input
                  label="Name"
                  value={skill.name}
                  onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                />
                <Select
                  label="Category"
                  value={skill.category}
                  onChange={(e) =>
                    updateSkill(skill.id, { category: e.target.value as Skill["category"] })
                  }
                  options={[
                    { value: "Technical", label: "Technical" },
                    { value: "Soft", label: "Soft Skills" },
                    { value: "Language", label: "Programming Language" },
                    { value: "Tool", label: "Tools & Software" },
                  ]}
                />
                <Select
                  label="Proficiency"
                  value={skill.proficiency}
                  onChange={(e) =>
                    updateSkill(skill.id, { proficiency: e.target.value as Skill["proficiency"] })
                  }
                  options={[
                    { value: "Beginner", label: "Beginner" },
                    { value: "Intermediate", label: "Intermediate" },
                    { value: "Advanced", label: "Advanced" },
                    { value: "Expert", label: "Expert" },
                  ]}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {skills.length > 25 && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-4">
          <p className="text-[13px] text-yellow-200">
            You have {skills.length} skills. Consider keeping the 15–25 most relevant for readability.
          </p>
        </div>
      )}
    </div>
  );
}
