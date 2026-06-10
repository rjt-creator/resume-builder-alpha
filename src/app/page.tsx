"use client";

import Link from "next/link";
import { FileText, Sparkles, Download, Eye, CheckCircle, Zap, ArrowRight, Palette, Shield, Clock } from "lucide-react";
import Button from "@/components/ui/Button";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50/30 dark:from-secondary-950 dark:via-secondary-900 dark:to-primary-950/20 overflow-hidden">
            {/* Decorative background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl" />
                <div className="absolute top-1/2 -left-40 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <header className="relative z-40 border-b border-secondary-200/50 dark:border-secondary-800/50 bg-white/70 dark:bg-secondary-900/70 backdrop-blur-xl sticky top-0">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/25">
                                <FileText className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-xl font-bold bg-gradient-to-r from-secondary-900 to-secondary-700 dark:from-white dark:to-secondary-300 bg-clip-text text-transparent">
                                Resume Builder
                            </h1>
                        </div>
                        <nav className="flex items-center gap-3">
                            <Link href="/resumes">
                                <Button variant="ghost">My Resumes</Button>
                            </Link>
                            <Link href="/editor">
                                <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                                    Create Resume
                                </Button>
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500/10 to-accent-500/10 dark:from-primary-500/20 dark:to-accent-500/20 text-primary-700 dark:text-primary-300 px-5 py-2.5 rounded-full text-sm font-semibold mb-8 border border-primary-200/50 dark:border-primary-700/50 shadow-lg shadow-primary-500/5 animate-fade-in">
                        <Sparkles className="w-4 h-4 animate-pulse-soft" />
                        AI-Powered Resume Builder
                    </div>

                    {/* Heading */}
                    <h2 className="text-display font-extrabold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                        <span className="text-secondary-900 dark:text-white">Create a </span>
                        <span className="bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                            Professional Resume
                        </span>
                        <br />
                        <span className="text-secondary-900 dark:text-white">in Minutes</span>
                    </h2>

                    {/* Description */}
                    <p className="text-body-lg text-secondary-600 dark:text-secondary-400 mb-10 text-balance max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                        Build ATS-friendly resumes with our intelligent builder. Choose from premium templates,
                        get AI-powered content suggestions, and land your dream job faster.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                        <Link href="/editor">
                            <Button variant="primary" size="lg" rightIcon={<Zap className="w-5 h-5" />} className="shadow-2xl shadow-primary-500/30">
                                Start Building
                            </Button>
                        </Link>
                        <Link href="/resumes">
                            <Button variant="outline" size="lg">
                                View Templates
                            </Button>
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-center gap-8 mt-16 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                        <Stat number="5+" label="Premium Templates" />
                        <div className="w-px h-10 bg-secondary-200 dark:bg-secondary-700" />
                        <Stat number="ATS Ready" label="Clean Formatting" />
                        <div className="w-px h-10 bg-secondary-200 dark:bg-secondary-700" />
                        <Stat number="Free" label="To Start" />
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <FeatureCard
                        icon={<Sparkles className="w-6 h-6" />}
                        title="AI-Powered Suggestions"
                        description="Get intelligent content recommendations and STAR-formatted bullet points that highlight your achievements"
                        gradient="from-primary-500 to-primary-600"
                    />
                    <FeatureCard
                        icon={<Eye className="w-6 h-6" />}
                        title="Live Preview"
                        description="See your resume update in real-time as you type. Switch templates instantly without losing data"
                        gradient="from-accent-500 to-accent-600"
                    />
                    <FeatureCard
                        icon={<CheckCircle className="w-6 h-6" />}
                        title="ATS-Friendly Formatting"
                        description="Structured templates with clean typography and spacing designed for readability"
                        gradient="from-success-500 to-success-600"
                    />
                    <FeatureCard
                        icon={<Palette className="w-6 h-6" />}
                        title="Beautiful Templates"
                        description="Choose from multiple professionally designed templates that stand out to recruiters"
                        gradient="from-warning-500 to-warning-600"
                    />
                    <FeatureCard
                        icon={<Download className="w-6 h-6" />}
                        title="Easy Export"
                        description="Download your resume as a high-quality PDF ready to submit to any employer"
                        gradient="from-primary-600 to-accent-500"
                    />
                    <FeatureCard
                        icon={<Clock className="w-6 h-6" />}
                        title="Auto-Save"
                        description="Never lose your progress with automatic saving. Your work is always preserved"
                        gradient="from-secondary-500 to-secondary-600"
                    />
                </div>
            </section>

            {/* Templates Preview */}
            <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-secondary-200/50 dark:border-secondary-800/50">
                <div className="text-center mb-16">
                    <h3 className="text-h1 font-bold text-secondary-900 dark:text-white mb-4">
                        Professional Templates
                    </h3>
                    <p className="text-body text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto">
                        Choose from our collection of modern, ATS-friendly templates designed by professionals
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
                    {["Minimalist Clean", "Modern Green", "Professional Blue", "Elegant Beige", "Blue Bar"].map((name, i) => (
                        <TemplateCard key={i} name={name} index={i} />
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link href="/editor">
                        <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                            Start Creating Your Resume
                        </Button>
                    </Link>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="relative bg-gradient-to-r from-primary-600 to-accent-600 rounded-3xl p-12 text-center overflow-hidden">
                    {/* Decorative elements */}
                    <div className="absolute inset-0 opacity-30">
                        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/20 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    </div>

                    <div className="relative z-10">
                        <h3 className="text-h1 font-bold text-white mb-4">
                            Ready to Land Your Dream Job?
                        </h3>
                        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                            Join thousands of professionals who have built stunning resumes with our builder. Start for free today.
                        </p>
                        <Link href="/editor">
                            <Button
                                variant="secondary"
                                size="lg"
                                rightIcon={<ArrowRight className="w-5 h-5" />}
                                className="bg-white text-primary-600 hover:bg-white/90 shadow-xl"
                            >
                                Get Started Free
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative border-t border-secondary-200/50 dark:border-secondary-800/50 bg-white/50 dark:bg-secondary-900/50 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                                <FileText className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-semibold text-secondary-900 dark:text-white">Resume Builder</span>
                        </div>
                        <p className="text-small text-secondary-600 dark:text-secondary-400">
                            (c) 2026 Resume Builder. Built with Next.js and care.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

function Stat({ number, label }: { number: string; label: string }) {
    return (
        <div className="text-center">
            <div className="text-2xl font-bold text-secondary-900 dark:text-white">{number}</div>
            <div className="text-small text-secondary-500 dark:text-secondary-400">{label}</div>
        </div>
    );
}

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    gradient: string;
}

function FeatureCard({ icon, title, description, gradient }: FeatureCardProps) {
    return (
        <div className="group p-8 bg-white/80 dark:bg-secondary-800/80 backdrop-blur-sm rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 border border-secondary-200/50 dark:border-secondary-700/50 hover:border-secondary-300 dark:hover:border-secondary-600 hover:-translate-y-1">
            <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                {icon}
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                {title}
            </h3>
            <p className="text-body text-secondary-600 dark:text-secondary-400">
                {description}
            </p>
        </div>
    );
}

function TemplateCard({ name, index }: { name: string; index: number }) {
    const colors = [
        "from-secondary-100 to-secondary-200 dark:from-secondary-700 dark:to-secondary-800",
        "from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/30",
        "from-accent-50 to-accent-100 dark:from-accent-900/30 dark:to-accent-800/30",
        "from-success-50 to-success-100 dark:from-success-900/30 dark:to-success-800/30",
        "from-warning-50 to-warning-100 dark:from-warning-900/30 dark:to-warning-800/30",
    ];

    return (
        <div className="group bg-white dark:bg-secondary-800 rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 overflow-hidden border border-secondary-200/50 dark:border-secondary-700/50 hover:border-primary-300 dark:hover:border-primary-600 hover:-translate-y-2">
            <div className={`aspect-[8.5/11] bg-gradient-to-br ${colors[index]} flex items-center justify-center relative overflow-hidden`}>
                <FileText className="w-16 h-16 text-secondary-400 dark:text-secondary-500 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-primary-500/0 group-hover:bg-primary-500/10 transition-colors duration-300" />
            </div>
            <div className="p-4">
                <h4 className="font-semibold text-secondary-900 dark:text-white mb-1">
                    {name}
                </h4>
                <p className="text-small text-secondary-500 dark:text-secondary-400">
                    Modern & Professional
                </p>
            </div>
        </div>
    );
}
