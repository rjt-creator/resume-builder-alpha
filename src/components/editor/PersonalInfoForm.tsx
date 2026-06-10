"use client";

import { useResumeStore } from "@/store/resumeStore";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { Mail, Phone, MapPin, Linkedin, Globe, Github } from "lucide-react";

export default function PersonalInfoForm() {
    const resumes = useResumeStore((state) => state.resumes);
    const currentResumeId = useResumeStore((state) => state.currentResumeId);
    const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);

    const currentResume = resumes.find((r) => r.id === currentResumeId);
    const personalInfo = currentResume?.personalInfo;

    if (!personalInfo) return null;

    const handleChange = (field: string, value: string) => {
        updatePersonalInfo({ [field]: value });
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="section-heading">Personal Information</h2>
                <p className="text-small text-secondary-600 dark:text-secondary-400 mb-6">
                    Let us start with the basics. This information will appear at the top of your resume.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                <Input
                    label="Full Name"
                    placeholder="John Doe"
                    value={personalInfo.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    required
                />
                <Input
                    label="Professional Title"
                    placeholder="Senior Software Engineer"
                    value={personalInfo.professionalTitle}
                    onChange={(e) => handleChange("professionalTitle", e.target.value)}
                    required
                    helperText="Your current or desired job title"
                />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                <Input
                    label="Email Address"
                    type="email"
                    placeholder="john.doe@example.com"
                    value={personalInfo.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                />
                <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={personalInfo.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    required
                />
            </div>

            <Input
                label="Location"
                placeholder="San Francisco, CA"
                value={personalInfo.location}
                onChange={(e) => handleChange("location", e.target.value)}
                required
                helperText="City and state/country"
            />

            <div className="border-t border-secondary-200 dark:border-secondary-700 pt-6 mt-6">
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
                    Links & Profiles (Optional)
                </h3>

                <div className="space-y-4">
                    <Input
                        label="LinkedIn Profile"
                        type="url"
                        placeholder="https://linkedin.com/in/johndoe"
                        value={personalInfo.linkedIn || ""}
                        onChange={(e) => handleChange("linkedIn", e.target.value)}
                    />
                    <Input
                        label="Portfolio Website"
                        type="url"
                        placeholder="https://johndoe.com"
                        value={personalInfo.portfolio || ""}
                        onChange={(e) => handleChange("portfolio", e.target.value)}
                    />
                    <Input
                        label="GitHub Profile"
                        type="url"
                        placeholder="https://github.com/johndoe"
                        value={personalInfo.github || ""}
                        onChange={(e) => handleChange("github", e.target.value)}
                    />
                </div>
            </div>

            <div className="border-t border-secondary-200 dark:border-secondary-700 pt-6 mt-6">
                <Textarea
                    label="Professional Tagline"
                    placeholder="Passionate software engineer with 5+ years building scalable web applications"
                    value={personalInfo.summary || ""}
                    onChange={(e) => handleChange("summary", e.target.value)}
                    maxCount={150}
                    helperText="A brief, catchy tagline for your resume header (optional)"
                    rows={2}
                    autoResize
                />
            </div>
        </div>
    );
}
