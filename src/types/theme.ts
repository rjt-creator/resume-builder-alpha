export type ColumnLayout = "one" | "two" | "mix";
export type HeaderPosition = "top" | "left" | "right";
export type HeadingStyle = "rule" | "block" | "minimal" | "pill" | "underline" | "boxed" | "accent-bar" | "ghost";
export type DetailsStyle = "icon" | "bullet" | "bar" | "plain";
export type EntryStructure = "full" | "columns";
export type DatePosition = "right" | "left" | "split";

export interface ThemeSettings {
  accentColor: string;
  backgroundMode: "full" | "header" | "border" | "none";
  columns: ColumnLayout;
  columnWidthLeft: number; // 30-60
  headerPosition: HeaderPosition;
  headerAlign: "left" | "center";
  detailsStyle: DetailsStyle;
  baseFontSize: number; // pt 8-12
  nameFontSizeDelta: number; // +pt
  titleFontSizeDelta: number;
  headingFontSizeDelta: number;
  entryTitleDelta: number;
  lineHeight: number; // 1.0-1.8
  elementGap: number; // 0-24 px conceptual
  marginX: number; // mm
  marginY: number; // mm
  entryStructure: EntryStructure;
  datePosition: DatePosition;
  subtitleBelow: boolean;
  headingStyle: HeadingStyle;
  capitalization: "uppercase" | "capitalize" | "none";
  showIcons: boolean;
  iconStyle: "filled" | "outline" | "none";
  bodyFont: string;
  nameFont: string;
  underlineLinks: boolean;
  blueLinks: boolean;
  showLinkIcons: boolean;
  showPageNumbers: boolean;
  showFooterEmail: boolean;
  showFooterName: boolean;
  applyAccentTo: {
    name: boolean;
    jobTitle: boolean;
    headings: boolean;
    headingLine: boolean;
    headerIcons: boolean;
    dots: boolean;
    dates: boolean;
    entrySubtitle: boolean;
    linkIcons: boolean;
  };
  sectionOrder: string[];
  dateFormat: string;
  language: string;
  pageFormat: "A4" | "Letter";
}

export const DEFAULT_THEME: ThemeSettings = {
  accentColor: "#2b4c7e",
  backgroundMode: "none",
  columns: "one",
  columnWidthLeft: 35,
  headerPosition: "top",
  headerAlign: "left",
  detailsStyle: "icon",
  baseFontSize: 10,
  nameFontSizeDelta: 14,
  titleFontSizeDelta: 2,
  headingFontSizeDelta: 1,
  entryTitleDelta: 0.5,
  lineHeight: 1.45,
  elementGap: 12,
  marginX: 14,
  marginY: 14,
  entryStructure: "full",
  datePosition: "right",
  subtitleBelow: true,
  headingStyle: "rule",
  capitalization: "uppercase",
  showIcons: true,
  iconStyle: "filled",
  bodyFont: "Inter, system-ui, sans-serif",
  nameFont: "Inter, system-ui, sans-serif",
  underlineLinks: true,
  blueLinks: false,
  showLinkIcons: true,
  showPageNumbers: false,
  showFooterEmail: false,
  showFooterName: false,
  applyAccentTo: {
    name: false,
    jobTitle: false,
    headings: true,
    headingLine: true,
    headerIcons: true,
    dots: true,
    dates: false,
    entrySubtitle: false,
    linkIcons: false,
  },
  sectionOrder: ["summary", "experience", "education", "skills", "projects", "certifications", "languages"],
  dateFormat: "MMM yyyy",
  language: "English (UK)",
  pageFormat: "A4",
};
