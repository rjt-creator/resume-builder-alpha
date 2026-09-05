import { ParsedResumeData } from "./aiParser";

type SectionKey =
    | "summary"
    | "experience"
    | "education"
    | "skills"
    | "certifications"
    | "projects"
    | "languages";

const SECTION_ALIASES: Record<SectionKey, string[]> = {
    summary: ["summary", "professional summary", "profile", "objective", "about"],
    experience: ["experience", "work experience", "professional experience", "employment", "employment history", "work history"],
    education: ["education", "academic background", "academics"],
    skills: ["skills", "technical skills", "core skills", "competencies", "expertise"],
    certifications: ["certifications", "certificates", "licenses", "credentials"],
    projects: ["projects", "selected projects", "portfolio"],
    languages: ["languages", "language"],
};

const JOB_TITLE_WORDS = [
    "engineer",
    "developer",
    "manager",
    "analyst",
    "designer",
    "consultant",
    "intern",
    "specialist",
    "lead",
    "director",
    "architect",
    "coordinator",
    "administrator",
    "assistant",
    "officer",
    "executive",
    "representative",
];

const TECH_SKILLS = new Set([
    "javascript",
    "typescript",
    "react",
    "next.js",
    "node.js",
    "python",
    "java",
    "c++",
    "c#",
    "sql",
    "mongodb",
    "postgresql",
    "aws",
    "azure",
    "docker",
    "kubernetes",
    "html",
    "css",
    "tailwind",
    "git",
]);

export function parseResumeWithoutAI(resumeText: string): ParsedResumeData {
    const lines = splitLines(resumeText);
    const sections = collectSections(lines);
    const preamble = collectPreamble(lines);

    return cleanParsedData({
        personalInfo: parsePersonalInfo(preamble, sections.summary),
        workExperience: parseExperience(sections.experience),
        education: parseEducation(sections.education),
        skills: parseSkills(sections.skills),
        certifications: parseCertifications(sections.certifications),
        projects: parseProjects(sections.projects),
        languages: parseLanguages(sections.languages),
    });
}

function splitLines(text: string): string[] {
    return text
        .replace(/\r\n/g, "\n")
        .replace(/\r/g, "\n")
        .split("\n")
        .map((line) => line.replace(/\t/g, " ").replace(/\s+/g, " ").trim());
}

function collectPreamble(lines: string[]): string[] {
    const preamble: string[] = [];
    for (const line of lines) {
        const section = getSectionKey(line);
        if (section) break;
        if (line) preamble.push(line);
    }
    return preamble.slice(0, 12);
}

function collectSections(lines: string[]): Record<SectionKey, string[]> {
    const sections = Object.keys(SECTION_ALIASES).reduce((acc, key) => {
        acc[key as SectionKey] = [];
        return acc;
    }, {} as Record<SectionKey, string[]>);

    let activeSection: SectionKey | null = null;

    for (const line of lines) {
        const section = getSectionKey(line);
        if (section) {
            activeSection = section;
            continue;
        }

        if (activeSection) {
            sections[activeSection].push(line);
        }
    }

    return sections;
}

function getSectionKey(line: string): SectionKey | null {
    const normalized = line.toLowerCase().replace(/[:|]/g, "").trim();
    if (!normalized || normalized.length > 40) return null;

    for (const [section, aliases] of Object.entries(SECTION_ALIASES)) {
        if (aliases.includes(normalized)) {
            return section as SectionKey;
        }
    }

    return null;
}

function parsePersonalInfo(preamble: string[], summaryLines: string[]): ParsedResumeData["personalInfo"] {
    const haystack = [...preamble, ...summaryLines.slice(0, 3)].join("\n");
    const email = haystack.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || "";
    const phone = haystack.match(/(?:\+?\d[\d\s().-]{7,}\d)/)?.[0]?.trim() || "";
    const urls = haystack.match(/(?:https?:\/\/)?(?:www\.)?[a-z0-9.-]+\.[a-z]{2,}(?:\/[^\s]*)?/gi) || [];

    const linkedIn = urls.find((url) => /linkedin\.com/i.test(url)) || "";
    const github = urls.find((url) => /github\.com/i.test(url)) || "";
    const portfolio = urls.find((url) => !/linkedin\.com|github\.com/i.test(url) && !url.includes("@")) || "";

    const nameLine = preamble.find((line) => isLikelyName(line, email, phone, urls)) || "";
    const titleLine = preamble.find((line) => line !== nameLine && isLikelyTitle(line)) || "";
    const location = preamble.find((line) => isLikelyLocation(line, email, phone, urls)) || "";

    return {
        fullName: nameLine,
        professionalTitle: titleLine,
        email,
        phone,
        location,
        linkedIn,
        portfolio,
        github,
        summary: summaryLines.filter(Boolean).slice(0, 4).join(" "),
    };
}

function isLikelyName(line: string, email: string, phone: string, urls: string[]): boolean {
    if (!line || line === email || line === phone || urls.includes(line)) return false;
    if (/[0-9@:/\\]/.test(line)) return false;
    if (getSectionKey(line)) return false;
    const words = line.split(/\s+/);
    return words.length >= 2 && words.length <= 5 && line.length <= 60;
}

function isLikelyTitle(line: string): boolean {
    if (!line || line.length > 80 || /@|https?:|www\.|\d{4}/i.test(line)) return false;
    const lower = line.toLowerCase();
    return JOB_TITLE_WORDS.some((word) => lower.includes(word)) || /student|graduate|professional/i.test(line);
}

function isLikelyLocation(line: string, email: string, phone: string, urls: string[]): boolean {
    if (!line || line === email || line === phone || urls.includes(line)) return false;
    if (/@|https?:|www\./i.test(line)) return false;
    return /,\s*[A-Z]{2,}|india|usa|united states|canada|remote/i.test(line);
}

function parseExperience(lines: string[]): ParsedResumeData["workExperience"] {
    return splitIntoBlocks(lines)
        .map((block) => {
            const cleanLines = block.map(stripBullet).filter(Boolean);
            const text = cleanLines.join(" ");
            const dateRange = parseDateRange(text);
            const bulletLines = block.filter(isBullet).map(stripBullet).filter(Boolean);
            const detailLines = cleanLines
                .map((line) => removeDateRange(line))
                .filter((line) => line && !bulletLines.includes(line));

            const jobTitle = detailLines.find(isLikelyTitle) || detailLines[0] || "";
            const companyName = detailLines.find((line) => line !== jobTitle && !isLikelyLocation(line, "", "", [])) || "";
            const location = detailLines.find((line) => isLikelyLocation(line, "", "", [])) || "";
            const description = detailLines.filter((line) => ![jobTitle, companyName, location].includes(line)).join(" ");

            return {
                companyName,
                jobTitle,
                employmentType: inferEmploymentType(text),
                startDate: dateRange.startDate,
                endDate: dateRange.endDate,
                currentlyWorking: dateRange.current,
                location,
                description,
                bullets: bulletLines,
            };
        })
        .filter((exp) => exp.companyName || exp.jobTitle || exp.bullets.length > 0);
}

function parseEducation(lines: string[]): ParsedResumeData["education"] {
    return splitIntoBlocks(lines)
        .map((block) => {
            const cleanLines = block.map(stripBullet).filter(Boolean);
            const text = cleanLines.join(" ");
            const dateRange = parseDateRange(text);
            const degreeLine = cleanLines.find((line) => /bachelor|master|phd|doctor|diploma|certificate|associate|b\.?tech|m\.?tech|b\.?sc|m\.?sc|mba/i.test(line)) || "";
            const schoolLine = cleanLines.find((line) => /university|college|institute|school|academy/i.test(line)) || cleanLines.find((line) => line !== degreeLine) || "";
            const gpaMatch = text.match(/(?:gpa|cgpa)[:\s]*(\d(?:\.\d+)?)/i);

            return {
                schoolName: schoolLine,
                degree: inferDegree(degreeLine),
                fieldOfStudy: inferFieldOfStudy(degreeLine),
                startDate: dateRange.startDate,
                endDate: dateRange.endDate,
                currentlyStudying: dateRange.current,
                gpa: gpaMatch ? Number(gpaMatch[1]) : undefined,
                location: cleanLines.find((line) => isLikelyLocation(line, "", "", [])) || "",
            };
        })
        .filter((edu) => edu.schoolName || edu.fieldOfStudy);
}

function parseSkills(lines: string[]): ParsedResumeData["skills"] {
    const candidates = lines
        .flatMap((line) => line.split(/[,;|]/))
        .map((skill) => stripBullet(skill).replace(/^(technical|tools|languages|frameworks|skills)\s*:/i, "").trim())
        .filter((skill) => skill.length >= 2 && skill.length <= 40 && !/\d{4}|experience/i.test(skill));

    return unique(candidates).map((name) => ({
        name,
        category: inferSkillCategory(name),
        proficiency: "Intermediate",
    }));
}

function parseCertifications(lines: string[]): ParsedResumeData["certifications"] {
    return splitIntoBlocks(lines)
        .map((block) => {
            const cleanLines = block.map(stripBullet).filter(Boolean);
            const text = cleanLines.join(" ");
            const date = parseSingleDate(text);
            return {
                name: cleanLines[0] || "",
                issuingOrganization: cleanLines.find((line) => /issued by|coursera|google|microsoft|aws|oracle|certified/i.test(line) && line !== cleanLines[0]) || "",
                issueDate: date,
                expirationDate: "",
                credentialId: text.match(/(?:credential|id)[:\s#-]*([a-z0-9-]+)/i)?.[1] || "",
            };
        })
        .filter((cert) => cert.name);
}

function parseProjects(lines: string[]): ParsedResumeData["projects"] {
    return splitIntoBlocks(lines)
        .map((block) => {
            const cleanLines = block.map(stripBullet).filter(Boolean);
            const techLine = cleanLines.find((line) => /technologies|tech stack|tools/i.test(line));
            const technologies = techLine
                ? techLine.replace(/^(technologies|tech stack|tools)\s*:/i, "").split(/[,|]/).map((tech) => tech.trim()).filter(Boolean)
                : [];
            return {
                title: cleanLines[0] || "",
                description: cleanLines.filter((line) => line !== cleanLines[0] && line !== techLine).join(" "),
                technologies,
                startDate: parseDateRange(cleanLines.join(" ")).startDate,
                endDate: parseDateRange(cleanLines.join(" ")).endDate,
                projectUrl: cleanLines.join(" ").match(/(?:https?:\/\/)?(?:www\.)?[a-z0-9.-]+\.[a-z]{2,}(?:\/[^\s]*)?/i)?.[0] || "",
                githubUrl: cleanLines.join(" ").match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s]+/i)?.[0] || "",
            };
        })
        .filter((project) => project.title);
}

function parseLanguages(lines: string[]): ParsedResumeData["languages"] {
    return lines
        .flatMap((line) => line.split(/[,;|]/))
        .map(stripBullet)
        .filter(Boolean)
        .map((line) => {
            const [name, proficiency] = line.split(/[-:]/).map((part) => part.trim());
            return {
                name,
                proficiency: normalizeLanguageProficiency(proficiency || line),
            };
        })
        .filter((language) => language.name.length <= 30);
}

function splitIntoBlocks(lines: string[]): string[][] {
    const blocks: string[][] = [];
    let current: string[] = [];

    for (const line of lines) {
        if (!line) {
            if (current.length) blocks.push(current);
            current = [];
            continue;
        }

        const startsNewBlock = current.length >= 3 && !isBullet(line) && (hasDateRange(line) || isLikelyTitle(line));
        if (startsNewBlock) {
            blocks.push(current);
            current = [];
        }

        current.push(line);
    }

    if (current.length) blocks.push(current);
    return blocks;
}

function stripBullet(line: string): string {
    return line.replace(/^[-*\u2022\u25AA\u2023\u25E6]\s*/, "").trim();
}

function isBullet(line: string): boolean {
    return /^[-*\u2022\u25AA\u2023\u25E6]\s+/.test(line.trim());
}

function hasDateRange(text: string): boolean {
    return /\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)?[a-z]*\.?\s*\d{4}\s*(?:-|to|\u2013|\u2014)\s*(?:present|current|now|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)?[a-z]*\.?\s*\d{4}|\d{4})/i.test(text);
}

function parseDateRange(text: string): { startDate: string; endDate: string; current: boolean } {
    const match = text.match(/\b((?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)?[a-z]*\.?\s*\d{4}|\d{4})\s*(?:-|to|\u2013|\u2014)\s*((?:present|current|now)|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)?[a-z]*\.?\s*\d{4}|\d{4})/i);
    if (!match) return { startDate: "", endDate: "", current: false };

    const current = /present|current|now/i.test(match[2]);
    return {
        startDate: normalizeDate(match[1]),
        endDate: current ? "" : normalizeDate(match[2]),
        current,
    };
}

function removeDateRange(line: string): string {
    return line.replace(/\b((?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)?[a-z]*\.?\s*\d{4}|\d{4})\s*(?:-|to|\u2013|\u2014)\s*((?:present|current|now)|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)?[a-z]*\.?\s*\d{4}|\d{4})/i, "").trim();
}

function parseSingleDate(text: string): string {
    const match = text.match(/\b((?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)?[a-z]*\.?\s*\d{4}|\d{4})\b/i);
    return match ? normalizeDate(match[1]) : "";
}

function normalizeDate(value: string): string {
    const year = value.match(/\d{4}/)?.[0] || "";
    const monthName = value.match(/[a-z]+/i)?.[0]?.toLowerCase() || "";
    const months: Record<string, string> = {
        jan: "01",
        january: "01",
        feb: "02",
        february: "02",
        mar: "03",
        march: "03",
        apr: "04",
        april: "04",
        may: "05",
        jun: "06",
        june: "06",
        jul: "07",
        july: "07",
        aug: "08",
        august: "08",
        sep: "09",
        sept: "09",
        september: "09",
        oct: "10",
        october: "10",
        nov: "11",
        november: "11",
        dec: "12",
        december: "12",
    };

    if (!year) return "";
    return monthName && months[monthName] ? `${year}-${months[monthName]}` : year;
}

function inferEmploymentType(text: string): string {
    if (/intern/i.test(text)) return "Internship";
    if (/contract/i.test(text)) return "Contract";
    if (/freelance/i.test(text)) return "Freelance";
    if (/part[-\s]?time/i.test(text)) return "Part-time";
    return "Full-time";
}

function inferDegree(line: string): string {
    if (/bachelor|b\.?tech|b\.?sc/i.test(line)) return "Bachelor's";
    if (/master|m\.?tech|m\.?sc|mba/i.test(line)) return "Master's";
    if (/phd|doctor/i.test(line)) return "PhD";
    if (/diploma/i.test(line)) return "Diploma";
    if (/certificate/i.test(line)) return "Certificate";
    if (/associate/i.test(line)) return "Associate";
    return "Other";
}

function inferFieldOfStudy(line: string): string {
    const match = line.match(/\b(?:in|of)\s+(.+)$/i);
    return match ? match[1].replace(/\(\d{4}.*?\)/g, "").trim() : line;
}

function inferSkillCategory(name: string): string {
    const lower = name.toLowerCase();
    if (TECH_SKILLS.has(lower)) return "Technical";
    if (/excel|figma|photoshop|jira|salesforce|tableau|power bi/i.test(name)) return "Tool";
    if (/communication|leadership|teamwork|problem solving|management/i.test(name)) return "Soft";
    return "Technical";
}

function normalizeLanguageProficiency(text: string): string {
    if (/native/i.test(text)) return "Native";
    if (/fluent/i.test(text)) return "Fluent";
    if (/limited/i.test(text)) return "Limited";
    if (/elementary|basic/i.test(text)) return "Elementary";
    return "Professional";
}

function unique(values: string[]): string[] {
    return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

function cleanParsedData(data: ParsedResumeData): ParsedResumeData {
    return {
        personalInfo: data.personalInfo,
        workExperience: data.workExperience.slice(0, 8),
        education: data.education.slice(0, 5),
        skills: data.skills.slice(0, 40),
        certifications: data.certifications.slice(0, 10),
        projects: data.projects.slice(0, 10),
        languages: data.languages.slice(0, 10),
    };
}
