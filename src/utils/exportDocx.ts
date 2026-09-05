import { AlignmentType, Document, HeadingLevel, LevelFormat, Packer, Paragraph, TextRun } from "docx";
import { format } from "date-fns";
import { Resume } from "@/types/resume";
import { DEFAULT_THEME } from "@/types/theme";
import { resolveTheme } from "@/components/templates/registry";
import { groupExperienceByCompany } from "@/utils/experienceGroups";

const mmToTwip = (mm: number) => Math.round(mm * 56.7);
const hex = (c: string) => c.replace("#", "");

function safeDate(v: Date | string | undefined | null): Date | null {
    if (!v) return null;
    const d = typeof v === "string" ? new Date(v) : v;
    return isNaN(d.getTime()) ? null : d;
}

function fmtDate(v: Date | string | undefined | null, fmt: string): string {
    const d = safeDate(v);
    if (!d) return "";
    try {
        return format(d, fmt);
    } catch {
        return "";
    }
}

function fmtRange(start: any, end: any, current: boolean, fmt: string): string {
    const s = fmtDate(start, fmt);
    const e = current ? "Present" : fmtDate(end, fmt);
    if (!s && !e) return "";
    return s && e ? `${s} - ${e}` : s || e;
}

function heading(text: string, accent: string): Paragraph {
    return new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 240, after: 80 },
        children: [new TextRun({ text: text.toUpperCase(), bold: true, size: 22, color: hex(accent) })],
    });
}

function bullet(text: string): Paragraph {
    return new Paragraph({
        numbering: { reference: "resume-bullets", level: 0 },
        spacing: { after: 40 },
        children: [new TextRun({ text, size: 20 })],
    });
}

function body(text: string, opts: { bold?: boolean; size?: number; color?: string } = {}): Paragraph {
    return new Paragraph({
        spacing: { after: 60 },
        children: [
            new TextRun({
                text,
                bold: opts.bold,
                size: opts.size ?? 20,
                ...(opts.color ? { color: hex(opts.color) } : {}),
            }),
        ],
    });
}

/** Build a .docx Blob from resume data. Runs in browser and in Node (tests). */
export async function buildResumeDocx(resume: Resume): Promise<Blob> {
    const theme = { ...DEFAULT_THEME, ...resolveTheme(resume.templateId), ...(resume.theme ?? {}) };
    const accent = theme.accentColor;
    const isLetter = theme.pageFormat === "Letter";
    const p = resume.personalInfo;
    const kids: Paragraph[] = [];

    kids.push(
        new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: [new TextRun({ text: p.fullName || "Your Name", bold: true, size: 44 })],
        }),
        new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: [new TextRun({ text: p.professionalTitle || "", size: 24, color: "52525B" })],
        }),
        new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
                new TextRun({
                    text: [p.email, p.phone, p.location, p.linkedIn, p.github, p.portfolio]
                        .filter(Boolean)
                        .join("  |  "),
                    size: 18,
                    color: "52525B",
                }),
            ],
        })
    );

    if (p.summary) {
        kids.push(heading("Professional Summary", accent), body(p.summary));
    }

    const groups = groupExperienceByCompany(resume.workExperience);
    if (groups.length) {
        kids.push(heading("Work Experience", accent));
        for (const g of groups) {
            kids.push(
                new Paragraph({
                    spacing: { before: 120, after: 20 },
                    children: [new TextRun({ text: g.companyName, bold: true, size: 24 })],
                })
            );
            if (g.location) kids.push(body(g.location, { size: 18, color: "71717A" }));
            for (const e of g.roles) {
                kids.push(
                    new Paragraph({
                        spacing: { before: 80, after: 20 },
                        children: [
                            new TextRun({ text: e.jobTitle, bold: true, size: 21 }),
                            new TextRun({
                                text: `    ${fmtRange(e.startDate, e.endDate, e.currentlyWorking, theme.dateFormat)}`,
                                size: 18,
                                color: "71717A",
                            }),
                        ],
                    })
                );
                if (e.location && e.location !== g.location) kids.push(body(e.location, { size: 18, color: "71717A" }));
                if (e.description) kids.push(body(e.description));
                for (const b of e.bullets ?? []) {
                    if (typeof b === "string" && b.trim()) kids.push(bullet(b.trim()));
                }
            }
        }
    }

    if (resume.education.length) {
        kids.push(heading("Education", accent));
        for (const ed of resume.education) {
            kids.push(
                body(
                    `${ed.degree}${ed.fieldOfStudy ? ` in ${ed.fieldOfStudy}` : ""} — ${ed.schoolName} (${fmtRange(ed.startDate, ed.endDate, ed.currentlyStudying, theme.dateFormat)})`,
                    { bold: false }
                )
            );
        }
    }

    if (resume.skills.length) {
        kids.push(heading("Skills", accent), body(resume.skills.map((s) => s.name).join(", ")));
    }

    if (resume.projects.length) {
        kids.push(heading("Projects", accent));
        for (const pr of resume.projects) {
            kids.push(body(pr.title, { bold: true }));
            if (pr.description) kids.push(body(pr.description));
        }
    }

    if (resume.certifications.length) {
        kids.push(heading("Certifications", accent));
        for (const c of resume.certifications) {
            kids.push(body(`${c.name} — ${c.issuingOrganization}`));
        }
    }

    if (resume.languages.length) {
        kids.push(
            heading("Languages", accent),
            body(resume.languages.map((l) => `${l.name} (${l.proficiency})`).join(", "))
        );
    }

    const doc = new Document({
        numbering: {
            config: [
                {
                    reference: "resume-bullets",
                    levels: [
                        {
                            level: 0,
                            format: LevelFormat.BULLET,
                            text: "•",
                            alignment: AlignmentType.LEFT,
                        },
                    ],
                },
            ],
        },
        sections: [
            {
                properties: {
                    page: {
                        size: isLetter
                            ? { width: 12240, height: 15840 }
                            : { width: 11906, height: 16838 },
                        margin: {
                            top: mmToTwip(theme.marginY),
                            bottom: mmToTwip(theme.marginY),
                            left: mmToTwip(theme.marginX),
                            right: mmToTwip(theme.marginX),
                        },
                    },
                },
                children: kids,
            },
        ],
    });

    return Packer.toBlob(doc);
}

/** Build the .docx and trigger a browser download. */
export async function downloadResumeDocx(resume: Resume): Promise<void> {
    const blob = await buildResumeDocx(resume);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${resume.name.replace(/[^a-z0-9]+/gi, "_")}_Resume.docx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
}
