"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { Skill } from "@/types/resume";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { Plus, X } from "lucide-react";

export default function SkillsForm() {
    const resumes = useResumeStore((state) => state.resumes);
    const currentResumeId = useResumeStore((state) => state.currentResumeId);
    const addSkill = useResumeStore((state) => state.addSkill);
    const deleteSkill = useResumeStore((state) => state.deleteSkill);

    const currentResume = resumes.find((r) => r.id === currentResumeId);
    const skills = currentResume?.skills || [];

    const [newSkill, setNewSkill] = useState({
        name: "",
        category: "Technical" as Skill["category"],
        proficiency: "Intermediate" as Skill["proficiency"],
    });

    const handleAddSkill = () => {
        if (newSkill.name.trim()) {
            addSkill(newSkill);
            setNewSkill({
                name: "",
                category: "Technical",
                proficiency: "Intermediate",
            });
        }
    };

    const skillsByCategory = {
        Technical: skills.filter((s) => s.category === "Technical"),
        Soft: skills.filter((s) => s.category === "Soft"),
        Language: skills.filter((s) => s.category === "Language"),
        Tool: skills.filter((s) => s.category === "Tool"),
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="section-heading">Skills</h2>
                <p className="text-small text-secondary-600 dark:text-secondary-400 mb-6">
                    Add your key skills organized by category (recommended: 15-25 skills)
                </p>
            </div>

            {/* Add Skill Form */}
            <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700 rounded-lg p-6">
                <h3 className="font-semibold text-secondary-900 dark:text-white mb-4">Add New Skill</h3>
                <div className="grid md:grid-cols-4 gap-4">
                    <Input
                        label="Skill Name"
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
                    <div className="flex items-end">
                        <Button
                            onClick={handleAddSkill}
                            variant="primary"
                            className="w-full"
                            disabled={!newSkill.name.trim()}
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Add
                        </Button>
                    </div>
                </div>
            </div>

            {/* Skills Display */}
            {skills.length === 0 ? (
                <div className="text-center py-12 bg-secondary-50 dark:bg-secondary-900 rounded-lg border-2 border-dashed border-secondary-300 dark:border-secondary-700">
                    <p className="text-secondary-600 dark:text-secondary-400">
                        No skills added yet. Start adding your skills above.
                    </p>
                </div>
            ) : (
                <div className="space-y-6">
                    {Object.entries(skillsByCategory).map(
                        ([category, categorySkills]) =>
                            categorySkills.length > 0 && (
                                <div key={category}>
                                    <h3 className="font-semibold text-secondary-900 dark:text-white mb-3">
                                        {category === "Language" ? "Programming Languages" : category} Skills (
                                        {categorySkills.length})
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {categorySkills.map((skill) => (
                                            <div
                                                key={skill.id}
                                                className="group inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-lg shadow-sm hover:shadow-md transition-all"
                                            >
                                                <div>
                                                    <span className="font-medium text-secondary-900 dark:text-white">
                                                        {skill.name}
                                                    </span>
                                                    <span className="text-tiny text-secondary-500 ml-2">
                                                        {skill.proficiency}
                                                    </span>
                                                </div>
                                                <button
                                                    onClick={() => deleteSkill(skill.id)}
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-error-50 dark:hover:bg-error-900/20 rounded"
                                                    aria-label="Delete skill"
                                                >
                                                    <X className="w-3 h-3 text-error-600" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )
                    )}
                </div>
            )}

            {skills.length > 25 && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
                    <p className="text-small text-yellow-800 dark:text-yellow-200">
                        Warning: You have {skills.length} skills. Consider keeping it to 15-25 most relevant skills for
                        better readability.
                    </p>
                </div>
            )}
        </div>
    );
}
