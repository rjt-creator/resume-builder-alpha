"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { Language } from "@/types/resume";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { Trash2 } from "lucide-react";

const PROFICIENCY_OPTIONS = [
  { value: "Native", label: "Native or Bilingual" },
  { value: "Fluent", label: "Fluent / Professional" },
  { value: "Professional", label: "Professional Working" },
  { value: "Limited", label: "Limited Working" },
  { value: "Elementary", label: "Elementary" },
];

export default function LanguagesForm() {
  const currentResume = useResumeStore((s) => s.resumes.find((r) => r.id === s.currentResumeId));
  const addLanguage = useResumeStore((s) => s.addLanguage);
  const updateLanguage = useResumeStore((s) => s.updateLanguage);
  const deleteLanguage = useResumeStore((s) => s.deleteLanguage);

  const languages = currentResume?.languages || [];

  const [newLanguage, setNewLanguage] = useState({
    name: "",
    proficiency: "Professional" as Language["proficiency"],
  });

  const handleAddLanguage = () => {
    if (newLanguage.name.trim()) {
      addLanguage(newLanguage);
      setNewLanguage({ name: "", proficiency: "Professional" });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[15px] font-semibold text-white tracking-tight">Languages</h2>
        <p className="text-[13px] text-zinc-500 mb-6">
          Add languages, then edit any entry inline below
        </p>
      </div>

      <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-5">
        <h3 className="text-[13px] font-semibold text-white mb-4">Add language</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <Input
            label="Language"
            placeholder="e.g., English, Spanish"
            value={newLanguage.name}
            onChange={(e) => setNewLanguage({ ...newLanguage, name: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleAddLanguage()}
          />
          <Select
            label="Proficiency level"
            value={newLanguage.proficiency}
            onChange={(e) =>
              setNewLanguage({
                ...newLanguage,
                proficiency: e.target.value as Language["proficiency"],
              })
            }
            options={PROFICIENCY_OPTIONS}
          />
          <div className="flex items-end">
            <Button
              onClick={handleAddLanguage}
              variant="primary"
              className="w-full"
              disabled={!newLanguage.name.trim()}
            >
              Add
            </Button>
          </div>
        </div>
      </div>

      {languages.length === 0 ? (
        <div className="text-center py-10 bg-zinc-900/40 rounded-2xl border border-dashed border-zinc-800">
          <p className="text-[13px] text-zinc-500">
            No languages added yet. Start adding languages above.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-1 gap-3">
          {languages.map((language) => (
            <div
              key={language.id}
              className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <p className="text-[13px] font-semibold text-white truncate">
                  {language.name || "Untitled language"}
                </p>
                <button
                  onClick={() => deleteLanguage(language.id)}
                  title="Delete language"
                  className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <Input
                  label="Name"
                  value={language.name}
                  onChange={(e) => updateLanguage(language.id, { name: e.target.value })}
                />
                <Select
                  label="Proficiency level"
                  value={language.proficiency}
                  onChange={(e) =>
                    updateLanguage(language.id, {
                      proficiency: e.target.value as Language["proficiency"],
                    })
                  }
                  options={PROFICIENCY_OPTIONS}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
