"use client";

import { useState } from "react";
import Link from "next/link";
import { useResumeStore } from "@/store/resumeStore";
import { FileText, Plus, Copy, Trash2, Eye, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";

export default function ResumesPage() {
    const { resumes, createResume, duplicateResume, deleteResume, setCurrentResume } = useResumeStore();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newResumeName, setNewResumeName] = useState("");
    const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

    const handleCreateResume = () => {
        if (newResumeName.trim()) {
            createResume(newResumeName);
            setNewResumeName("");
            setShowCreateModal(false);
        }
    };

    const handleDeleteResume = (id: string) => {
        deleteResume(id);
        setDeleteConfirmId(null);
    };

    const handleDuplicate = (id: string) => {
        duplicateResume(id);
    };

    return (
        <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
            {/* Header */}
            <header className="bg-white dark:bg-secondary-800 border-b border-secondary-200 dark:border-secondary-700 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link href="/">
                                <Button variant="ghost" size="sm">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back
                                </Button>
                            </Link>
                            <h1 className="text-h2 font-bold text-secondary-900 dark:text-white">
                                My Resumes
                            </h1>
                        </div>
                        <Button onClick={() => setShowCreateModal(true)} variant="primary">
                            <Plus className="w-4 h-4 mr-2" />
                            New Resume
                        </Button>
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {resumes.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 bg-secondary-200 dark:bg-secondary-700 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FileText className="w-10 h-10 text-secondary-400 dark:text-secondary-500" />
                        </div>
                        <h2 className="text-h2 font-semibold text-secondary-900 dark:text-white mb-2">
                            No resumes yet
                        </h2>
                        <p className="text-body text-secondary-600 dark:text-secondary-400 mb-6">
                            Create your first resume to get started
                        </p>
                        <Button onClick={() => setShowCreateModal(true)} variant="primary">
                            <Plus className="w-4 h-4 mr-2" />
                            Create Resume
                        </Button>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {resumes.map((resume) => (
                            <div
                                key={resume.id}
                                className="group bg-white dark:bg-secondary-800 rounded-xl border border-secondary-200 dark:border-secondary-700 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden"
                            >
                                {/* Preview */}
                                <div className="aspect-[8.5/11] bg-gradient-to-br from-secondary-100 to-secondary-200 dark:from-secondary-700 dark:to-secondary-800 flex items-center justify-center relative">
                                    <FileText className="w-16 h-16 text-secondary-400 dark:text-secondary-500" />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <Link href={`/editor?id=${resume.id}`}>
                                            <Button
                                                variant="primary"
                                                size="sm"
                                                onClick={() => setCurrentResume(resume.id)}
                                            >
                                                <Eye className="w-4 h-4 mr-2" />
                                                Open
                                            </Button>
                                        </Link>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="p-4 border-t border-secondary-200 dark:border-secondary-700">
                                    <h3 className="font-semibold text-secondary-900 dark:text-white mb-1 truncate">
                                        {resume.name}
                                    </h3>
                                    <p className="text-small text-secondary-600 dark:text-secondary-400 mb-3">
                                        Updated {format(new Date(resume.updatedAt), "MMM d, yyyy")}
                                    </p>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2">
                                        <Link href={`/editor?id=${resume.id}`} className="flex-1">
                                            <Button
                                                variant="secondary"
                                                size="sm"
                                                className="w-full"
                                                onClick={() => setCurrentResume(resume.id)}
                                            >
                                                Edit
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDuplicate(resume.id)}
                                            title="Duplicate"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setDeleteConfirmId(resume.id)}
                                            title="Delete"
                                            className="text-error-600 hover:bg-error-50"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Create Resume Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Create New Resume"
                size="sm"
            >
                <div className="space-y-4">
                    <Input
                        label="Resume Name"
                        placeholder="e.g., Software Engineer Resume"
                        value={newResumeName}
                        onChange={(e) => setNewResumeName(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleCreateResume()}
                        autoFocus
                    />
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={() => setShowCreateModal(false)}>
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleCreateResume}
                            disabled={!newResumeName.trim()}
                        >
                            Create
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={deleteConfirmId !== null}
                onClose={() => setDeleteConfirmId(null)}
                title="Delete Resume?"
                size="sm"
            >
                <div className="space-y-4">
                    <p className="text-body text-secondary-600 dark:text-secondary-300">
                        Are you sure you want to delete this resume? This action cannot be undone.
                    </p>
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={() => deleteConfirmId && handleDeleteResume(deleteConfirmId)}
                            className="bg-error-600 hover:bg-error-700"
                        >
                            Delete
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
