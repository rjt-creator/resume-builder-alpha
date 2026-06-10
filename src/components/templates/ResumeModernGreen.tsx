import React from "react";
import { Resume } from "@/types/resume";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";
import { formatDateRange } from "@/utils/dateUtils";

interface ResumeModernGreenProps {
    resume: Resume;
}

export default function ResumeModernGreen({ resume }: ResumeModernGreenProps) {
    const { personalInfo, workExperience, education, skills, certifications, projects } = resume;

    return (
        <div className="w-full h-full bg-white font-sans text-[10px] leading-tight">
            <div className="flex h-full">
                {/* Left Sidebar - Teal/Green */}
                <div className="w-[35%] bg-[#0f766e] text-white p-6 flex flex-col">
                    {/* Contact Section */}
                    <div className="mb-6">
                        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4">
                            Contact
                        </h2>
                        <div className="space-y-2.5 text-[9px]">
                            {personalInfo.phone && (
                                <div className="flex items-start gap-2">
                                    <Phone className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span className="break-all">{personalInfo.phone}</span>
                                </div>
                            )}
                            {personalInfo.email && (
                                <div className="flex items-start gap-2">
                                    <Mail className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span className="break-all">{personalInfo.email}</span>
                                </div>
                            )}
                            {personalInfo.location && (
                                <div className="flex items-start gap-2">
                                    <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span>{personalInfo.location}</span>
                                </div>
                            )}
                            {personalInfo.linkedIn && (
                                <div className="flex items-start gap-2">
                                    <Linkedin className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span className="break-all">{personalInfo.linkedIn}</span>
                                </div>
                            )}
                            {personalInfo.portfolio && (
                                <div className="flex items-start gap-2">
                                    <Globe className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span className="break-all">{personalInfo.portfolio}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Education Section */}
                    {education.length > 0 && (
                        <div className="mb-6">
                        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4">
                            Education
                        </h2>
                            <div className="space-y-3">
                                {education.map((edu) => (
                                    <div key={edu.id} className="text-[9px]">
                                        <p className="font-semibold text-[10px] mb-1">{edu.degree}</p>
                                        <p className="mb-0.5">{edu.schoolName}</p>
                                        <p className="text-white/90">{edu.fieldOfStudy}</p>
                                        <p className="text-white/80 mt-1">
                                            {formatDateRange(edu.startDate, edu.endDate, edu.currentlyStudying)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Skills Section */}
                    {skills.length > 0 && (
                        <div className="mb-6">
                        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4">
                            Skills
                        </h2>
                            <div className="flex flex-wrap gap-1.5">
                                {skills.map((skill) => (
                                    <span
                                        key={skill.id}
                                        className="px-2 py-0.5 bg-white/20 rounded-full text-[8px] font-medium"
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Certifications */}
                    {certifications.length > 0 && (
                        <div>
                        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4">
                            Certifications
                        </h2>
                            <div className="space-y-2 text-[9px]">
                                {certifications.map((cert) => (
                                    <div key={cert.id}>
                                        <p className="font-semibold">{cert.name}</p>
                                        <p className="text-white/80">{cert.issuingOrganization}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Content Area */}
                <div className="flex-1 p-6 bg-slate-50">
                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="text-2xl font-display font-bold text-[#0f766e] mb-1 uppercase tracking-wide">
                            {personalInfo.fullName || "Your Name"}
                        </h1>
                        <p className="text-sm text-gray-600 font-semibold uppercase tracking-widest">
                            {personalInfo.professionalTitle || "Professional Title"}
                        </p>
                    </div>

                    {/* Literacy/Summary Section */}
                    {personalInfo.summary && (
                        <div className="mb-6">
                            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3 text-[#0f766e] border-b border-[#0f766e] pb-1">
                                Summary
                            </h2>
                            <p className="text-[9px] text-gray-700 leading-relaxed">
                                {personalInfo.summary}
                            </p>
                        </div>
                    )}

                    {/* Work Experience Section */}
                    {workExperience.length > 0 && (
                        <div className="mb-6">
                            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3 text-[#0f766e] border-b border-[#0f766e] pb-1">
                                Work Experience
                            </h2>
                            <div className="space-y-4">
                                {workExperience.map((exp) => (
                                    <div key={exp.id}>
                                        <div className="mb-1">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-bold text-[10px] text-gray-800">
                                                    {exp.jobTitle}
                                                </h3>
                                                <span className="text-[8px] text-gray-500">
                                                    {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                                                </span>
                                            </div>
                                            <p className="text-[9px] text-[#0f766e] font-medium">
                                                {exp.companyName}
                                            </p>
                                        </div>
                                        {exp.description && (
                                            <p className="text-[9px] text-gray-700 mb-1.5">{exp.description}</p>
                                        )}
                                        {exp.bullets.length > 0 && (
                                            <ul className="list-disc list-inside space-y-0.5 text-[9px] text-gray-700 ml-2">
                                                {exp.bullets.map((bullet, idx) => (
                                                    <li key={idx}>{bullet}</li>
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
                            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3 text-[#0f766e] border-b border-[#0f766e] pb-1">
                                Projects
                            </h2>
                            <div className="space-y-3">
                                {projects.map((project) => (
                                    <div key={project.id}>
                                        <h3 className="font-bold text-[10px] text-gray-800 mb-0.5">
                                            {project.title}
                                        </h3>
                                        <p className="text-[9px] text-gray-700 mb-1">{project.description}</p>
                                        {project.technologies.length > 0 && (
                                            <div className="flex flex-wrap gap-1">
                                                {project.technologies.map((tech, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-1.5 py-0.5 bg-[#0f766e]/10 text-[#0f766e] rounded text-[8px]"
                                                    >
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
