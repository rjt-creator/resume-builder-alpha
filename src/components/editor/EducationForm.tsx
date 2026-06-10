"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/resumeStore";
import { Education } from "@/types/resume";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { Plus, Trash2 } from "lucide-react";

export default function EducationForm() {
    const resumes = useResumeStore((state) => state.resumes);
    const currentResumeId = useResumeStore((state) => state.currentResumeId);
    const addEducation = useResumeStore((state) => state.addEducation);
    const updateEducation = useResumeStore((state) => state.updateEducation);
    const deleteEducation = useResumeStore((state) => state.deleteEducation);

    const currentResume = resumes.find((r) => r.id === currentResumeId);
    const education = currentResume?.education || [];

    const handleAddEducation = () => {
        addEducation({
            schoolName: "",
            degree: "Bachelor's",
            fieldOfStudy: "",
            startDate: new Date(),
            currentlyStudying: false,
            showGpa: false,
        });
    };

    const handleUpdateEducation = (id: string, field: string, value: any) => {
        updateEducation(id, { [field]: value });
    };

    const parseOptionalNumber = (value: string) => {
        if (!value.trim()) {
            return undefined;
        }
        const parsed = parseFloat(value);
        return Number.isNaN(parsed) ? undefined : parsed;
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="section-heading">Education</h2>
                    <p className="text-small text-secondary-600 dark:text-secondary-400">
                        Add your educational background
                    </p>
                </div>
                <Button onClick={handleAddEducation} variant="primary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Education
                </Button>
            </div>

            {education.length === 0 ? (
                <div className="text-center py-12 bg-secondary-50 dark:bg-secondary-900 rounded-lg border-2 border-dashed border-secondary-300 dark:border-secondary-700">
                    <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                        No education added yet
                    </p>
                    <Button onClick={handleAddEducation} variant="outline">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Your First Education
                    </Button>
                </div>
            ) : (
                <div className="space-y-6">
                    {education.map((edu) => (
                        <div
                            key={edu.id}
                            className="border border-secondary-200 dark:border-secondary-700 rounded-lg p-6 bg-secondary-50/50 dark:bg-secondary-800/50"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="font-semibold text-secondary-900 dark:text-white">
                                    {edu.schoolName || "School Name"} - {edu.degree}
                                </h3>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => deleteEducation(edu.id)}
                                    title="Delete"
                                    className="text-error-600 hover:bg-error-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>

                            <div className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <Input
                                        label="School/University Name"
                                        placeholder="Stanford University"
                                        value={edu.schoolName}
                                        onChange={(e) => handleUpdateEducation(edu.id, "schoolName", e.target.value)}
                                        required
                                    />
                                    <Select
                                        label="Degree"
                                        value={edu.degree}
                                        onChange={(e) => handleUpdateEducation(edu.id, "degree", e.target.value)}
                                        options={[
                                            { value: "Bachelor's", label: "Bachelor's Degree" },
                                            { value: "Master's", label: "Master's Degree" },
                                            { value: "PhD", label: "PhD" },
                                            { value: "Associate", label: "Associate Degree" },
                                            { value: "Diploma", label: "Diploma" },
                                            { value: "Certificate", label: "Certificate" },
                                            { value: "Other", label: "Other" },
                                        ]}
                                    />
                                </div>

                                <Input
                                    label="Field of Study/Major"
                                    placeholder="Computer Science"
                                    value={edu.fieldOfStudy}
                                    onChange={(e) => handleUpdateEducation(edu.id, "fieldOfStudy", e.target.value)}
                                    required
                                />

                                <div className="grid md:grid-cols-3 gap-4">
                                    <Input
                                        label="Start Date"
                                        type="month"
                                        value={
                                            edu.startDate
                                                ? new Date(edu.startDate).toISOString().substring(0, 7)
                                                : ""
                                        }
                                        onChange={(e) =>
                                            handleUpdateEducation(edu.id, "startDate", new Date(e.target.value))
                                        }
                                    />
                                    <Input
                                        label="End Date"
                                        type="month"
                                        value={
                                            edu.endDate ? new Date(edu.endDate).toISOString().substring(0, 7) : ""
                                        }
                                        onChange={(e) =>
                                            handleUpdateEducation(edu.id, "endDate", new Date(e.target.value))
                                        }
                                        disabled={edu.currentlyStudying}
                                    />
                                    <Input
                                        label="Location (Optional)"
                                        placeholder="Palo Alto, CA"
                                        value={edu.location || ""}
                                        onChange={(e) => handleUpdateEducation(edu.id, "location", e.target.value)}
                                    />
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id={`current-${edu.id}`}
                                        checked={edu.currentlyStudying}
                                        onChange={(e) =>
                                            handleUpdateEducation(edu.id, "currentlyStudying", e.target.checked)
                                        }
                                        className="w-4 h-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                                    />
                                    <label
                                        htmlFor={`current-${edu.id}`}
                                        className="text-sm text-secondary-700 dark:text-secondary-300"
                                    >
                                        I currently study here
                                    </label>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <input
                                                type="checkbox"
                                                id={`showGpa-${edu.id}`}
                                                checked={edu.showGpa}
                                                onChange={(e) =>
                                                    handleUpdateEducation(edu.id, "showGpa", e.target.checked)
                                                }
                                                className="w-4 h-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                                            />
                                            <label
                                                htmlFor={`showGpa-${edu.id}`}
                                                className="text-sm text-secondary-700 dark:text-secondary-300"
                                            >
                                                Show GPA
                                            </label>
                                        </div>
                                        {edu.showGpa && (
                                            <div className="grid grid-cols-2 gap-2">
                                                <Input
                                                    label="GPA"
                                                    type="number"
                                                    step="0.01"
                                                    min="0"
                                                    max="5"
                                                    placeholder="3.8"
                                                    value={edu.gpa || ""}
                                                    onChange={(e) =>
                                                        handleUpdateEducation(edu.id, "gpa", parseOptionalNumber(e.target.value))
                                                    }
                                                />
                                                <Input
                                                    label="Scale"
                                                    type="number"
                                                    step="0.1"
                                                    placeholder="4.0"
                                                    value={edu.gpaScale || ""}
                                                    onChange={(e) =>
                                                        handleUpdateEducation(edu.id, "gpaScale", parseOptionalNumber(e.target.value))
                                                    }
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <Textarea
                                    label="Activities & Societies (Optional)"
                                    placeholder="Dean's List, Computer Science Club, Volunteer Tutor"
                                    value={edu.activities || ""}
                                    onChange={(e) => handleUpdateEducation(edu.id, "activities", e.target.value)}
                                    rows={2}
                                    autoResize
                                    helperText="Comma-separated list"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
