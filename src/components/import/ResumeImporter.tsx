"use client";

import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, Loader2, AlertCircle, X, Check, Sparkles, FileUp } from "lucide-react";
import Button from "@/components/ui/Button";
import { ParsedResumeData } from "@/utils/aiParser";

interface ResumeImporterProps {
    isOpen: boolean;
    onClose: () => void;
    onImportComplete: (data: ParsedResumeData) => void;
}

export default function ResumeImporter({ isOpen, onClose, onImportComplete }: ResumeImporterProps) {
    const [file, setFile] = useState<File | null>(null);
    const [apiKey, setApiKey] = useState("");
    const [parserMode, setParserMode] = useState<"local" | "ai">("local");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [step, setStep] = useState<"upload" | "processing" | "complete">("upload");
    const [progress, setProgress] = useState(0);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            const selectedFile = acceptedFiles[0];

            // Validate file type
            const extension = selectedFile.name.toLowerCase().split('.').pop();
            if (!['pdf', 'docx', 'txt'].includes(extension || '')) {
                setError('Invalid file type. Please use PDF, DOCX, or TXT files.');
                return;
            }

            // Validate file size
            if (selectedFile.size > 10 * 1024 * 1024) {
                setError('File size exceeds 10MB limit.');
                return;
            }

            setFile(selectedFile);
            setError(null);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
            'text/plain': ['.txt'],
        },
        maxFiles: 1,
    });

    const handleParse = async () => {
        if (!file) return;

        setIsLoading(true);
        setError(null);
        setStep("processing");
        setProgress(0);

        // Simulate progress
        const progressInterval = setInterval(() => {
            setProgress(prev => Math.min(prev + Math.random() * 15, 90));
        }, 500);

        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append("parserMode", parserMode);
            if (parserMode === "ai" && apiKey.trim()) {
                formData.append("apiKey", apiKey.trim());
            }

            const response = await fetch('/api/parse-resume', {
                method: 'POST',
                body: formData,
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to parse resume');
            }

            clearInterval(progressInterval);
            setProgress(100);

            setTimeout(() => {
                setStep("complete");
                onImportComplete(result.data);
            }, 500);
        } catch (err) {
            clearInterval(progressInterval);
            setError(err instanceof Error ? err.message : 'Failed to parse resume');
            setStep("upload");
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setFile(null);
        setApiKey("");
        setParserMode("local");
        setError(null);
        setProgress(0);
        setStep("upload");
    };

    const handleClose = () => {
        handleReset();
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-secondary-900/60 dark:bg-black/70 backdrop-blur-sm animate-fade-in"
                onClick={handleClose}
            />

            {/* Modal */}
            <div className="relative bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-scale-in">
                {/* Decorative gradient bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500" />

                {/* Header */}
                <div className="flex items-center justify-between p-6 pb-4">
                    <div>
                        <h2 className="text-xl font-bold text-secondary-900 dark:text-white flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-primary-500" />
                            Import Resume
                        </h2>
                        <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-1">
                            Upload your existing resume to auto-fill your profile
                        </p>
                    </div>
                    <button
                        onClick={handleClose}
                        className="p-2 hover:bg-secondary-100 dark:hover:bg-secondary-700 rounded-xl transition-colors"
                    >
                        <X className="w-5 h-5 text-secondary-500" />
                    </button>
                </div>

                {/* Progress Steps */}
                <div className="px-6 pb-4">
                    <div className="flex items-center gap-2">
                        {["upload", "processing", "complete"].map((s, i) => (
                            <React.Fragment key={s}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${step === s
                                        ? "bg-primary-500 text-white shadow-lg shadow-primary-500/30"
                                        : ["processing", "complete"].indexOf(step) >= i
                                            ? "bg-success-500 text-white"
                                            : "bg-secondary-200 dark:bg-secondary-700 text-secondary-500"
                                    }`}>
                                    {["processing", "complete"].indexOf(step) > i ? (
                                        <Check className="w-4 h-4" />
                                    ) : (
                                        i + 1
                                    )}
                                </div>
                                {i < 2 && (
                                    <div className={`flex-1 h-1 rounded-full transition-all duration-300 ${["processing", "complete"].indexOf(step) > i
                                            ? "bg-success-500"
                                            : "bg-secondary-200 dark:bg-secondary-700"
                                        }`} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-secondary-500">
                        <span>Upload</span>
                        <span>Processing</span>
                        <span>Complete</span>
                    </div>
                </div>

                {/* Content */}
                <div className="px-6 pb-6">
                    {step === "upload" && (
                        <div className="space-y-4">
                            <div
                                {...getRootProps()}
                                className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 ${isDragActive
                                        ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 scale-[1.02]"
                                        : file
                                            ? "border-success-500 bg-success-50 dark:bg-success-900/20"
                                            : "border-secondary-300 dark:border-secondary-600 hover:border-primary-400 hover:bg-secondary-50 dark:hover:bg-secondary-700/50"
                                    }`}
                            >
                                <input {...getInputProps()} />
                                {file ? (
                                    <>
                                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-success-100 dark:bg-success-900/30 flex items-center justify-center">
                                            <FileText className="w-8 h-8 text-success-600" />
                                        </div>
                                        <p className="text-secondary-800 dark:text-secondary-200 font-semibold mb-1">
                                            {file.name}
                                        </p>
                                        <p className="text-sm text-secondary-500">
                                            {(file.size / 1024).toFixed(1)} KB - Click to change
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50 dark:from-primary-900/30 dark:to-primary-800/30 flex items-center justify-center transition-transform ${isDragActive ? "scale-110" : ""}`}>
                                            <FileUp className="w-8 h-8 text-primary-500" />
                                        </div>
                                        <p className="text-secondary-800 dark:text-secondary-200 font-semibold mb-1">
                                            {isDragActive ? "Drop your resume here..." : "Drag & drop your resume"}
                                        </p>
                                        <p className="text-sm text-secondary-500 dark:text-secondary-400 mb-4">
                                            or click to browse files
                                        </p>
                                        <div className="inline-flex items-center gap-2 text-xs text-secondary-400 bg-secondary-100 dark:bg-secondary-700 px-3 py-1.5 rounded-full">
                                            <FileText className="w-3 h-3" />
                                            PDF, DOCX, TXT (max 10MB)
                                        </div>
                                    </>
                                )}
                            </div>

                            {file && (
                                <div className="space-y-3">
                                    <div>
                                        <label className="label">Parser</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setParserMode("local")}
                                                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${parserMode === "local"
                                                        ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300"
                                                        : "border-secondary-200 text-secondary-600 hover:bg-secondary-50 dark:border-secondary-700 dark:text-secondary-300 dark:hover:bg-secondary-700"
                                                    }`}
                                            >
                                                Local parser
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setParserMode("ai")}
                                                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${parserMode === "ai"
                                                        ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300"
                                                        : "border-secondary-200 text-secondary-600 hover:bg-secondary-50 dark:border-secondary-700 dark:text-secondary-300 dark:hover:bg-secondary-700"
                                                    }`}
                                            >
                                                Gemini AI
                                            </button>
                                        </div>
                                    </div>

                                    {parserMode === "ai" && (
                                        <div>
                                            <label className="label">Gemini API Key (Optional)</label>
                                            <input
                                                type="password"
                                                className="input"
                                                placeholder="Paste your API key if not configured on server"
                                                value={apiKey}
                                                onChange={(e) => setApiKey(e.target.value)}
                                            />
                                            <p className="text-xs text-secondary-500 dark:text-secondary-400 mt-1">
                                                Leave blank if `GEMINI_API_KEY` is configured on the server.
                                            </p>
                                        </div>
                                    )}

                                    {parserMode === "local" && (
                                        <div className="rounded-lg bg-secondary-50 px-3 py-2 text-xs text-secondary-600 dark:bg-secondary-900 dark:text-secondary-300">
                                            Local parsing runs without an API key and keeps resume contents on your server.
                                        </div>
                                    )}

                                    <div className="flex gap-2">
                                        <Button variant="ghost" onClick={handleReset} className="flex-1">
                                            Remove
                                        </Button>
                                        <Button
                                            variant="primary"
                                            onClick={handleParse}
                                            className="flex-1"
                                            leftIcon={parserMode === "ai" ? <Sparkles className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                                        >
                                            {parserMode === "ai" ? "Parse with AI" : "Parse Locally"}
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {step === "processing" && (
                        <div className="text-center py-8">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 flex items-center justify-center">
                                <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
                            </div>
                            <p className="text-lg font-semibold text-secondary-800 dark:text-secondary-200 mb-2">
                                Analyzing your resume...
                            </p>
                            <p className="text-sm text-secondary-500 mb-6">
                                {parserMode === "ai" ? "Gemini is extracting your information" : "Local parser is extracting your information"}
                            </p>
                            <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2 overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <p className="text-xs text-secondary-400 mt-2">{Math.round(progress)}% complete</p>
                        </div>
                    )}

                    {step === "complete" && (
                        <div className="text-center py-8">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-success-100 to-success-50 dark:from-success-900/30 dark:to-success-800/30 flex items-center justify-center animate-bounce-in">
                                <Check className="w-10 h-10 text-success-600" />
                            </div>
                            <p className="text-lg font-semibold text-secondary-800 dark:text-secondary-200 mb-2">
                                Resume imported successfully!
                            </p>
                            <p className="text-sm text-secondary-500">
                                Review and edit the extracted information
                            </p>
                        </div>
                    )}

                    {error && (
                        <div className="mt-4 p-4 bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-800 rounded-xl flex items-start gap-3 animate-fade-in">
                            <AlertCircle className="w-5 h-5 text-error-500 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-sm font-medium text-error-700 dark:text-error-400">{error}</p>
                                <button
                                    onClick={() => setError(null)}
                                    className="text-xs text-error-600 hover:underline mt-1"
                                >
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-secondary-200 dark:border-secondary-700 bg-secondary-50 dark:bg-secondary-900/50">
                    <Button variant="ghost" onClick={handleClose}>
                        {step === "complete" ? "Close" : "Cancel"}
                    </Button>
                    {step === "complete" && (
                        <Button variant="primary" onClick={handleClose} leftIcon={<Check className="w-4 h-4" />}>
                            Done
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
