import React from "react";
import { Resume } from "@/types/resume";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";
import { formatDateRange } from "@/utils/dateUtils";

interface ResumeBlueBarProps {
    resume: Resume;
}

export default function ResumeBlueBar({ resume }: ResumeBlueBarProps) {
    const { personalInfo, workExperience, education, skills, projects } = resume;

    return (
        <div className="w-full h-full bg-white font-sans text-[10px] leading-tight flex">
            {/* Blue vertical bar */}
            <div className="w-2 bg-[#0ea5e9] flex-shrink-0"></div>

            {/* Main content */}
            <div className="flex-1 p-6">
                {/* Header */}
                <div className="mb-5 pb-3 border-b-2 border-gray-300">
                        <h1 className="text-2xl font-display font-bold text-gray-900 mb-1 tracking-wide">
                            {personalInfo.fullName || "YOUR NAME"}
                        </h1>
                    <p className="text-sm text-[#0ea5e9] font-medium">
                        {personalInfo.professionalTitle || "Professional Title"}
                    </p>
                </div>

                {/* Contact Info */}
                <div className="mb-5">
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[9px] text-gray-600">
                        {personalInfo.phone && (
                            <div className="flex items-center gap-1.5">
                                <Phone className="w-3 h-3 text-[#0ea5e9]" />
                                <span>{personalInfo.phone}</span>
                            </div>
                        )}
                        {personalInfo.email && (
                            <div className="flex items-center gap-1.5">
                                <Mail className="w-3 h-3 text-[#0ea5e9]" />
                                <span>{personalInfo.email}</span>
                            </div>
                        )}
                        {personalInfo.location && (
                            <div className="flex items-center gap-1.5">
                                <MapPin className="w-3 h-3 text-[#0ea5e9]" />
                                <span>{personalInfo.location}</span>
                            </div>
                        )}
                        {personalInfo.linkedIn && (
                            <div className="flex items-center gap-1.5">
                                <Linkedin className="w-3 h-3 text-[#0ea5e9]" />
                                <span>{personalInfo.linkedIn}</span>
                            </div>
                        )}
                        {personalInfo.portfolio && (
                            <div className="flex items-center gap-1.5">
                                <Globe className="w-3 h-3 text-[#0ea5e9]" />
                                <span>{personalInfo.portfolio}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Professional Summary */}
                {personalInfo.summary && (
                    <div className="mb-5">
                        <h2 className="text-xs font-bold text-[#0ea5e9] mb-2 uppercase tracking-wide flex items-center gap-2">
                            <div className="h-0.5 w-6 bg-[#0ea5e9]"></div>
                            Professional Summary
                        </h2>
                        <p className="text-[9px] text-gray-700 leading-relaxed">
                            {personalInfo.summary}
                        </p>
                    </div>
                )}

                {/* Work Experience */}
                {workExperience.length > 0 && (
                    <div className="mb-5">
                        <h2 className="text-xs font-bold text-[#0ea5e9] mb-3 uppercase tracking-wide flex items-center gap-2">
                            <div className="h-0.5 w-6 bg-[#0ea5e9]"></div>
                            Work Experience
                        </h2>
                        <div className="space-y-3.5">
                            {workExperience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-[10px] text-gray-900">
                                            {exp.jobTitle}
                                        </h3>
                                        <span className="text-[8px] text-gray-500">
                                            {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                                        </span>
                                    </div>
                                    <p className="text-[9px] text-gray-600 mb-1">
                                        <span className="font-semibold">{exp.companyName}</span>
                                        {exp.location && ` - ${exp.location}`}
                                    </p>
                                    {exp.description && (
                                        <p className="text-[9px] text-gray-700 mb-1.5 leading-relaxed">{exp.description}</p>
                                    )}
                                    {exp.bullets.length > 0 && (
                                        <ul className="space-y-0.5 text-[9px] text-gray-700">
                                            {exp.bullets.map((bullet, idx) => (
                                                <li key={idx} className="flex gap-2">
                                                    <span className="text-[#0ea5e9] font-bold">-</span>
                                                    <span className="flex-1">{bullet}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Education */}
                {education.length > 0 && (
                    <div className="mb-5">
                        <h2 className="text-xs font-bold text-[#0ea5e9] mb-3 uppercase tracking-wide flex items-center gap-2">
                            <div className="h-0.5 w-6 bg-[#0ea5e9]"></div>
                            Education
                        </h2>
                        <div className="space-y-2.5">
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-baseline">
                                        <div>
                                            <p className="font-semibold text-[10px] text-gray-900">
                                                {edu.degree} - {edu.fieldOfStudy}
                                            </p>
                                            <p className="text-[9px] text-gray-600">{edu.schoolName}</p>
                                        </div>
                                        <span className="text-[8px] text-gray-500">
                                            {formatDateRange(edu.startDate, edu.endDate, edu.currentlyStudying)}
                                        </span>
                                    </div>
                                    {edu.showGpa && edu.gpa && (
                                        <p className="text-[9px] text-gray-600 mt-0.5">GPA: {edu.gpa}/{edu.gpaScale || 4.0}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Skills */}
                {skills.length > 0 && (
                    <div className="mb-5">
                        <h2 className="text-xs font-bold text-[#0ea5e9] mb-3 uppercase tracking-wide flex items-center gap-2">
                            <div className="h-0.5 w-6 bg-[#0ea5e9]"></div>
                            Skills
                        </h2>
                        <div className="grid grid-cols-3 gap-2">
                            {skills.map((skill) => (
                                <div key={skill.id} className="text-[9px] text-gray-700">
                                    - {skill.name}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Projects */}
                {projects.length > 0 && (
                    <div>
                        <h2 className="text-xs font-bold text-[#0ea5e9] mb-3 uppercase tracking-wide flex items-center gap-2">
                            <div className="h-0.5 w-6 bg-[#0ea5e9]"></div>
                            Projects
                        </h2>
                        <div className="space-y-2.5">
                            {projects.map((project) => (
                                <div key={project.id}>
                                    <h3 className="font-bold text-[10px] text-gray-900 mb-0.5">
                                        {project.title}
                                    </h3>
                                    <p className="text-[9px] text-gray-700 leading-relaxed mb-1">{project.description}</p>
                                    {project.technologies.length > 0 && (
                                        <p className="text-[8px] text-gray-600">
                                            <span className="font-semibold text-[#0ea5e9]">Tech Stack:</span>{" "}
                                            {project.technologies.join(", ")}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
