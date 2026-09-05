import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Resume Builder - Minimal Black Resume Studio",
    description: "Build minimal, ATS-friendly resumes. 30+ templates, deep customize, instant PDF export.",
    keywords: "resume builder, CV maker, ATS resume, professional resume, resume templates",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <body className="bg-[#0a0a0b] text-zinc-100 antialiased">
                {children}
            </body>
        </html>
    );
}
