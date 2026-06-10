import type { Metadata } from "next";
import "./globals.css";
import SystemTheme from "@/components/theme/SystemTheme";

export const metadata: Metadata = {
    title: "Resume Builder - Create Professional ATS-Friendly Resumes",
    description: "Build stunning, ATS-compatible resumes with AI-powered suggestions. Choose from 5+ professional templates and export to PDF instantly.",
    keywords: "resume builder, CV maker, ATS resume, professional resume, resume templates",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <SystemTheme />
                {children}
            </body>
        </html>
    );
}
