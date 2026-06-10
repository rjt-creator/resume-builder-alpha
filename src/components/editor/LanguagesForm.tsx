"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { Language } from "@/types/resume";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { Plus, Trash2 } from "lucide-react";

export default function LanguagesForm() {
    const resumes = useResumeStore((state) => state.resumes);
    const currentResumeId = useResumeStore((state) => state.currentResumeId);
    const addLanguage = useResumeStore((state) => state.addLanguage);
    const deleteLanguage = useResumeStore((state) => state.deleteLanguage);

    const currentResume = resumes.find((r) => r.id === currentResumeId);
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
                <h2 className="section-heading">Languages</h2>
                <p className="text-small text-secondary-600 dark:text-secondary-400 mb-6">
                    Add languages you speak and your proficiency level
                </p>
            </div>

            {/* Add Language Form */}
            <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700 rounded-lg p-6">
                <h3 className="font-semibold text-secondary-900 dark:text-white mb-4">Add Language</h3>
                <div className="grid md:grid-cols-3 gap-4">
                    <Input
                        label="Language"
                        placeholder="e.g., English, Spanish"
                        value={newLanguage.name}
                        onChange={(e) => setNewLanguage({ ...newLanguage, name: e.target.value })}
                        onKeyDown={(e) => e.key === "Enter" && handleAddLanguage()}
                    />
                    <Select
                        label="Proficiency Level"
                        value={newLanguage.proficiency}
                        onChange={(e) =>
                            setNewLanguage({
                                ...newLanguage,
                                proficiency: e.target.value as Language["proficiency"],
                            })
                        }
                        options={[
                            { value: "Native", label: "Native or Bilingual" },
                            { value: "Fluent", label: "Fluent / Professional" },
                            { value: "Professional", label: "Professional Working" },
                            { value: "Limited", label: "Limited Working" },
                            { value: "Elementary", label: "Elementary" },
                        ]}
                    />
                    <div className="flex items-end">
                        <Button
                            onClick={handleAddLanguage}
                            variant="primary"
                            className="w-full"
                            disabled={!newLanguage.name.trim()}
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Add
                        </Button>
                    </div>
                </div>
            </div>

            {/* Languages Display */}
            {languages.length === 0 ? (
                <div className="text-center py-12 bg-secondary-50 dark:bg-secondary-900 rounded-lg border-2 border-dashed border-secondary-300 dark:border-secondary-700">
                    <p className="text-secondary-600 dark:text-secondary-400">
                        No languages added yet. Start adding languages above.
                    </p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-4">
                    {languages.map((language) => (
                        <div
                            key={language.id}
                            className="flex items-center justify-between p-4 bg-white dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-lg shadow-sm"
                        >
                            <div>
                                <h4 className="font-semibold text-secondary-900 dark:text-white">
                                    {language.name}
                                </h4>
                                <p className="text-small text-secondary-600 dark:text-secondary-400">
                                    {language.proficiency === "Native" && "Native or Bilingual"}
                                    {language.proficiency === "Fluent" && "Fluent / Professional"}
                                    {language.proficiency === "Professional" && "Professional Working"}
                                    {language.proficiency === "Limited" && "Limited Working"}
                                    {language.proficiency === "Elementary" && "Elementary"}
                                </p>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteLanguage(language.id)}
                                className="text-error-600 hover:bg-error-50"
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
