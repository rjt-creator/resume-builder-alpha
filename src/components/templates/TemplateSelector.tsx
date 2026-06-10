"use client";

import React from "react";
import { useResumeStore } from "@/store/resumeStore";
import { X, Check } from "lucide-react";
import Button from "@/components/ui/Button";

interface TemplateSelectorProps {
    isOpen: boolean;
    onClose: () => void;
}

const templates = [
    {
        id: "professional-blue",
        name: "Professional Blue",
        description: "Classic design with dark blue sidebar",
        color: "#2C3E50",
    },
    {
        id: "modern-green",
        name: "Modern Green",
        description: "Contemporary layout with teal accents",
        color: "#0D9488",
    },
    {
        id: "minimalist-clean",
        name: "Minimalist Clean",
        description: "Simple two-column layout",
        color: "#6B7280",
    },
    {
        id: "elegant-beige",
        name: "Elegant Beige",
        description: "Sophisticated design with warm tones",
        color: "#8B6F47",
    },
    {
        id: "blue-bar",
        name: "Professional Blue Bar",
        description: "Clean layout with vertical accent",
        color: "#2563EB",
    },
];

export default function TemplateSelector({ isOpen, onClose }: TemplateSelectorProps) {
    const currentResumeId = useResumeStore((state) => state.currentResumeId);
    const resumes = useResumeStore((state) => state.resumes);
    const updateTemplate = useResumeStore((state) => state.updateTemplate);

    const currentResume = resumes.find((r) => r.id === currentResumeId);
    const currentTemplateId = currentResume?.templateId || "professional-blue";

    const handleSelectTemplate = (templateId: string) => {
        updateTemplate(templateId);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-secondary-200 dark:border-secondary-700">
                    <div>
                        <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                            Choose a Template
                        </h2>
                        <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-1">
                            Select a professional template for your resume
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-secondary-100 dark:hover:bg-secondary-700 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
                    </button>
                </div>

                {/* Templates Grid */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {templates.map((template) => {
                            const isSelected = currentTemplateId === template.id;
                            return (
                                <button
                                    key={template.id}
                                    onClick={() => handleSelectTemplate(template.id)}
                                    className={`group relative bg-white dark:bg-secondary-900 rounded-xl overflow-hidden border-2 transition-all duration-200 hover:shadow-lg ${isSelected
                                            ? "border-primary-500 shadow-lg ring-2 ring-primary-200 dark:ring-primary-800"
                                            : "border-secondary-200 dark:border-secondary-700 hover:border-primary-300"
                                        }`}
                                >
                                    {/* Template Preview */}
                                    <div className="aspect-[8.5/11] bg-secondary-50 dark:bg-secondary-800 p-4 flex items-center justify-center relative">
                                        <div
                                            className="w-full h-full rounded-lg shadow-inner"
                                            style={{
                                                background: `linear-gradient(135deg, ${template.color}15 0%, ${template.color}30 100%)`,
                                            }}
                                        >
                                            <div className="p-3 space-y-2">
                                                <div
                                                    className="h-2 rounded"
                                                    style={{ backgroundColor: template.color, width: "60%" }}
                                                ></div>
                                                <div className="h-1 bg-secondary-300 dark:bg-secondary-600 rounded w-4/5"></div>
                                                <div className="h-1 bg-secondary-200 dark:bg-secondary-700 rounded w-3/4"></div>
                                                <div className="mt-4 space-y-1">
                                                    <div className="h-1 bg-secondary-200 dark:bg-secondary-700 rounded w-full"></div>
                                                    <div className="h-1 bg-secondary-200 dark:bg-secondary-700 rounded w-5/6"></div>
                                                    <div className="h-1 bg-secondary-200 dark:bg-secondary-700 rounded w-4/5"></div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Selected Badge */}
                                        {isSelected && (
                                            <div className="absolute top-2 right-2 bg-primary-500 text-white rounded-full p-1.5 shadow-lg">
                                                <Check className="w-4 h-4" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Template Info */}
                                    <div className="p-4 text-left">
                                        <h3 className="font-semibold text-secondary-900 dark:text-white mb-1">
                                            {template.name}
                                        </h3>
                                        <p className="text-sm text-secondary-600 dark:text-secondary-400">
                                            {template.description}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 p-6 border-t border-secondary-200 dark:border-secondary-700">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                </div>
            </div>
        </div>
    );
}
