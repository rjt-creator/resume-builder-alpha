"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    User,
    Briefcase,
    GraduationCap,
    Code,
    Award,
    FolderGit2,
    Languages,
    FileText,
    Download,
    Eye,
    EyeOff,
    ArrowLeft,
    Save,
    Palette,
    Upload,
    CheckCircle,
    Loader2,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { useResumeStore } from "@/store/resumeStore";
import TemplateSelector from "@/components/templates/TemplateSelector";
import ResumePreview from "@/components/templates/ResumePreview";
import ResumeImporter from "@/components/import/ResumeImporter";
import { ParsedResumeData } from "@/utils/aiParser";
import { convertParsedDataToResume } from "@/utils/importConverter";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface EditorLayoutProps {
    children: {
        personalInfo: React.ReactNode;
        summary: React.ReactNode;
        experience: React.ReactNode;
        education: React.ReactNode;
        skills: React.ReactNode;
        certifications: React.ReactNode;
        projects: React.ReactNode;
        languages: React.ReactNode;
    };
}

type Section =
    | "personalInfo"
    | "summary"
    | "experience"
    | "education"
    | "skills"
    | "certifications"
    | "projects"
    | "languages";

const sections: { id: Section; label: string; icon: React.ReactNode }[] = [
    { id: "personalInfo", label: "Personal Info", icon: <User className="w-4 h-4" /> },
    { id: "summary", label: "Summary", icon: <FileText className="w-4 h-4" /> },
    { id: "experience", label: "Work Experience", icon: <Briefcase className="w-4 h-4" /> },
    { id: "education", label: "Education", icon: <GraduationCap className="w-4 h-4" /> },
    { id: "skills", label: "Skills", icon: <Code className="w-4 h-4" /> },
    { id: "certifications", label: "Certifications", icon: <Award className="w-4 h-4" /> },
    { id: "projects", label: "Projects", icon: <FolderGit2 className="w-4 h-4" /> },
    { id: "languages", label: "Languages", icon: <Languages className="w-4 h-4" /> },
];

export default function EditorLayout({ children }: EditorLayoutProps) {
    const [activeSection, setActiveSection] = useState<Section>("personalInfo");
    const [showPreview, setShowPreview] = useState(true);
    const [showTemplateSelector, setShowTemplateSelector] = useState(false);
    const [showImporter, setShowImporter] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [saveStatus, setSaveStatus] = useState<"saved" | "saving">("saved");
    const [showSaveNotification, setShowSaveNotification] = useState(false);

    const resumes = useResumeStore((state) => state.resumes);
    const currentResumeId = useResumeStore((state) => state.currentResumeId);
    const currentResume = resumes.find((r) => r.id === currentResumeId);

    const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);
    const addWorkExperience = useResumeStore((state) => state.addWorkExperience);
    const addEducation = useResumeStore((state) => state.addEducation);
    const addSkill = useResumeStore((state) => state.addSkill);
    const addCertification = useResumeStore((state) => state.addCertification);
    const addProject = useResumeStore((state) => state.addProject);
    const addLanguage = useResumeStore((state) => state.addLanguage);

    // Simulate auto-save indicator
    useEffect(() => {
        const interval = setInterval(() => {
            setSaveStatus("saving");
            setTimeout(() => {
                setSaveStatus("saved");
                setShowSaveNotification(true);
                setTimeout(() => setShowSaveNotification(false), 2000);
            }, 500);
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    const handleImportComplete = (data: ParsedResumeData) => {
        if (!currentResume) return;

        const converted = convertParsedDataToResume(data);

        // Update personal info
        updatePersonalInfo(converted.personalInfo);

        // Add work experiences with data
        converted.workExperience.forEach(exp => {
            addWorkExperience(exp);
        });

        // Add education with data
        converted.education.forEach(edu => {
            addEducation(edu);
        });

        // Add skills with data
        converted.skills.forEach(skill => {
            addSkill(skill);
        });

        // Add certifications with data
        converted.certifications.forEach(cert => {
            addCertification(cert);
        });

        // Add projects with data
        converted.projects.forEach(proj => {
            addProject(proj);
        });

        // Add languages with data
        converted.languages.forEach(lang => {
            addLanguage(lang);
        });
    };

    const handleDownloadPDF = async () => {
        if (!currentResume) return;

        setIsDownloading(true);
        try {
            // Get the hidden full-size renderer
            const element = document.getElementById("resume-pdf-render");
            if (!element) {
                alert("PDF renderer not found. Please try again.");
                return;
            }

            // Wait a moment for any pending renders
            await new Promise(resolve => setTimeout(resolve, 200));

            // Capture at high quality
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: "#ffffff",
                width: 794,
                height: 1123,
            });

            const imgData = canvas.toDataURL("image/png", 1.0);

            // Create PDF (A4 size: 210mm x 297mm)
            const pdf = new jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: "a4",
            });

            // Add image to PDF at full quality
            pdf.addImage(imgData, "PNG", 0, 0, 210, 297);

            // Download PDF
            const fileName = `${currentResume.name.replace(/[^a-z0-9]/gi, "_")}_Resume.pdf`;
            pdf.save(fileName);
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("Failed to generate PDF. Please try again.");
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-secondary-100 dark:from-secondary-950 dark:to-secondary-900 flex flex-col">
            {/* Header */}
            <header className="bg-white/80 dark:bg-secondary-800/80 backdrop-blur-xl border-b border-secondary-200/50 dark:border-secondary-700/50 sticky top-0 z-40">
                <div className="px-4 sm:px-6 lg:px-8 py-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link href="/resumes">
                                <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                                    Back
                                </Button>
                            </Link>
                            <div className="border-l border-secondary-200 dark:border-secondary-700 pl-4">
                                <h1 className="text-lg font-semibold text-secondary-900 dark:text-white">
                                    {currentResume?.name || "Resume"}
                                </h1>
                                <div className="flex items-center gap-2">
                                    {saveStatus === "saving" ? (
                                        <span className="text-tiny text-secondary-500 inline-flex items-center gap-1">
                                            <Loader2 className="w-3 h-3 animate-spin" />
                                            Saving...
                                        </span>
                                    ) : (
                                        <span className="text-tiny text-success-600 dark:text-success-400 inline-flex items-center gap-1">
                                            <CheckCircle className="w-3 h-3" />
                                            Auto-saved
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setShowImporter(true)}
                                leftIcon={<Upload className="w-4 h-4" />}
                            >
                                Import
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setShowPreview(!showPreview)}
                                leftIcon={showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            >
                                {showPreview ? "Hide" : "Show"} Preview
                            </Button>
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={handleDownloadPDF}
                                isLoading={isDownloading}
                                leftIcon={!isDownloading ? <Download className="w-4 h-4" /> : undefined}
                            >
                                {isDownloading ? "Generating..." : "Download PDF"}
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Sidebar Navigation */}
                <aside className="w-64 bg-white/60 dark:bg-secondary-800/60 backdrop-blur-sm border-r border-secondary-200/50 dark:border-secondary-700/50 overflow-y-auto scrollbar-thin">
                    <nav className="p-4 space-y-1">
                        {sections.map((section, index) => (
                            <button
                                key={section.id}
                                onClick={() => setActiveSection(section.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 animate-fade-in-up ${activeSection === section.id
                                        ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25"
                                        : "text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700/50"
                                    }`}
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <span className={activeSection === section.id ? "text-white" : "text-secondary-500"}>
                                    {section.icon}
                                </span>
                                {section.label}
                            </button>
                        ))}
                    </nav>

                    <div className="p-4 border-t border-secondary-200/50 dark:border-secondary-700/50 mt-2">
                        <Button
                            variant="outline"
                            size="sm"
                            className="w-full"
                            onClick={() => setShowTemplateSelector(true)}
                            leftIcon={<Palette className="w-4 h-4" />}
                        >
                            Change Template
                        </Button>
                    </div>
                </aside>

                {/* Editor Panel */}
                <main className="flex-1 overflow-y-auto scrollbar-thin">
                    <div className="max-w-4xl mx-auto p-6 lg:p-8">
                        <div className="bg-white/80 dark:bg-secondary-800/80 backdrop-blur-sm rounded-2xl shadow-soft border border-secondary-200/50 dark:border-secondary-700/50 p-6 lg:p-8 animate-fade-in">
                            {children[activeSection]}
                        </div>
                    </div>
                </main>

                {/* Preview Panel */}
                {showPreview && currentResume && (
                    <aside className="w-[340px] bg-secondary-100/50 dark:bg-secondary-900/50 backdrop-blur-sm border-l border-secondary-200/50 dark:border-secondary-700/50 overflow-y-auto scrollbar-thin p-4">
                        <div className="sticky top-4">
                            <div className="mb-3 flex items-center justify-between">
                                <h3 className="text-sm font-semibold text-secondary-700 dark:text-secondary-300">Live Preview</h3>
                                <span className="text-xs text-secondary-500 bg-secondary-200 dark:bg-secondary-700 px-2 py-1 rounded-full">
                                    {currentResume.templateId || "Default"}
                                </span>
                            </div>
                            <div className="bg-white rounded-xl shadow-soft-lg border border-secondary-200/50 overflow-hidden transition-all duration-300 hover:shadow-xl" style={{ width: "100%", aspectRatio: "8.5/11" }}>
                                <div className="transform origin-top-left" style={{ width: "794px", height: "1123px", transform: `scale(${310 / 794})` }}>
                                    <ResumePreview resume={currentResume} scale={1} />
                                </div>
                            </div>
                        </div>
                    </aside>
                )}
            </div>

            {/* Save Notification Toast */}
            {showSaveNotification && (
                <div className="fixed bottom-6 right-6 z-50 animate-slide-in-right">
                    <div className="bg-success-500 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Changes saved</span>
                    </div>
                </div>
            )}

            {/* Hidden full-size renderer for PDF export */}
            {currentResume && (
                <div
                    id="resume-pdf-render"
                    style={{
                        position: "absolute",
                        left: "-9999px",
                        top: 0,
                        width: "794px",
                        height: "1123px",
                        backgroundColor: "white",
                        overflow: "hidden"
                    }}
                >
                    <ResumePreview resume={currentResume} scale={1} />
                </div>
            )}

            {/* Template Selector Modal */}
            <TemplateSelector
                isOpen={showTemplateSelector}
                onClose={() => setShowTemplateSelector(false)}
            />

            {/* Resume Importer Modal */}
            <ResumeImporter
                isOpen={showImporter}
                onClose={() => setShowImporter(false)}
                onImportComplete={handleImportComplete}
            />
        </div>
    );
}
