// AI-powered resume parsing using Google Gemini
import { GoogleGenerativeAI } from '@google/generative-ai';

// Types for parsed resume data
export interface ParsedPersonalInfo {
    fullName?: string;
    professionalTitle?: string;
    email?: string;
    phone?: string;
    location?: string;
    linkedIn?: string;
    portfolio?: string;
    github?: string;
    summary?: string;
}

export interface ParsedWorkExperience {
    companyName: string;
    jobTitle: string;
    employmentType?: string;
    startDate?: string;
    endDate?: string;
    currentlyWorking?: boolean;
    location?: string;
    description?: string;
    bullets: string[];
}

export interface ParsedEducation {
    schoolName: string;
    degree: string;
    fieldOfStudy: string;
    startDate?: string;
    endDate?: string;
    currentlyStudying?: boolean;
    gpa?: number;
    location?: string;
}

export interface ParsedSkill {
    name: string;
    category?: string;
    proficiency?: string;
}

export interface ParsedCertification {
    name: string;
    issuingOrganization: string;
    issueDate?: string;
    expirationDate?: string;
    credentialId?: string;
}

export interface ParsedProject {
    title: string;
    description: string;
    technologies: string[];
    startDate?: string;
    endDate?: string;
    projectUrl?: string;
    githubUrl?: string;
}

export interface ParsedLanguage {
    name: string;
    proficiency: string;
}

export interface ParsedResumeData {
    personalInfo: ParsedPersonalInfo;
    workExperience: ParsedWorkExperience[];
    education: ParsedEducation[];
    skills: ParsedSkill[];
    certifications: ParsedCertification[];
    projects: ParsedProject[];
    languages: ParsedLanguage[];
}

const PARSING_PROMPT = `You are a resume parser. Extract structured information from the following resume text and return it as valid JSON.

IMPORTANT:
- Extract ALL information you can find
- For dates, use ISO format (YYYY-MM-DD) when possible, or just YYYY-MM if day is unknown
- If a date says "Present" or "Current", set currentlyWorking/currentlyStudying to true and leave endDate empty
- For employment type, use: "Full-time", "Part-time", "Contract", "Freelance", or "Internship"
- For skill proficiency, use: "Beginner", "Intermediate", "Advanced", or "Expert"
- For language proficiency, use: "Native", "Fluent", "Professional", "Limited", or "Elementary"
- For degree, use: "Bachelor's", "Master's", "PhD", "Diploma", "Certificate", "Associate", or "Other"
- Extract bullet points as separate items in the bullets array
- If information is not found, omit the field or use empty string/array

Return ONLY valid JSON in this exact structure (no markdown, no explanations):

{
  "personalInfo": {
    "fullName": "string",
    "professionalTitle": "string",
    "email": "string",
    "phone": "string",
    "location": "string",
    "linkedIn": "string or empty",
    "portfolio": "string or empty",
    "github": "string or empty",
    "summary": "string - professional summary or objective"
  },
  "workExperience": [
    {
      "companyName": "string",
      "jobTitle": "string",
      "employmentType": "Full-time|Part-time|Contract|Freelance|Internship",
      "startDate": "YYYY-MM-DD or YYYY-MM",
      "endDate": "YYYY-MM-DD or YYYY-MM or empty if current",
      "currentlyWorking": boolean,
      "location": "string",
      "description": "brief description if any",
      "bullets": ["achievement 1", "achievement 2", ...]
    }
  ],
  "education": [
    {
      "schoolName": "string",
      "degree": "Bachelor's|Master's|PhD|Diploma|Certificate|Associate|Other",
      "fieldOfStudy": "string",
      "startDate": "YYYY-MM-DD or YYYY-MM",
      "endDate": "YYYY-MM-DD or YYYY-MM or empty if current",
      "currentlyStudying": boolean,
      "gpa": number or null,
      "location": "string"
    }
  ],
  "skills": [
    {
      "name": "string",
      "category": "Technical|Soft|Language|Tool",
      "proficiency": "Beginner|Intermediate|Advanced|Expert"
    }
  ],
  "certifications": [
    {
      "name": "string",
      "issuingOrganization": "string",
      "issueDate": "YYYY-MM-DD or YYYY-MM",
      "expirationDate": "YYYY-MM-DD or YYYY-MM or empty",
      "credentialId": "string or empty"
    }
  ],
  "projects": [
    {
      "title": "string",
      "description": "string",
      "technologies": ["tech1", "tech2"],
      "startDate": "YYYY-MM-DD or empty",
      "endDate": "YYYY-MM-DD or empty",
      "projectUrl": "string or empty",
      "githubUrl": "string or empty"
    }
  ],
  "languages": [
    {
      "name": "string",
      "proficiency": "Native|Fluent|Professional|Limited|Elementary"
    }
  ]
}

Resume text to parse:
"""
`;

/**
 * Parse resume text using Google Gemini AI
 */
export async function parseResumeWithAI(
    resumeText: string,
    apiKey: string
): Promise<ParsedResumeData> {
    if (!apiKey) {
        throw new Error('API key is required for resume parsing.');
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = PARSING_PROMPT + resumeText + '\n"""';

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up the response - remove markdown code blocks if present
        let jsonText = text.trim();
        if (jsonText.startsWith('```json')) {
            jsonText = jsonText.slice(7);
        } else if (jsonText.startsWith('```')) {
            jsonText = jsonText.slice(3);
        }
        if (jsonText.endsWith('```')) {
            jsonText = jsonText.slice(0, -3);
        }
        jsonText = jsonText.trim();

        // Parse JSON
        const parsed = JSON.parse(jsonText) as ParsedResumeData;

        // Validate and clean the parsed data
        return validateAndCleanParsedData(parsed);
    } catch (error) {
        console.error('Error parsing resume with AI:', error);
        if (error instanceof SyntaxError) {
            throw new Error('Failed to parse AI response. Please try again.');
        }
        throw new Error('Failed to parse resume. Please check your API key and try again.');
    }
}

/**
 * Validate and clean parsed resume data
 */
function validateAndCleanParsedData(data: ParsedResumeData): ParsedResumeData {
    return {
        personalInfo: {
            fullName: data.personalInfo?.fullName || '',
            professionalTitle: data.personalInfo?.professionalTitle || '',
            email: data.personalInfo?.email || '',
            phone: data.personalInfo?.phone || '',
            location: data.personalInfo?.location || '',
            linkedIn: data.personalInfo?.linkedIn || '',
            portfolio: data.personalInfo?.portfolio || '',
            github: data.personalInfo?.github || '',
            summary: data.personalInfo?.summary || '',
        },
        workExperience: (data.workExperience || []).map(exp => ({
            companyName: exp.companyName || '',
            jobTitle: exp.jobTitle || '',
            employmentType: exp.employmentType || 'Full-time',
            startDate: exp.startDate || '',
            endDate: exp.endDate || '',
            currentlyWorking: exp.currentlyWorking || false,
            location: exp.location || '',
            description: exp.description || '',
            bullets: Array.isArray(exp.bullets) ? exp.bullets : [],
        })),
        education: (data.education || []).map(edu => ({
            schoolName: edu.schoolName || '',
            degree: edu.degree || 'Other',
            fieldOfStudy: edu.fieldOfStudy || '',
            startDate: edu.startDate || '',
            endDate: edu.endDate || '',
            currentlyStudying: edu.currentlyStudying || false,
            gpa: edu.gpa || undefined,
            location: edu.location || '',
        })),
        skills: (data.skills || []).map(skill => ({
            name: skill.name || '',
            category: skill.category || 'Technical',
            proficiency: skill.proficiency || 'Intermediate',
        })),
        certifications: (data.certifications || []).map(cert => ({
            name: cert.name || '',
            issuingOrganization: cert.issuingOrganization || '',
            issueDate: cert.issueDate || '',
            expirationDate: cert.expirationDate || '',
            credentialId: cert.credentialId || '',
        })),
        projects: (data.projects || []).map(proj => ({
            title: proj.title || '',
            description: proj.description || '',
            technologies: Array.isArray(proj.technologies) ? proj.technologies : [],
            startDate: proj.startDate || '',
            endDate: proj.endDate || '',
            projectUrl: proj.projectUrl || '',
            githubUrl: proj.githubUrl || '',
        })),
        languages: (data.languages || []).map(lang => ({
            name: lang.name || '',
            proficiency: lang.proficiency || 'Professional',
        })),
    };
}

/**
 * Convert parsed date string to Date object
 */
export function parseDateString(dateStr: string | undefined): Date | undefined {
    if (!dateStr) return undefined;

    // Try parsing as ISO date
    const date = new Date(dateStr);
    if (!isNaN(date.getTime())) {
        return date;
    }

    // Try parsing YYYY-MM format
    const match = dateStr.match(/^(\d{4})-(\d{2})$/);
    if (match) {
        return new Date(parseInt(match[1]), parseInt(match[2]) - 1, 1);
    }

    // Try parsing YYYY format
    const yearMatch = dateStr.match(/^(\d{4})$/);
    if (yearMatch) {
        return new Date(parseInt(yearMatch[1]), 0, 1);
    }

    return undefined;
}
