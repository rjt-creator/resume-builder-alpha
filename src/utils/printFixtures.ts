import { Resume } from "@/types/resume";
import { DEFAULT_THEME } from "@/types/theme";
import { resolveTheme } from "@/components/templates/registry";

const PHOTO_SVG =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144"><circle cx="72" cy="72" r="72" fill="#B91C1C"/><text x="72" y="88" font-family="Arial" font-size="52" font-weight="bold" fill="#ffffff" text-anchor="middle">RC</text></svg>`
    );

let n = 0;
const id = (p: string) => `${p}-fixture-${++n}`;

function base(templateId: string, name: string): Resume {
    return {
        id: `fixture-${templateId}-${name}`,
        name,
        personalInfo: {
            fullName: "Rajat Bawari",
            professionalTitle: "AI Data Operations | SME",
            email: "rajatbawari.mail@gmail.com",
            phone: "+917351081476",
            location: "NCR, India",
            linkedIn: "https://linkedin.com/in/rajat-bawari-113009154",
            github: "https://github.com/rjt-creator",
            summary: "",
            photo: PHOTO_SVG,
        },
        workExperience: [],
        education: [],
        skills: [],
        certifications: [],
        projects: [],
        languages: [],
        templateId,
        colorScheme: "blue",
        fontPair: "inter-lato",
        theme: { ...resolveTheme(templateId) },
        createdAt: new Date("2024-01-01"),
        updatedAt: new Date("2024-01-01"),
    };
}

const LONG_SUMMARY =
    "7+ years of experience, including 5+ years in AI data operations, specializing in LLM data operations and annotation, RLHF, NER, quality assurance, workflow optimization, and team leadership. Experienced in managing large annotation teams, multi-client delivery, and stakeholder-driven QA operations across concurrent client portfolios.";

const LONG_BULLET =
    "Lead AI annotation delivery across 50+ client engagements to date, managing up to 5 concurrent client portfolios while driving compliance and on-time delivery; experience spans LLM, RLHF, and NER projects with demanding quality bars.";

/** Short one-page resume. */
export function shortFixture(templateId = "classic-clear"): Resume {
    const r = base(templateId, "Short Resume");
    r.personalInfo.summary = "AI data operations specialist with 7+ years of experience in annotation, QA, and team leadership.";
    r.workExperience = [
        {
            id: id("exp"),
            companyName: "Cogito Tech LLC",
            jobTitle: "SME - AI Data Operations",
            employmentType: "Full-time",
            startDate: new Date("2024-04-01"),
            currentlyWorking: true,
            location: "Noida",
            bullets: [
                "Lead AI annotation delivery across 50+ client engagements.",
                "Manage and mentor a team of 70 annotators on annotation standards.",
                "Redesigned QA feedback workflows, cutting review turnaround time by 15%.",
            ],
        },
    ];
    r.education = [
        {
            id: id("edu"),
            schoolName: "SVSU",
            degree: "Bachelor's",
            fieldOfStudy: "Commerce",
            startDate: new Date("2022-07-01"),
            endDate: new Date("2025-07-01"),
            currentlyStudying: false,
            showGpa: false,
            location: "Meerut",
        },
    ];
    r.skills = ["LLM Data Annotation", "RLHF", "NER", "Quality Assurance", "Team Leadership"].map((name) => ({
        id: id("sk"),
        name,
        category: "Technical" as const,
        proficiency: "Advanced" as const,
    }));
    r.languages = [
        { id: id("lang"), name: "English", proficiency: "Professional" as const },
        { id: id("lang"), name: "Hindi", proficiency: "Native" as const },
    ];
    return r;
}

/** Long two-page resume: long summary, wrapped bullets, many skills. */
export function longFixture(templateId = "classic-clear"): Resume {
    const r = base(templateId, "Long Resume");
    r.personalInfo.summary = LONG_SUMMARY;
    const companies: Array<[string, string, string, boolean]> = [
        ["Cogito Tech LLC", "SME - AI Data Operations", "Noida", true],
        ["Cogito Tech LLC", "Back Office Executive - Data Annotation", "Noida", false],
        ["Quess Corp", "Executive", "Ghaziabad", false],
    ];
    r.workExperience = companies.map(([company, title, loc, current], i) => ({
        id: id("exp"),
        companyName: company,
        jobTitle: title,
        employmentType: "Full-time" as const,
        startDate: new Date(2019 + i * 2, 6, 1),
        endDate: current ? undefined : new Date(2021 + i * 2, 2, 1),
        currentlyWorking: current,
        location: loc,
        bullets: [LONG_BULLET, "Manage and mentor a team of 70 annotators on annotation standards, raising team accuracy from 75% to 90%.", "Redesigned QA feedback workflows with stakeholders, cutting review turnaround time by 15% within a 2-week rollout."],
    }));
    r.education = [
        {
            id: id("edu"),
            schoolName: "SVSU",
            degree: "Bachelor's",
            fieldOfStudy: "Commerce",
            startDate: new Date("2022-07-01"),
            endDate: new Date("2025-07-01"),
            currentlyStudying: false,
            showGpa: false,
            location: "Meerut",
        },
        {
            id: id("edu"),
            schoolName: "UBTER",
            degree: "Diploma",
            fieldOfStudy: "Chemical Engineering",
            startDate: new Date("2014-07-01"),
            endDate: new Date("2017-07-01"),
            currentlyStudying: false,
            showGpa: false,
            location: "Roorkee",
        },
    ];
    r.skills = [
        "LLM Data Annotation", "RLHF", "NER", "Conversational AI", "Sentiment Analysis",
        "Data Quality & QA", "Workflow Optimization", "People Management", "Team Training",
        "Delivery Management", "Python", "SQL",
    ].map((name) => ({ id: id("sk"), name, category: "Technical" as const, proficiency: "Advanced" as const }));
    r.projects = [
        {
            id: id("pr"),
            title: "Annotation QA Dashboard",
            description: "Built a dashboard tracking annotator accuracy and throughput across 50+ engagements with weekly quality rollups.",
            technologies: ["Python", "SQL", "Notion"],
            startDate: new Date("2023-01-01"),
            ongoing: false,
        },
        {
            id: id("pr"),
            title: "Guideline Refinement Program",
            description: "Partnered with QA teams to resolve ambiguities and refine annotation guidelines, improving team-wide consistency.",
            technologies: ["RLHF", "NER"],
            startDate: new Date("2022-01-01"),
            ongoing: false,
        },
    ];
    r.certifications = [
        { id: id("cert"), name: "Google Data Analytics", issuingOrganization: "Google", issueDate: new Date("2023-05-01"), noExpiration: true },
    ];
    r.languages = [
        { id: id("lang"), name: "English", proficiency: "Professional" as const },
        { id: id("lang"), name: "Hindi", proficiency: "Native" as const },
    ];
    r.theme = { ...DEFAULT_THEME, ...resolveTheme(templateId) };
    return r;
}

export function getFixture(name: string | null, templateId: string | null): Resume {
    const t = templateId || "classic-clear";
    return name === "long" ? longFixture(t) : shortFixture(t);
}
