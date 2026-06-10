"use client";

import { useResumeStore } from "@/store/resumeStore";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { Plus, Trash2, ExternalLink, Github } from "lucide-react";

export default function ProjectsForm() {
    const resumes = useResumeStore((state) => state.resumes);
    const currentResumeId = useResumeStore((state) => state.currentResumeId);
    const addProject = useResumeStore((state) => state.addProject);
    const updateProject = useResumeStore((state) => state.updateProject);
    const deleteProject = useResumeStore((state) => state.deleteProject);

    const currentResume = resumes.find((r) => r.id === currentResumeId);
    const projects = currentResume?.projects || [];

    const handleAddProject = () => {
        addProject({
            title: "",
            description: "",
            technologies: [],
            startDate: new Date(),
            ongoing: false,
        });
    };

    const handleUpdateProject = (id: string, field: string, value: any) => {
        updateProject(id, { [field]: value });
    };

    const handleUpdateTechnologies = (id: string, value: string) => {
        const technologies = value.split(",").map((tech) => tech.trim()).filter(Boolean);
        updateProject(id, { technologies });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="section-heading">Projects</h2>
                    <p className="text-small text-secondary-600 dark:text-secondary-400">
                        Showcase your portfolio projects, side projects, or significant work
                    </p>
                </div>
                <Button onClick={handleAddProject} variant="primary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Project
                </Button>
            </div>

            {projects.length === 0 ? (
                <div className="text-center py-12 bg-secondary-50 dark:bg-secondary-900 rounded-lg border-2 border-dashed border-secondary-300 dark:border-secondary-700">
                    <p className="text-secondary-600 dark:text-secondary-400 mb-4">No projects added yet</p>
                    <Button onClick={handleAddProject} variant="outline">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Your First Project
                    </Button>
                </div>
            ) : (
                <div className="space-y-6">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="border border-secondary-200 dark:border-secondary-700 rounded-lg p-6 bg-secondary-50/50 dark:bg-secondary-800/50"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="font-semibold text-secondary-900 dark:text-white">
                                    {project.title || "Project Title"}
                                </h3>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => deleteProject(project.id)}
                                    title="Delete"
                                    className="text-error-600 hover:bg-error-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>

                            <div className="space-y-4">
                                <Input
                                    label="Project Title"
                                    placeholder="E-commerce Platform"
                                    value={project.title}
                                    onChange={(e) => handleUpdateProject(project.id, "title", e.target.value)}
                                    required
                                />

                                <Textarea
                                    label="Description"
                                    placeholder="Built a full-stack e-commerce platform handling 10k+ daily users..."
                                    value={project.description}
                                    onChange={(e) => handleUpdateProject(project.id, "description", e.target.value)}
                                    required
                                    rows={3}
                                    autoResize
                                    maxCount={300}
                                />

                                <Input
                                    label="Technologies Used"
                                    placeholder="React, Node.js, MongoDB, AWS"
                                    value={project.technologies.join(", ")}
                                    onChange={(e) => handleUpdateTechnologies(project.id, e.target.value)}
                                    helperText="Comma-separated list"
                                />

                                <div className="grid md:grid-cols-2 gap-4">
                                    <Input
                                        label="Start Date"
                                        type="month"
                                        value={
                                            project.startDate
                                                ? new Date(project.startDate).toISOString().substring(0, 7)
                                                : ""
                                        }
                                        onChange={(e) =>
                                            handleUpdateProject(project.id, "startDate", new Date(e.target.value))
                                        }
                                    />
                                    <Input
                                        label="End Date"
                                        type="month"
                                        value={
                                            project.endDate
                                                ? new Date(project.endDate).toISOString().substring(0, 7)
                                                : ""
                                        }
                                        onChange={(e) =>
                                            handleUpdateProject(project.id, "endDate", new Date(e.target.value))
                                        }
                                        disabled={project.ongoing}
                                    />
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id={`ongoing-${project.id}`}
                                        checked={project.ongoing}
                                        onChange={(e) => handleUpdateProject(project.id, "ongoing", e.target.checked)}
                                        className="w-4 h-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                                    />
                                    <label
                                        htmlFor={`ongoing-${project.id}`}
                                        className="text-sm text-secondary-700 dark:text-secondary-300"
                                    >
                                        This project is ongoing
                                    </label>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <Input
                                        label="Project URL (Optional)"
                                        type="url"
                                        placeholder="https://myproject.com"
                                        value={project.projectUrl || ""}
                                        onChange={(e) => handleUpdateProject(project.id, "projectUrl", e.target.value)}
                                    />
                                    <Input
                                        label="GitHub Repository (Optional)"
                                        type="url"
                                        placeholder="https://github.com/username/project"
                                        value={project.githubUrl || ""}
                                        onChange={(e) => handleUpdateProject(project.id, "githubUrl", e.target.value)}
                                    />
                                </div>

                                {project.technologies.length > 0 && (
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {project.technologies.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 text-tiny bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {(project.projectUrl || project.githubUrl) && (
                                    <div className="flex gap-3 pt-2">
                                        {project.projectUrl && (
                                            <a
                                                href={project.projectUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                                Live Demo
                                            </a>
                                        )}
                                        {project.githubUrl && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400"
                                            >
                                                <Github className="w-4 h-4" />
                                                View Code
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
