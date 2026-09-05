"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useResumeStore } from "@/store/resumeStore";
import EditorLayout from "@/components/editor/EditorLayout";
import PersonalInfoForm from "@/components/editor/PersonalInfoForm";
import SummaryForm from "@/components/editor/SummaryForm";
import ExperienceForm from "@/components/editor/ExperienceForm";
import EducationForm from "@/components/editor/EducationForm";
import SkillsForm from "@/components/editor/SkillsForm";
import CertificationsForm from "@/components/editor/CertificationsForm";
import ProjectsForm from "@/components/editor/ProjectsForm";
import LanguagesForm from "@/components/editor/LanguagesForm";

export default function EditorPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-secondary-50 dark:bg-secondary-900" />}>
            <EditorContent />
        </Suspense>
    );
}

function EditorContent() {
    const searchParams = useSearchParams();
    const resumeId = searchParams.get("id");
    const { setCurrentResume, resumes, createResume } = useResumeStore();

    useEffect(() => {
        if (resumeId && resumes.find((r) => r.id === resumeId)) {
            setCurrentResume(resumeId);
        } else if (resumes.length > 0) {
            setCurrentResume(resumes[0].id);
        } else {
            createResume("My Resume");
        }
    }, [resumeId, resumes, setCurrentResume, createResume]);

    return (
        <EditorLayout>
            {{
                personalInfo: <PersonalInfoForm />,
                summary: <SummaryForm />,
                experience: <ExperienceForm />,
                education: <EducationForm />,
                skills: <SkillsForm />,
                certifications: <CertificationsForm />,
                projects: <ProjectsForm />,
                languages: <LanguagesForm />,
            }}
        </EditorLayout>
    );
}
