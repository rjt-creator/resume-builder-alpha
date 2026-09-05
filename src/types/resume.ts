// Core resume data types

export interface PersonalInfo {
    fullName: string;
    professionalTitle: string;
    email: string;
    phone: string;
    location: string;
    linkedIn?: string;
    portfolio?: string;
    github?: string;
    summary?: string;
    photo?: string;
}

export interface WorkExperience {
    id: string;
    companyName: string;
    jobTitle: string;
    employmentType: "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship";
    startDate: Date;
    endDate?: Date;
    currentlyWorking: boolean;
    location?: string;
    industry?: string;
    description?: string;
    bullets: string[];
}

export interface Education {
    id: string;
    schoolName: string;
    degree: "Bachelor's" | "Master's" | "PhD" | "Diploma" | "Certificate" | "Associate" | "Other";
    fieldOfStudy: string;
    startDate: Date;
    endDate?: Date;
    currentlyStudying: boolean;
    gpa?: number;
    gpaScale?: number;
    showGpa: boolean;
    location?: string;
    activities?: string;
    description?: string;
}

export interface Skill {
    id: string;
    name: string;
    category: "Technical" | "Soft" | "Language" | "Tool";
    proficiency: "Beginner" | "Intermediate" | "Advanced" | "Expert";
    yearsOfExperience?: number;
}

export interface Certification {
    id: string;
    name: string;
    issuingOrganization: string;
    credentialId?: string;
    credentialUrl?: string;
    issueDate: Date;
    expirationDate?: Date;
    noExpiration: boolean;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    startDate: Date;
    endDate?: Date;
    ongoing: boolean;
    projectUrl?: string;
    githubUrl?: string;
    keyMetrics?: string;
}

export interface Language {
    id: string;
    name: string;
    proficiency: "Native" | "Fluent" | "Professional" | "Limited" | "Elementary";
}

import type { ThemeSettings } from "./theme";

export interface Resume {
    id: string;
    name: string;
    personalInfo: PersonalInfo;
    workExperience: WorkExperience[];
    education: Education[];
    skills: Skill[];
    certifications: Certification[];
    projects: Project[];
    languages: Language[];
    templateId: string;
    colorScheme: string;
    fontPair: string;
    theme?: ThemeSettings;
    createdAt: Date;
    updatedAt: Date;
}

export interface Template {
    id: string;
    name: string;
    category: "Modern" | "Professional" | "Creative" | "ATS" | "Minimalist" | "Academic";
    previewImage: string;
    colorSchemes: ColorScheme[];
    fontPairs: FontPair[];
    description: string;
}

export interface ColorScheme {
    id: string;
    name: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    background: string;
}

export interface FontPair {
    id: string;
    name: string;
    heading: string;
    body: string;
}

export interface ATSCheckResult {
    score: number;
    issues: ATSIssue[];
    suggestions: string[];
}

export interface ATSIssue {
    severity: "error" | "warning" | "info";
    message: string;
    section?: string;
}

export interface ResumeScore {
    overallScore: number;
    categoryScores: {
        contentQuality: number;
        atsCompatibility: number;
        formatting: number;
        completeness: number;
        impact: number;
    };
    strengths: string[];
    improvements: string[];
}
