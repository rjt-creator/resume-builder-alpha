import { ThemeSettings, DEFAULT_THEME } from "@/types/theme";

export type TemplateLayout = "single" | "sidebar-left" | "sidebar-right" | "top-accent" | "photo-top" | "dark";

export interface TemplateDef {
  id: string;
  name: string;
  group: TemplateLayout;
  accent: string;
  themePatch: Partial<ThemeSettings>;
  description: string;
}

const T = (id: string, name: string, group: TemplateLayout, accent: string, themePatch: Partial<ThemeSettings>, description: string): TemplateDef => ({
  id, name, group, accent, themePatch, description,
});

// 10 FlowCV-faithful templates. Every entry drives a visibly different layout branch.
export const TEMPLATE_REGISTRY: TemplateDef[] = [
  T("classic-clear", "Classic Clear", "single", "#1f2937",
    { columns: "one", headerPosition: "top", backgroundMode: "none", headerAlign: "center", headingStyle: "rule", capitalization: "uppercase" },
    "Centered header, ruled sections"),
  T("editorial-rule", "Editorial Rule", "single", "#7c2d12",
    { columns: "one", headerPosition: "top", backgroundMode: "none", headerAlign: "left", headingStyle: "underline", capitalization: "uppercase", bodyFont: "Georgia, serif", nameFont: "Georgia, serif" },
    "Serif rules, left header"),
  T("true-blue", "True Blue", "top-accent", "#2563eb",
    { columns: "one", headerPosition: "top", backgroundMode: "header", headerAlign: "left", headingStyle: "rule", capitalization: "uppercase" },
    "Blue band header"),
  T("saffron-line", "Saffron Line", "top-accent", "#ea580c",
    { columns: "one", headerPosition: "top", backgroundMode: "header", headerAlign: "left", headingStyle: "accent-bar", capitalization: "uppercase" },
    "Orange band, bar headings"),
  T("red-accent", "Red Accent", "single", "#dc2626",
    { columns: "one", headerPosition: "top", backgroundMode: "none", headerAlign: "left", headingStyle: "accent-bar", capitalization: "uppercase" },
    "Red bars, skill meters"),
  T("atlantic-blue", "Atlantic Blue", "sidebar-left", "#0f172a",
    { columns: "two", headerPosition: "left", backgroundMode: "full", headerAlign: "left", headingStyle: "minimal", capitalization: "uppercase", columnWidthLeft: 34 },
    "Navy sidebar, photo"),
  T("hunter-green", "Hunter Green", "sidebar-right", "#14532d",
    { columns: "two", headerPosition: "right", backgroundMode: "full", headerAlign: "left", headingStyle: "rule", capitalization: "uppercase", columnWidthLeft: 34 },
    "Green right sidebar"),
  T("opal-silk", "Opal Silk", "sidebar-left", "#0d9488",
    { columns: "two", headerPosition: "left", backgroundMode: "full", headerAlign: "left", headingStyle: "pill", capitalization: "uppercase", columnWidthLeft: 34 },
    "Teal sidebar, pills"),
  T("mercury-flow", "Mercury Flow", "photo-top", "#334155",
    { columns: "one", headerPosition: "top", backgroundMode: "none", headerAlign: "center", headingStyle: "rule", capitalization: "uppercase" },
    "Photo right, summary"),
  T("almost-black", "Almost Black", "dark", "#a3a3a3",
    { columns: "one", headerPosition: "top", backgroundMode: "full", headerAlign: "left", headingStyle: "rule", capitalization: "uppercase" },
    "Black paper, white text"),
];

export const LAYOUT_KEYS: (keyof ThemeSettings)[] = [
  "columns", "headerPosition", "backgroundMode", "headerAlign",
  "headingStyle", "columnWidthLeft", "accentColor", "capitalization",
  "bodyFont", "nameFont",
];

export function getTemplate(id: string): TemplateDef {
  return TEMPLATE_REGISTRY.find((t) => t.id === id) ?? TEMPLATE_REGISTRY[0];
}

export function resolveTheme(id: string): ThemeSettings {
  const t = getTemplate(id);
  return { ...DEFAULT_THEME, accentColor: t.accent, ...t.themePatch };
}
