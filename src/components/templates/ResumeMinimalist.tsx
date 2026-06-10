import React from "react";
import { Resume } from "@/types/resume";
import { Mail, Phone, MapPin, Linkedin, Globe, Github } from "lucide-react";
import { formatDateRange } from "@/utils/dateUtils";

interface ResumeMinimalistProps {
    resume: Resume;
}

export default function ResumeMinimalist({ resume }: ResumeMinimalistProps) {
    const { personalInfo, workExperience, education, skills, certifications, projects, languages } = resume;

    return (
        <div className="w-full h-full bg-white font-sans text-[10px] leading-tight p-8">
            {/* Header */}
            <div className="mb-6 pb-5 border-b-2 border-gray-900">
                <h1 className="text-3xl font-display font-bold text-gray-900 tracking-tight mb-1">
                    {personalInfo.fullName || "Your Name"}
                </h1>
                <p className="text-base text-gray-600 font-semibold mb-4 tracking-wide">
                    {personalInfo.professionalTitle || "Professional Title"}
                </p>

                {/* Contact Info Row */}
                <div className="flex flex-wrap items-center gap-4 text-[9px] text-gray-600">
                    {personalInfo.email && (
                        <div className="flex items-center gap-1.5">
                            <Mail className="w-3 h-3 text-gray-500" />
                            <span>{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-1.5">
                            <Phone className="w-3 h-3 text-gray-500" />
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 text-gray-500" />
                            <span>{personalInfo.location}</span>
                        </div>
                    )}
                    {personalInfo.linkedIn && (
                        <div className="flex items-center gap-1.5">
                            <Linkedin className="w-3 h-3 text-gray-500" />
                            <span className="truncate max-w-[150px]">{personalInfo.linkedIn.replace('https://', '').replace('www.', '')}</span>
                        </div>
                    )}
                    {personalInfo.github && (
                        <div className="flex items-center gap-1.5">
                            <Github className="w-3 h-3 text-gray-500" />
                            <span className="truncate max-w-[120px]">{personalInfo.github.replace('https://', '').replace('www.', '')}</span>
                        </div>
                    )}
                    {personalInfo.portfolio && (
                        <div className="flex items-center gap-1.5">
                            <Globe className="w-3 h-3 text-gray-500" />
                            <span className="truncate max-w-[120px]">{personalInfo.portfolio.replace('https://', '').replace('www.', '')}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Professional Summary */}
            {personalInfo.summary && (
                <div className="mb-5">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2 border-b border-gray-300 pb-1">
                        Professional Summary
                    </h2>
                    <p className="text-[9px] text-gray-700 leading-relaxed">
                        {personalInfo.summary}
                    </p>
                </div>
            )}

            <div className="flex gap-6">
                {/* Left Column */}
                <div className="w-[32%] space-y-5">
                    {/* Education Section */}
                    {education.length > 0 && (
                        <div>
                            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 border-b border-gray-300 pb-1">
                                Education
                            </h2>
                            <div className="space-y-3">
                                {education.map((edu) => (
                                    <div key={edu.id} className="text-[9px]">
                                        <p className="font-bold text-gray-800">{edu.degree}</p>
                                        <p className="text-gray-700 font-medium">{edu.schoolName}</p>
                                        <p className="text-gray-600">{edu.fieldOfStudy}</p>
                                        <p className="text-gray-500 text-[8px] mt-0.5">
                                            {formatDateRange(edu.startDate, edu.endDate, edu.currentlyStudying)}
                                        </p>
                                        {edu.showGpa && edu.gpa && (
                                            <p className="text-gray-600 mt-0.5">GPA: {edu.gpa}/{edu.gpaScale || 4.0}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Skills Section */}
                    {skills.length > 0 && (
                        <div>
                            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 border-b border-gray-300 pb-1">
                                Skills
                            </h2>
                            <div className="flex flex-wrap gap-1.5">
                                {skills.map((skill) => (
                                    <span
                                        key={skill.id}
                                        className="text-[8px] bg-gray-100 text-gray-700 px-2 py-1 rounded"
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Languages Section */}
                    {languages.length > 0 && (
                        <div>
                            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 border-b border-gray-300 pb-1">
                                Languages
                            </h2>
                            <ul className="space-y-1 text-[9px] text-gray-700">
                                {languages.map((lang) => (
                                    <li key={lang.id} className="flex justify-between">
                                        <span className="font-medium">{lang.name}</span>
                                        <span className="text-gray-500">{lang.proficiency}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Certifications Section */}
                    {certifications.length > 0 && (
                        <div>
                            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 border-b border-gray-300 pb-1">
                                Certifications
                            </h2>
                            <div className="space-y-2">
                                {certifications.map((cert) => (
                                    <div key={cert.id} className="text-[9px]">
                                        <p className="font-semibold text-gray-800">{cert.name}</p>
                                        <p className="text-gray-600">{cert.issuingOrganization}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column */}
                <div className="flex-1 space-y-5">
                    {/* Work Experience Section */}
                    {workExperience.length > 0 && (
                        <div>
                            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 border-b border-gray-300 pb-1">
                                Professional Experience
                            </h2>
                            <div className="space-y-4">
                                {workExperience.map((exp) => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-start mb-1">
                                            <div>
                                                <h3 className="font-bold text-[10px] text-gray-900">
                                                    {exp.jobTitle}
                                                </h3>
                                                <p className="text-[9px] text-gray-600">
                                                    {exp.companyName}{exp.location && ` - ${exp.location}`}
                                                </p>
                                            </div>
                                            <span className="text-[8px] text-gray-500 whitespace-nowrap ml-2">
                                                {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                                            </span>
                                        </div>
                                        {exp.description && (
                                            <p className="text-[9px] text-gray-700 mb-1.5 leading-relaxed">{exp.description}</p>
                                        )}
                                        {exp.bullets.length > 0 && (
                                            <ul className="space-y-0.5 text-[9px] text-gray-700">
                                                {exp.bullets.map((bullet, idx) => (
                                                    <li key={idx} className="flex gap-2">
                                                        <span className="text-gray-400 flex-shrink-0">-</span>
                                                        <span className="flex-1 leading-relaxed">{bullet}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Projects Section */}
                    {projects.length > 0 && (
                        <div>
                            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3 border-b border-gray-300 pb-1">
                                Projects
                            </h2>
                            <div className="space-y-3">
                                {projects.map((proj) => (
                                    <div key={proj.id}>
                                        <div className="flex justify-between items-start mb-0.5">
                                            <h3 className="font-bold text-[10px] text-gray-900">
                                                {proj.title}
                                            </h3>
                                            {proj.startDate && (
                                                <span className="text-[8px] text-gray-500">
                                                    {formatDateRange(proj.startDate, proj.endDate, proj.ongoing)}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-[9px] text-gray-700 mb-1 leading-relaxed">
                                            {proj.description}
                                        </p>
                                        {proj.technologies.length > 0 && (
                                            <div className="flex flex-wrap gap-1">
                                                {proj.technologies.map((tech, idx) => (
                                                    <span key={idx} className="text-[7px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
