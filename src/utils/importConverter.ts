// Utility to convert parsed resume data to the store format
import {
    Resume,
    PersonalInfo,
    WorkExperience,
    Education,
    Skill,
    Certification,
    Project,
    Language
} from '@/types/resume';
import { ParsedResumeData, parseDateString } from './aiParser';

/**
 * Generate a simple unique ID
 */
function generateId(): string {
    return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}

/**
 * Convert parsed resume data to the application's Resume format
 */
export function convertParsedDataToResume(
    parsedData: ParsedResumeData,
    resumeName: string = "Imported Resume"
): {
    personalInfo: PersonalInfo;
    workExperience: Omit<WorkExperience, 'id'>[];
    education: Omit<Education, 'id'>[];
    skills: Omit<Skill, 'id'>[];
    certifications: Omit<Certification, 'id'>[];
    projects: Omit<Project, 'id'>[];
    languages: Omit<Language, 'id'>[];
} {
    return {
        personalInfo: convertPersonalInfo(parsedData.personalInfo),
        workExperience: parsedData.workExperience.map(convertWorkExperience),
        education: parsedData.education.map(convertEducation),
        skills: parsedData.skills.map(convertSkill),
        certifications: parsedData.certifications.map(convertCertification),
        projects: parsedData.projects.map(convertProject),
        languages: parsedData.languages.map(convertLanguage),
    };
}

function convertPersonalInfo(parsed: ParsedResumeData['personalInfo']): PersonalInfo {
    return {
        fullName: parsed.fullName || '',
        professionalTitle: parsed.professionalTitle || '',
        email: parsed.email || '',
        phone: parsed.phone || '',
        location: parsed.location || '',
        linkedIn: parsed.linkedIn || '',
        portfolio: parsed.portfolio || '',
        github: parsed.github || '',
        summary: parsed.summary || '',
    };
}

function convertWorkExperience(parsed: ParsedResumeData['workExperience'][0]): Omit<WorkExperience, 'id'> {
    return {
        companyName: parsed.companyName || '',
        jobTitle: parsed.jobTitle || '',
        employmentType: mapEmploymentType(parsed.employmentType),
        startDate: parseDateString(parsed.startDate) || new Date(),
        endDate: parsed.currentlyWorking ? undefined : parseDateString(parsed.endDate),
        currentlyWorking: parsed.currentlyWorking || false,
        location: parsed.location || '',
        description: parsed.description || '',
        bullets: parsed.bullets || [],
    };
}

function convertEducation(parsed: ParsedResumeData['education'][0]): Omit<Education, 'id'> {
    return {
        schoolName: parsed.schoolName || '',
        degree: mapDegree(parsed.degree),
        fieldOfStudy: parsed.fieldOfStudy || '',
        startDate: parseDateString(parsed.startDate) || new Date(),
        endDate: parsed.currentlyStudying ? undefined : parseDateString(parsed.endDate),
        currentlyStudying: parsed.currentlyStudying || false,
        gpa: parsed.gpa,
        gpaScale: 4.0,
        showGpa: !!parsed.gpa,
        location: parsed.location || '',
    };
}

function convertSkill(parsed: ParsedResumeData['skills'][0]): Omit<Skill, 'id'> {
    return {
        name: parsed.name || '',
        category: mapSkillCategory(parsed.category),
        proficiency: mapProficiency(parsed.proficiency),
    };
}

function convertCertification(parsed: ParsedResumeData['certifications'][0]): Omit<Certification, 'id'> {
    return {
        name: parsed.name || '',
        issuingOrganization: parsed.issuingOrganization || '',
        issueDate: parseDateString(parsed.issueDate) || new Date(),
        expirationDate: parseDateString(parsed.expirationDate),
        noExpiration: !parsed.expirationDate,
        credentialId: parsed.credentialId || '',
        credentialUrl: '',
    };
}

function convertProject(parsed: ParsedResumeData['projects'][0]): Omit<Project, 'id'> {
    return {
        title: parsed.title || '',
        description: parsed.description || '',
        technologies: parsed.technologies || [],
        startDate: parseDateString(parsed.startDate) || new Date(),
        endDate: parseDateString(parsed.endDate),
        ongoing: false,
        projectUrl: parsed.projectUrl || '',
        githubUrl: parsed.githubUrl || '',
    };
}

function convertLanguage(parsed: ParsedResumeData['languages'][0]): Omit<Language, 'id'> {
    return {
        name: parsed.name || '',
        proficiency: mapLanguageProficiency(parsed.proficiency),
    };
}

// Mapping functions
function mapEmploymentType(type?: string): WorkExperience['employmentType'] {
    const typeMap: Record<string, WorkExperience['employmentType']> = {
        'full-time': 'Full-time',
        'part-time': 'Part-time',
        'contract': 'Contract',
        'freelance': 'Freelance',
        'internship': 'Internship',
    };
    return typeMap[type?.toLowerCase() || ''] || 'Full-time';
}

function mapDegree(degree?: string): Education['degree'] {
    const degreeMap: Record<string, Education['degree']> = {
        "bachelor's": "Bachelor's",
        "master's": "Master's",
        "phd": "PhD",
        "diploma": "Diploma",
        "certificate": "Certificate",
        "associate": "Associate",
    };
    return degreeMap[degree?.toLowerCase() || ''] || 'Other';
}

function mapSkillCategory(category?: string): Skill['category'] {
    const categoryMap: Record<string, Skill['category']> = {
        'technical': 'Technical',
        'soft': 'Soft',
        'language': 'Language',
        'tool': 'Tool',
    };
    return categoryMap[category?.toLowerCase() || ''] || 'Technical';
}

function mapProficiency(proficiency?: string): Skill['proficiency'] {
    const proficiencyMap: Record<string, Skill['proficiency']> = {
        'beginner': 'Beginner',
        'intermediate': 'Intermediate',
        'advanced': 'Advanced',
        'expert': 'Expert',
    };
    return proficiencyMap[proficiency?.toLowerCase() || ''] || 'Intermediate';
}

function mapLanguageProficiency(proficiency?: string): Language['proficiency'] {
    const proficiencyMap: Record<string, Language['proficiency']> = {
        'native': 'Native',
        'fluent': 'Fluent',
        'professional': 'Professional',
        'limited': 'Limited',
        'elementary': 'Elementary',
    };
    return proficiencyMap[proficiency?.toLowerCase() || ''] || 'Professional';
}
