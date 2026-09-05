"use client";

import { useResumeStore } from "@/store/resumeStore";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { Mail, Phone, MapPin, Linkedin, Globe, Github } from "lucide-react";

export default function PersonalInfoForm() {
  const currentResume = useResumeStore((s) => s.resumes.find((r) => r.id === s.currentResumeId));
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo);

  const personalInfo = currentResume?.personalInfo;

  if (!personalInfo) return null;

  const handleChange = (field: string, value: string) => {
    updatePersonalInfo({ [field]: value });
  };

  const handlePhotoFile = (f: File | undefined) => {
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => updatePersonalInfo({ photo: rd.result as string } as any);
    rd.readAsDataURL(f);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="flex-1">
        <h2 className="text-lg font-semibold text-white tracking-tight">Personal Information</h2>
        <p className="text-[13px] text-zinc-500 mb-2">
          Basics shown at the top of every template.
        </p>
        </div>
        <label className="shrink-0 w-16 h-16 rounded-full border border-dashed border-zinc-700 hover:border-[#B91C1C]/60 overflow-hidden flex items-center justify-center cursor-pointer bg-zinc-900 text-zinc-500 text-[11px] text-center">
          {(personalInfo as any).photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={(personalInfo as any).photo} alt="photo" className="w-full h-full object-cover" />
          ) : (
            <span className="px-2">Photo</span>
          )}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhotoFile(e.target.files?.[0])} />
        </label>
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

      <div className="border-t border-zinc-800 pt-6 mt-6">
        <h3 className="text-lg font-semibold text-white mb-4">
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

      <div className="border-t border-zinc-800 pt-6 mt-6">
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
