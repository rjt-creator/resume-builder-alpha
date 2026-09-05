import React from "react";
import { Resume } from "@/types/resume";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { formatDateRange } from "@/utils/dateUtils";

interface ResumeElegantProps {
    resume: Resume;
}

export default function ResumeElegant({ resume }: ResumeElegantProps) {
    const { personalInfo, workExperience, education, skills, projects } = resume;

    return (
        <div className="w-full h-full bg-white font-serif text-[10px] leading-tight p-6 relative">
            {/* Decorative corner element */}
            <div className="absolute top-4 right-4 w-12 h-12 opacity-20">
                <svg viewBox="0 0 100 100" className="text-[#C19A6B]">
                    <path
                        d="M50,20 Q60,30 50,40 Q40,30 50,20 M50,40 Q60,50 50,60 Q40,50 50,40 M50,60 Q60,70 50,80 Q40,70 50,60"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    />
                    <circle cx="50" cy="50" r="3" fill="currentColor" />
                </svg>
            </div>

            {/* Header */}
            <div className="text-center mb-6 pb-4 border-b border-[#C19A6B]">
                <h1 className="text-2xl font-bold text-[#8B6F47] mb-2 tracking-wide">
                    {personalInfo.fullName || "Your Name"}
                </h1>
                {personalInfo.professionalTitle && (
                    <p className="text-xs text-gray-600 font-light tracking-wider uppercase mb-3">
                        {personalInfo.professionalTitle}
                    </p>
                )}
                <div className="flex justify-center items-center gap-4 text-[9px] text-gray-600 flex-wrap">
                    {personalInfo.phone && (
                        <div className="flex items-center gap-1.5">
                            <Phone className="w-3 h-3" />
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {personalInfo.email && (
                        <div className="flex items-center gap-1.5">
                            <Mail className="w-3 h-3" />
                            <span>{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-1.5">
                            <MapPin className="w-3 h-3" />
                            <span>{personalInfo.location}</span>
                        </div>
                    )}
                    {personalInfo.linkedIn && (
                        <div className="flex items-center gap-1.5">
                            <Linkedin className="w-3 h-3" />
                            <span>{personalInfo.linkedIn}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Professional Profile */}
            {personalInfo.summary && (
                <div className="mb-5">
                    <h2 className="text-xs font-bold text-[#8B6F47] mb-2.5 uppercase tracking-wide">
                        Professional Profile
                    </h2>
                    <p className="text-[9px] text-gray-700 leading-relaxed text-justify">
                        {personalInfo.summary}
                    </p>
                </div>
            )}

            {/* Professional Experience */}
            {workExperience.length > 0 && (
                <div className="mb-5">
                    <h2 className="text-xs font-bold text-[#8B6F47] mb-2.5 uppercase tracking-wide">
                        Professional Experience
                    </h2>
                    <div className="space-y-3.5">
                        {workExperience.map((exp) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-[10px] text-gray-800">
                                        {exp.jobTitle}
                                    </h3>
                                    <span className="text-[8px] text-gray-500">
                                        {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                                    </span>
                                </div>
                                <p className="text-[9px] text-[#8B6F47] mb-1.5 italic">
                                    {exp.companyName} {exp.location && `- ${exp.location}`}
                                </p>
                                {exp.description && (
                                    <p className="text-[9px] text-gray-700 mb-1 leading-relaxed">{exp.description}</p>
                                )}
                                {exp.bullets.length > 0 && (
                                    <ul className="space-y-0.5 text-[9px] text-gray-700">
                                        {exp.bullets.map((bullet, idx) => (
                                            <li key={idx} className="flex gap-2">
                                                <span className="text-[#C19A6B]">-</span>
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
                    <h2 className="text-xs font-bold text-[#8B6F47] mb-2.5 uppercase tracking-wide">
                        Education
                    </h2>
                    <div className="space-y-2.5">
                        {education.map((edu) => (
                            <div key={edu.id}>
                                <div className="flex justify-between items-baseline">
                                    <div>
                                        <p className="font-semibold text-[10px] text-gray-800">
                                            {edu.degree} in {edu.fieldOfStudy}
                                        </p>
                                        <p className="text-[9px] text-gray-600 italic">{edu.schoolName}</p>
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

            {/* Key Skills */}
            {skills.length > 0 && (
                <div className="mb-5">
                    <h2 className="text-xs font-bold text-[#8B6F47] mb-2.5 uppercase tracking-wide">
                        Key Skills
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                            <span
                                key={skill.id}
                                className="px-2.5 py-1 bg-[#C19A6B]/10 text-[#8B6F47] rounded text-[9px] border border-[#C19A6B]/20"
                            >
                                {skill.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Projects */}
            {projects.length > 0 && (
                <div>
                    <h2 className="text-xs font-bold text-[#8B6F47] mb-2.5 uppercase tracking-wide">
                        Notable Projects
                    </h2>
                    <div className="space-y-2.5">
                        {projects.map((project) => (
                            <div key={project.id}>
                                <h3 className="font-bold text-[10px] text-gray-800 mb-0.5">
                                    {project.title}
                                </h3>
                                <p className="text-[9px] text-gray-700 leading-relaxed">{project.description}</p>
                                {project.technologies.length > 0 && (
                                    <p className="text-[8px] text-[#8B6F47] mt-1">
                                        <span className="font-semibold">Technologies:</span> {project.technologies.join(", ")}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
