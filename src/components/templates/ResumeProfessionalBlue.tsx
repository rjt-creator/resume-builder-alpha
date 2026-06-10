import React from "react";
import { Resume } from "@/types/resume";
import { Mail, Phone, MapPin, Linkedin, Globe, Github } from "lucide-react";
import { formatDateRange } from "@/utils/dateUtils";

interface ResumeProfessionalBlueProps {
    resume: Resume;
}

export default function ResumeProfessionalBlue({ resume }: ResumeProfessionalBlueProps) {
    const { personalInfo, workExperience, education, skills, languages } = resume;

    return (
        <div className="w-full h-full bg-white font-sans text-[10px] leading-tight">
            <div className="flex h-full">
                {/* Left Sidebar - Dark Blue */}
                <div className="w-[35%] bg-[#0f172a] text-white p-6 flex flex-col">
                    {/* Contact Section */}
                    <div className="mb-6">
                        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 pb-2 border-b border-white/20">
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
                            {personalInfo.github && (
                                <div className="flex items-start gap-2">
                                    <Github className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span className="break-all">{personalInfo.github}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Education Section */}
                    {education.length > 0 && (
                        <div className="mb-6">
                        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 pb-2 border-b border-white/20">
                            Education
                        </h2>
                            <div className="space-y-3">
                                {education.map((edu) => (
                                    <div key={edu.id} className="text-[9px]">
                                        <p className="font-semibold text-[10px] mb-1">{edu.degree}</p>
                                        <p className="mb-0.5">{edu.schoolName}</p>
                                        <p className="text-white/80">{edu.fieldOfStudy}</p>
                                        <p className="text-white/70 mt-1">
                                            {formatDateRange(edu.startDate, edu.endDate, edu.currentlyStudying)}
                                        </p>
                                        {edu.showGpa && edu.gpa && (
                                            <p className="text-white/80 mt-0.5">GPA: {edu.gpa}/{edu.gpaScale || 4.0}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Skills Section */}
                    {skills.length > 0 && (
                        <div className="mb-6">
                        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 pb-2 border-b border-white/20">
                            Skills
                        </h2>
                            <div className="space-y-1 text-[9px]">
                                {skills.map((skill) => (
                                    <div key={skill.id} className="flex items-center justify-between">
                                        <span>{skill.name}</span>
                                        <div className="flex gap-0.5 ml-2">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <div
                                                    key={i}
                                                    className={`w-1.5 h-1.5 rounded-full ${i < (skill.proficiency === "Expert" ? 5 :
                                                            skill.proficiency === "Advanced" ? 4 :
                                                                skill.proficiency === "Intermediate" ? 3 : 2)
                                                            ? "bg-white"
                                                            : "bg-white/30"
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Languages Section */}
                    {languages.length > 0 && (
                        <div>
                        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 pb-2 border-b border-white/20">
                            Languages
                        </h2>
                            <div className="space-y-1 text-[9px]">
                                {languages.map((lang) => (
                                    <div key={lang.id} className="flex items-center justify-between">
                                        <span>{lang.name}</span>
                                        <span className="text-white/70 text-[8px]">{lang.proficiency}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Content Area */}
                <div className="flex-1 p-6">
                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="text-2xl font-display font-bold text-[#0f172a] mb-1 uppercase tracking-wide">
                            {personalInfo.fullName || "Your Name"}
                        </h1>
                        <p className="text-sm text-[#1e3a8a] font-semibold uppercase tracking-widest">
                            {personalInfo.professionalTitle || "Professional Title"}
                        </p>
                    </div>

                    {/* Profile/Summary Section */}
                    {personalInfo.summary && (
                        <div className="mb-6">
                            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3 pb-2 border-b border-[#0ea5e9] text-[#0ea5e9]">
                                Profile
                            </h2>
                            <p className="text-[9px] text-gray-700 leading-relaxed">
                                {personalInfo.summary}
                            </p>
                        </div>
                    )}

                    {/* Work Experience Section */}
                    {workExperience.length > 0 && (
                        <div className="mb-6">
                            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-3 pb-2 border-b border-[#0ea5e9] text-[#0ea5e9]">
                                Work Experience
                            </h2>
                            <div className="space-y-4">
                                {workExperience.map((exp) => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-start mb-1">
                                            <div className="flex-1">
                                                <h3 className="font-bold text-[10px] text-[#2C3E50]">
                                                    {exp.jobTitle}
                                                </h3>
                                                <p className="text-[9px] text-gray-600 italic">
                                                    {exp.companyName} {exp.location && `- ${exp.location}`}
                                                </p>
                                            </div>
                                            <div className="text-[8px] text-gray-500 text-right ml-2">
                                                {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}
                                            </div>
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
                </div>
            </div>
        </div>
    );
}
