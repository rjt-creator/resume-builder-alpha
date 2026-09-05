import React, { useMemo } from "react";
import { Resume } from "@/types/resume";
import { DEFAULT_THEME } from "@/types/theme";
import { resolveTheme, getTemplate } from "./registry";
import TemplateEngine from "./TemplateEngine";

interface ResumePreviewProps {
    resume: Resume;
    forExport?: boolean;
}

export default function ResumePreview({ resume, forExport }: ResumePreviewProps) {
    const { theme, layout, paper } = useMemo(() => {
        // Template supplies defaults once (applied at switch time in the store);
        // afterwards the user's saved theme wins, so Customize edits are never masked.
        const base = resolveTheme(resume.templateId);
        const merged = { ...DEFAULT_THEME, ...base, ...(resume.theme ?? {}) };
        const group = getTemplate(resume.templateId).group;
        return { theme: merged, layout: group, paper: group === "dark" ? "#131315" : "#ffffff" };
    }, [resume.templateId, resume.theme]);

    const renderKey = `${resume.id}-${resume.templateId}-${new Date(resume.updatedAt).getTime()}`;

    return (
        <div
            key={renderKey}
            id={forExport ? "resume-pdf-render" : "resume-preview"}
            data-paper={paper}
            style={{
                width: "794px",
                height: "auto",
                // Screen preview keeps an A4-proportioned sheet; the print
                // document must size to content so Chromium creates exactly
                // the pages the content needs (no phantom blank page).
                minHeight: forExport ? undefined : "1123px",
                overflow: "hidden",
                background: paper,
                fontFamily: theme.bodyFont,
            }}
        >
            <TemplateEngine resume={resume} theme={theme} layout={layout} />
        </div>
    );
}
