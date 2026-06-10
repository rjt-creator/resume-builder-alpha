"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { WorkExperience } from "@/types/resume";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { Plus, Trash2, Copy, Sparkles, GripVertical } from "lucide-react";

export default function ExperienceForm() {
    const resumes = useResumeStore((state) => state.resumes);
    const currentResumeId = useResumeStore((state) => state.currentResumeId);
    const addWorkExperience = useResumeStore((state) => state.addWorkExperience);
    const updateWorkExperience = useResumeStore((state) => state.updateWorkExperience);
    const deleteWorkExperience = useResumeStore((state) => state.deleteWorkExperience);
    const duplicateWorkExperience = useResumeStore((state) => state.duplicateWorkExperience);

    const currentResume = resumes.find((r) => r.id === currentResumeId);
    const experiences = currentResume?.workExperience || [];

    const handleAddExperience = () => {
        addWorkExperience({
            companyName: "",
            jobTitle: "",
            employmentType: "Full-time",
            startDate: new Date(),
            currentlyWorking: false,
            bullets: [""],
        });
    };

    const handleUpdateExperience = (id: string, field: string, value: any) => {
        updateWorkExperience(id, { [field]: value });
    };

    const handleAddBullet = (expId: string) => {
        const experience = experiences.find((e) => e.id === expId);
        if (experience) {
            updateWorkExperience(expId, { bullets: [...experience.bullets, ""] });
        }
    };

    const handleUpdateBullet = (expId: string, bulletIndex: number, value: string) => {
        const experience = experiences.find((e) => e.id === expId);
        if (experience) {
            const newBullets = [...experience.bullets];
            newBullets[bulletIndex] = value;
            updateWorkExperience(expId, { bullets: newBullets });
        }
    };

    const handleDeleteBullet = (expId: string, bulletIndex: number) => {
        const experience = experiences.find((e) => e.id === expId);
        if (experience && experience.bullets.length > 1) {
            const newBullets = experience.bullets.filter((_, i) => i !== bulletIndex);
            updateWorkExperience(expId, { bullets: newBullets });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="section-heading">Work Experience</h2>
                    <p className="text-small text-secondary-600 dark:text-secondary-400">
                        Add your professional experience in reverse chronological order
                    </p>
                </div>
                <Button onClick={handleAddExperience} variant="primary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Experience
                </Button>
            </div>

            {experiences.length === 0 ? (
                <div className="text-center py-12 bg-secondary-50 dark:bg-secondary-900 rounded-lg border-2 border-dashed border-secondary-300 dark:border-secondary-700">
                    <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                        No work experience added yet
                    </p>
                    <Button onClick={handleAddExperience} variant="outline">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Your First Experience
                    </Button>
                </div>
            ) : (
                <div className="space-y-6">
                    {experiences.map((exp, index) => (
                        <ExperienceCard
                            key={exp.id}
                            experience={exp}
                            index={index}
                            onUpdate={handleUpdateExperience}
                            onDelete={() => deleteWorkExperience(exp.id)}
                            onDuplicate={() => duplicateWorkExperience(exp.id)}
                            onAddBullet={() => handleAddBullet(exp.id)}
                            onUpdateBullet={handleUpdateBullet}
                            onDeleteBullet={handleDeleteBullet}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

interface ExperienceCardProps {
    experience: WorkExperience;
    index: number;
    onUpdate: (id: string, field: string, value: any) => void;
    onDelete: () => void;
    onDuplicate: () => void;
    onAddBullet: () => void;
    onUpdateBullet: (expId: string, bulletIndex: number, value: string) => void;
    onDeleteBullet: (expId: string, bulletIndex: number) => void;
}

function ExperienceCard({
    experience,
    index,
    onUpdate,
    onDelete,
    onDuplicate,
    onAddBullet,
    onUpdateBullet,
    onDeleteBullet,
}: ExperienceCardProps) {
    const [isExpanded, setIsExpanded] = useState(true);

    return (
        <div className="border border-secondary-200 dark:border-secondary-700 rounded-lg p-6 bg-secondary-50/50 dark:bg-secondary-800/50">
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <h3 className="font-semibold text-secondary-900 dark:text-white">
                        {experience.companyName || "Company Name"} - {experience.jobTitle || "Job Title"}
                    </h3>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={onDuplicate} title="Duplicate">
                        <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onDelete}
                        title="Delete"
                        className="text-error-600 hover:bg-error-50"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                    <Input
                        label="Company Name"
                        placeholder="Acme Corp"
                        value={experience.companyName}
                        onChange={(e) => onUpdate(experience.id, "companyName", e.target.value)}
                        required
                    />
                    <Input
                        label="Job Title"
                        placeholder="Senior Software Engineer"
                        value={experience.jobTitle}
                        onChange={(e) => onUpdate(experience.id, "jobTitle", e.target.value)}
                        required
                    />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                    <Select
                        label="Employment Type"
                        value={experience.employmentType}
                        onChange={(e) => onUpdate(experience.id, "employmentType", e.target.value)}
                        options={[
                            { value: "Full-time", label: "Full-time" },
                            { value: "Part-time", label: "Part-time" },
                            { value: "Contract", label: "Contract" },
                            { value: "Freelance", label: "Freelance" },
                            { value: "Internship", label: "Internship" },
                        ]}
                    />
                    <Input
                        label="Start Date"
                        type="month"
                        value={
                            experience.startDate
                                ? new Date(experience.startDate).toISOString().substring(0, 7)
                                : ""
                        }
                        onChange={(e) => onUpdate(experience.id, "startDate", new Date(e.target.value))}
                        required
                    />
                    <Input
                        label="End Date"
                        type="month"
                        value={
                            experience.endDate
                                ? new Date(experience.endDate).toISOString().substring(0, 7)
                                : ""
                        }
                        onChange={(e) => onUpdate(experience.id, "endDate", new Date(e.target.value))}
                        disabled={experience.currentlyWorking}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        id={`current-${experience.id}`}
                        checked={experience.currentlyWorking}
                        onChange={(e) => onUpdate(experience.id, "currentlyWorking", e.target.checked)}
                        className="w-4 h-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                    />
                    <label htmlFor={`current-${experience.id}`} className="text-sm text-secondary-700 dark:text-secondary-300">
                        I currently work here
                    </label>
                </div>

                <Input
                    label="Location (Optional)"
                    placeholder="San Francisco, CA"
                    value={experience.location || ""}
                    onChange={(e) => onUpdate(experience.id, "location", e.target.value)}
                />

                <div className="border-t border-secondary-200 dark:border-secondary-700 pt-4 mt-4">
                    <div className="flex items-center justify-between mb-3">
                        <label className="label">Key Achievements & Responsibilities</label>
                        <Button onClick={onAddBullet} variant="outline" size="sm">
                            <Plus className="w-3 h-3 mr-1" />
                            Add Bullet
                        </Button>
                    </div>

                    <div className="space-y-3">
                        {experience.bullets.map((bullet, bulletIndex) => (
                            <div key={bulletIndex} className="flex items-start gap-2">
                                <div className="flex-1">
                                    <Textarea
                                        placeholder="Led team of 5 engineers, increasing product velocity by 40%..."
                                        value={bullet}
                                        onChange={(e) => onUpdateBullet(experience.id, bulletIndex, e.target.value)}
                                        rows={2}
                                        autoResize
                                    />
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => onDeleteBullet(experience.id, bulletIndex)}
                                    disabled={experience.bullets.length === 1}
                                    className="mt-1"
                                >
                                    <Trash2 className="w-4 h-4 text-error-600" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
