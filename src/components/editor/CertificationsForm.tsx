"use client";

import { useResumeStore } from "@/store/resumeStore";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Plus, Trash2, ExternalLink } from "lucide-react";

export default function CertificationsForm() {
    const resumes = useResumeStore((state) => state.resumes);
    const currentResumeId = useResumeStore((state) => state.currentResumeId);
    const addCertification = useResumeStore((state) => state.addCertification);
    const updateCertification = useResumeStore((state) => state.updateCertification);
    const deleteCertification = useResumeStore((state) => state.deleteCertification);

    const currentResume = resumes.find((r) => r.id === currentResumeId);
    const certifications = currentResume?.certifications || [];

    const handleAddCertification = () => {
        addCertification({
            name: "",
            issuingOrganization: "",
            issueDate: new Date(),
            noExpiration: true,
        });
    };

    const handleUpdateCertification = (id: string, field: string, value: any) => {
        updateCertification(id, { [field]: value });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="section-heading">Certifications & Licenses</h2>
                    <p className="text-small text-secondary-600 dark:text-secondary-400">
                        Add professional certifications, licenses, and credentials
                    </p>
                </div>
                <Button onClick={handleAddCertification} variant="primary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Certification
                </Button>
            </div>

            {certifications.length === 0 ? (
                <div className="text-center py-12 bg-secondary-50 dark:bg-secondary-900 rounded-lg border-2 border-dashed border-secondary-300 dark:border-secondary-700">
                    <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                        No certifications added yet
                    </p>
                    <Button onClick={handleAddCertification} variant="outline">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Your First Certification
                    </Button>
                </div>
            ) : (
                <div className="space-y-6">
                    {certifications.map((cert) => (
                        <div
                            key={cert.id}
                            className="border border-secondary-200 dark:border-secondary-700 rounded-lg p-6 bg-secondary-50/50 dark:bg-secondary-800/50"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="font-semibold text-secondary-900 dark:text-white">
                                    {cert.name || "Certification Name"}
                                </h3>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => deleteCertification(cert.id)}
                                    title="Delete"
                                    className="text-error-600 hover:bg-error-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>

                            <div className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <Input
                                        label="Certification Name"
                                        placeholder="AWS Certified Solutions Architect"
                                        value={cert.name}
                                        onChange={(e) => handleUpdateCertification(cert.id, "name", e.target.value)}
                                        required
                                    />
                                    <Input
                                        label="Issuing Organization"
                                        placeholder="Amazon Web Services"
                                        value={cert.issuingOrganization}
                                        onChange={(e) =>
                                            handleUpdateCertification(cert.id, "issuingOrganization", e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <Input
                                        label="Credential ID (Optional)"
                                        placeholder="AWS-123456"
                                        value={cert.credentialId || ""}
                                        onChange={(e) =>
                                            handleUpdateCertification(cert.id, "credentialId", e.target.value)
                                        }
                                    />
                                    <Input
                                        label="Credential URL (Optional)"
                                        type="url"
                                        placeholder="https://aws.amazon.com/verify/..."
                                        value={cert.credentialUrl || ""}
                                        onChange={(e) =>
                                            handleUpdateCertification(cert.id, "credentialUrl", e.target.value)
                                        }
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <Input
                                        label="Issue Date"
                                        type="month"
                                        value={
                                            cert.issueDate
                                                ? new Date(cert.issueDate).toISOString().substring(0, 7)
                                                : ""
                                        }
                                        onChange={(e) =>
                                            handleUpdateCertification(cert.id, "issueDate", new Date(e.target.value))
                                        }
                                        required
                                    />
                                    <Input
                                        label="Expiration Date"
                                        type="month"
                                        value={
                                            cert.expirationDate
                                                ? new Date(cert.expirationDate).toISOString().substring(0, 7)
                                                : ""
                                        }
                                        onChange={(e) =>
                                            handleUpdateCertification(
                                                cert.id,
                                                "expirationDate",
                                                new Date(e.target.value)
                                            )
                                        }
                                        disabled={cert.noExpiration}
                                    />
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id={`noExp-${cert.id}`}
                                        checked={cert.noExpiration}
                                        onChange={(e) =>
                                            handleUpdateCertification(cert.id, "noExpiration", e.target.checked)
                                        }
                                        className="w-4 h-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                                    />
                                    <label
                                        htmlFor={`noExp-${cert.id}`}
                                        className="text-sm text-secondary-700 dark:text-secondary-300"
                                    >
                                        This certification does not expire
                                    </label>
                                </div>

                                {cert.credentialUrl && (
                                    <a
                                        href={cert.credentialUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        View Credential
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
