import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Resume, WorkExperience, Education, Skill, Certification, Project, Language, PersonalInfo } from "@/types/resume";
import { ThemeSettings, DEFAULT_THEME } from "@/types/theme";
import { resolveTheme, LAYOUT_KEYS } from "@/components/templates/registry";

interface ResumeState {
    resumes: Resume[];
    currentResumeId: string | null;
    history: Resume[][];
    historyIndex: number;

    // Actions
    createResume: (name: string) => void;
    deleteResume: (id: string) => void;
    duplicateResume: (id: string) => void;
    setCurrentResume: (id: string) => void;
    updatePersonalInfo: (info: Partial<PersonalInfo>) => void;

    // Work Experience
    addWorkExperience: (experience: Omit<WorkExperience, "id">) => void;
    updateWorkExperience: (id: string, experience: Partial<WorkExperience>) => void;
    deleteWorkExperience: (id: string) => void;
    duplicateWorkExperience: (id: string) => void;

    // Education
    addEducation: (education: Omit<Education, "id">) => void;
    updateEducation: (id: string, education: Partial<Education>) => void;
    deleteEducation: (id: string) => void;

    // Skills
    addSkill: (skill: Omit<Skill, "id">) => void;
    updateSkill: (id: string, skill: Partial<Skill>) => void;
    deleteSkill: (id: string) => void;

    // Certifications
    addCertification: (cert: Omit<Certification, "id">) => void;
    updateCertification: (id: string, cert: Partial<Certification>) => void;
    deleteCertification: (id: string) => void;

    // Projects
    addProject: (project: Omit<Project, "id">) => void;
    updateProject: (id: string, project: Partial<Project>) => void;
    deleteProject: (id: string) => void;

    // Languages
    addLanguage: (language: Omit<Language, "id">) => void;
    updateLanguage: (id: string, language: Partial<Language>) => void;
    deleteLanguage: (id: string) => void;

    // Template & Styling
    updateTemplate: (templateId: string) => void;
    updateColorScheme: (colorScheme: string) => void;
    updateFontPair: (fontPair: string) => void;
    updateTheme: (patch: Partial<ThemeSettings>) => void;
    reorderSections: (order: string[]) => void;

    // Undo/Redo
    undo: () => void;
    redo: () => void;
    canUndo: () => boolean;
    canRedo: () => boolean;
}

const generateId = () => Math.random().toString(36).substring(2, 11);

const createDefaultResume = (name: string): Resume => ({
    id: generateId(),
    name,
    personalInfo: {
        fullName: "",
        professionalTitle: "",
        email: "",
        phone: "",
        location: "",
        summary: "",
    },
    workExperience: [],
    education: [],
    skills: [],
    certifications: [],
    projects: [],
    languages: [],
    templateId: "classic-clear",
    colorScheme: "blue",
    fontPair: "inter-lato",
    theme: { ...DEFAULT_THEME },
    createdAt: new Date(),
    updatedAt: new Date(),
});

export const useResumeStore = create<ResumeState>()(
    persist(
        (set, get) => ({
            resumes: [createDefaultResume("My Resume")],
            currentResumeId: null,
            history: [],
            historyIndex: -1,

            createResume: (name) => {
                const newResume = createDefaultResume(name);
                set((state) => ({
                    resumes: [...state.resumes, newResume],
                    currentResumeId: newResume.id,
                }));
            },

            deleteResume: (id) => {
                set((state) => {
                    const newResumes = state.resumes.filter((r) => r.id !== id);
                    const newCurrentId = state.currentResumeId === id
                        ? (newResumes[0]?.id || null)
                        : state.currentResumeId;
                    return {
                        resumes: newResumes,
                        currentResumeId: newCurrentId,
                    };
                });
            },

            duplicateResume: (id) => {
                set((state) => {
                    const resume = state.resumes.find((r) => r.id === id);
                    if (!resume) return state;

                    const duplicated: Resume = {
                        ...resume,
                        id: generateId(),
                        name: `${resume.name} (Copy)`,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    };

                    return {
                        resumes: [...state.resumes, duplicated],
                        currentResumeId: duplicated.id,
                    };
                });
            },

            setCurrentResume: (id) => set({ currentResumeId: id }),

            updatePersonalInfo: (info) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                personalInfo: { ...resume.personalInfo, ...info },
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            // Work Experience
            addWorkExperience: (experience) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                workExperience: [
                                    ...resume.workExperience,
                                    { ...experience, id: generateId() },
                                ],
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            updateWorkExperience: (id, experience) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                workExperience: resume.workExperience.map((exp) =>
                                    exp.id === id ? { ...exp, ...experience } : exp
                                ),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            deleteWorkExperience: (id) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                workExperience: resume.workExperience.filter((exp) => exp.id !== id),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            duplicateWorkExperience: (id) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) => {
                        if (resume.id === state.currentResumeId) {
                            const exp = resume.workExperience.find((e) => e.id === id);
                            if (!exp) return resume;

                            return {
                                ...resume,
                                workExperience: [
                                    ...resume.workExperience,
                                    { ...exp, id: generateId() },
                                ],
                                updatedAt: new Date(),
                            };
                        }
                        return resume;
                    });
                    return { resumes };
                });
            },

            // Education
            addEducation: (education) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                education: [...resume.education, { ...education, id: generateId() }],
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            updateEducation: (id, education) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                education: resume.education.map((edu) =>
                                    edu.id === id ? { ...edu, ...education } : edu
                                ),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            deleteEducation: (id) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                education: resume.education.filter((edu) => edu.id !== id),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            // Skills
            addSkill: (skill) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                skills: [...resume.skills, { ...skill, id: generateId() }],
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            updateSkill: (id, skill) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                skills: resume.skills.map((s) => (s.id === id ? { ...s, ...skill } : s)),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            deleteSkill: (id) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                skills: resume.skills.filter((s) => s.id !== id),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            // Certifications
            addCertification: (cert) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                certifications: [...resume.certifications, { ...cert, id: generateId() }],
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            updateCertification: (id, cert) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                certifications: resume.certifications.map((c) =>
                                    c.id === id ? { ...c, ...cert } : c
                                ),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            deleteCertification: (id) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                certifications: resume.certifications.filter((c) => c.id !== id),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            // Projects
            addProject: (project) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                projects: [...resume.projects, { ...project, id: generateId() }],
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            updateProject: (id, project) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                projects: resume.projects.map((p) =>
                                    p.id === id ? { ...p, ...project } : p
                                ),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            deleteProject: (id) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                projects: resume.projects.filter((p) => p.id !== id),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            // Languages
            addLanguage: (language) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                languages: [...resume.languages, { ...language, id: generateId() }],
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            updateLanguage: (id, language) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                languages: resume.languages.map((l) =>
                                    l.id === id ? { ...l, ...language } : l
                                ),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            deleteLanguage: (id) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? {
                                ...resume,
                                languages: resume.languages.filter((l) => l.id !== id),
                                updatedAt: new Date(),
                            }
                            : resume
                    );
                    return { resumes };
                });
            },

            // Template & Styling
            updateTemplate: (templateId) => {
                const base = resolveTheme(templateId);
                set((state) => {
                    const resumes = state.resumes.map((resume) => {
                        if (resume.id !== state.currentResumeId) return resume;
                        // Replace layout keys wholesale so new template's layout always wins;
                        // preserve only user-level font/spacing/margin tweaks.
                        const prev = resume.theme ?? DEFAULT_THEME;
                        const next: ThemeSettings = { ...prev };
                        for (const k of LAYOUT_KEYS) {
                            (next as any)[k] = (base as any)[k];
                        }
                        return { ...resume, templateId, theme: next, updatedAt: new Date() };
                    });
                    return { resumes };
                });
            },

            updateColorScheme: (colorScheme) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? { ...resume, colorScheme, updatedAt: new Date() }
                            : resume
                    );
                    return { resumes };
                });
            },

            updateFontPair: (fontPair) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? { ...resume, fontPair, updatedAt: new Date() }
                            : resume
                    );
                    return { resumes };
                });
            },

            updateTheme: (patch) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? { ...resume, theme: { ...(resume.theme ?? DEFAULT_THEME), ...patch }, updatedAt: new Date() }
                            : resume
                    );
                    return { resumes };
                });
            },

            reorderSections: (order) => {
                set((state) => {
                    const resumes = state.resumes.map((resume) =>
                        resume.id === state.currentResumeId
                            ? { ...resume, theme: { ...(resume.theme ?? DEFAULT_THEME), sectionOrder: order }, updatedAt: new Date() }
                            : resume
                    );
                    return { resumes };
                });
            },

            // Undo/Redo
            undo: () => {
                set((state) => {
                    if (state.historyIndex > 0) {
                        return {
                            resumes: state.history[state.historyIndex - 1],
                            historyIndex: state.historyIndex - 1,
                        };
                    }
                    return state;
                });
            },

            redo: () => {
                set((state) => {
                    if (state.historyIndex < state.history.length - 1) {
                        return {
                            resumes: state.history[state.historyIndex + 1],
                            historyIndex: state.historyIndex + 1,
                        };
                    }
                    return state;
                });
            },

            canUndo: () => get().historyIndex > 0,
            canRedo: () => get().historyIndex < get().history.length - 1,
        }),
        {
            name: "resume-storage",
            version: 2,
            storage: createJSONStorage(() => localStorage),
            migrate: (persisted: any, version: number) => {
                if (version < 2 && persisted?.resumes) {
                    // Drop stale themes so layouts re-resolve from templateId
                    persisted.resumes = persisted.resumes.map((r: any) => ({
                        ...r,
                        theme: { ...DEFAULT_THEME, ...resolveTheme(r.templateId ?? "classic-clear") },
                    }));
                }
                return persisted;
            },
        }
    )
);

// Auto-save hook
export const useAutoSave = () => {
    const resumes = useResumeStore((state) => state.resumes);

    // Auto-save every 30 seconds
    // Note: In a real implementation, this would use useEffect
    // For now, it's just a placeholder
};
