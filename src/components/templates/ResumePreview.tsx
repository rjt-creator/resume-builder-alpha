import React from "react";
import { Resume } from "@/types/resume";
import ResumeProfessionalBlue from "./ResumeProfessionalBlue";
import ResumeModernGreen from "./ResumeModernGreen";
import ResumeMinimalist from "./ResumeMinimalist";
import ResumeElegant from "./ResumeElegant";
import ResumeBlueBar from "./ResumeBlueBar";

interface ResumePreviewProps {
    resume: Resume;
    scale?: number;
}

export default function ResumePreview({ resume, scale = 1 }: ResumePreviewProps) {
    const templateId = resume.templateId || "professional-blue";

    const renderTemplate = () => {
        switch (templateId) {
            case "professional-blue":
                return <ResumeProfessionalBlue resume={resume} />;
            case "modern-green":
                return <ResumeModernGreen resume={resume} />;
            case "minimalist-clean":
                return <ResumeMinimalist resume={resume} />;
            case "elegant-beige":
                return <ResumeElegant resume={resume} />;
            case "blue-bar":
                return <ResumeBlueBar resume={resume} />;
            default:
                return <ResumeProfessionalBlue resume={resume} />;
        }
    };

    return (
        <div
            id="resume-preview"
            className="bg-white shadow-lg"
            style={{
                width: `${210 * scale}mm`,
                height: `${297 * scale}mm`,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
            }}
        >
            {renderTemplate()}
        </div>
    );
}
