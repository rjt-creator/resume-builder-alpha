"use client";

import { useEffect } from "react";

export default function SystemTheme() {
    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

        const applyTheme = () => {
            document.documentElement.classList.toggle("dark", mediaQuery.matches);
        };

        applyTheme();

        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener("change", applyTheme);
            return () => mediaQuery.removeEventListener("change", applyTheme);
        }

        mediaQuery.addListener(applyTheme);
        return () => mediaQuery.removeListener(applyTheme);
    }, []);

    return null;
}
