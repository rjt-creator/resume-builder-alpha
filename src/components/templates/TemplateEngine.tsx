"use client";
import React from "react";
import { Resume } from "@/types/resume";
import { ThemeSettings } from "@/types/theme";
import type { TemplateLayout } from "./registry";
import { Mail, Phone, MapPin, Linkedin, Globe, Github } from "lucide-react";
import { formatDate } from "@/utils/dateUtils";
import { CompanyGroup, groupExperienceByCompany } from "@/utils/experienceGroups";

function fmtRange(start: any, end: any, current: boolean, fmt: string) {
  const s = start ? formatDate(start, fmt, "") : "";
  const e = current ? "Present" : end ? formatDate(end, fmt, "") : "";
  if (!s && !e) return "";
  if (!s) return e;
  if (!e) return s;
  return `${s} – ${e}`;
}

function Heading({ title, theme, dark }: { title: string; theme: ThemeSettings; dark?: boolean }) {
  const accent = theme.applyAccentTo.headings ? theme.accentColor : dark ? "#fff" : "#111";
  const line = theme.applyAccentTo.headingLine ? theme.accentColor : dark ? "#333" : "#e5e5e5";
  const label = theme.capitalization === "uppercase" ? title.toUpperCase() : theme.capitalization === "capitalize" ? title : title;
  const fs = theme.baseFontSize + theme.headingFontSizeDelta;
  const common: React.CSSProperties = { fontSize: `${fs}pt`, color: accent, fontWeight: 700, letterSpacing: "0.08em", breakAfter: "avoid", pageBreakAfter: "avoid" };
  switch (theme.headingStyle) {
    case "block":
      return <div style={{ background: `${theme.accentColor}14`, borderLeft: `3px solid ${theme.accentColor}`, padding: "4px 8px", marginBottom: 8, ...common }}>{label}</div>;
    case "pill":
      return <div style={{ display: "inline-block", background: dark ? "#222" : "#f4f4f5", borderRadius: 999, padding: "3px 10px", marginBottom: 8, ...common }}>{label}</div>;
    case "boxed":
      return <div style={{ border: dark ? "1px solid #333" : "1px solid #e5e5e5", padding: "4px 8px", marginBottom: 8, ...common }}>{label}</div>;
    case "underline":
      return <div style={{ borderBottom: `2px solid ${line}`, paddingBottom: 3, marginBottom: 8, ...common }}>{label}</div>;
    case "accent-bar":
      return <div style={{ marginBottom: 8 }}><div style={common}>{label}</div><div style={{ height: 2, width: 36, background: line, marginTop: 3 }} /></div>;
    case "ghost":
      return <div style={{ color: dark ? "#888" : "#a1a1aa", marginBottom: 8, ...common }}>{label}</div>;
    case "minimal":
      return <div style={{ marginBottom: 8, ...common }}>{label}</div>;
    default:
      return <div style={{ borderBottom: `1px solid ${line}`, paddingBottom: 3, marginBottom: 8, ...common }}>{label}</div>;
  }
}

function Contact({ resume, theme, light }: { resume: Resume; theme: ThemeSettings; light?: boolean }) {
  const p = resume.personalInfo;
  const items: { icon: React.ReactNode; text: string }[] = [];
  if (p.email) items.push({ icon: <Mail style={{ width: 9, height: 9 }} />, text: p.email });
  if (p.phone) items.push({ icon: <Phone style={{ width: 9, height: 9 }} />, text: p.phone });
  if (p.location) items.push({ icon: <MapPin style={{ width: 9, height: 9 }} />, text: p.location });
  if (p.linkedIn) items.push({ icon: <Linkedin style={{ width: 9, height: 9 }} />, text: p.linkedIn.replace("https://", "") });
  if (p.github) items.push({ icon: <Github style={{ width: 9, height: 9 }} />, text: p.github.replace("https://", "") });
  if (p.portfolio) items.push({ icon: <Globe style={{ width: 9, height: 9 }} />, text: p.portfolio.replace("https://", "") });
  const sep = theme.detailsStyle === "bullet" ? " • " : theme.detailsStyle === "bar" ? " | " : "  ";
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, fontSize: `${theme.baseFontSize - 1}pt`, color: light ? "rgba(255,255,255,0.85)" : "#52525b" }}>
      {items.map((it, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
          {theme.detailsStyle === "icon" && theme.showIcons ? <span style={{ color: theme.applyAccentTo.headerIcons ? theme.accentColor : light ? "#fff" : "#71717a" }}>{it.icon}</span> : null}
          <span style={{ textDecoration: theme.underlineLinks ? "underline" : "none", wordBreak: "break-all" }}>{it.text}</span>
          {i < items.length - 1 && theme.detailsStyle !== "icon" && theme.detailsStyle !== "plain" ? <span style={{ opacity: 0.5 }}>{sep}</span> : null}
        </span>
      ))}
    </div>
  );
}

function Entry({ title, subtitle, date, bullets, theme, description, dark, tight }: any) {
  // Skip empty bullet strings at render time only; stored data is untouched.
  const cleanBullets: string[] = (bullets ?? []).filter((b: any) => typeof b === "string" && b.trim().length > 0);
  return (
    <div style={{ marginBottom: tight ? 0 : theme.elementGap * 0.7, breakInside: "avoid", pageBreakInside: "avoid" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: `${theme.baseFontSize + theme.entryTitleDelta}pt`, color: dark ? "#fff" : "#18181b" }}>{title}</div>
          {subtitle ? <div style={{ fontSize: `${theme.baseFontSize - 0.5}pt`, color: theme.applyAccentTo.entrySubtitle ? theme.accentColor : dark ? "#aaa" : "#52525b" }}>{subtitle}</div> : null}
        </div>
        {date ? <div style={{ textAlign: "right", fontSize: `${theme.baseFontSize - 1.5}pt`, color: theme.applyAccentTo.dates ? theme.accentColor : dark ? "#888" : "#71717a", whiteSpace: "nowrap" }}>{date}</div> : null}
      </div>
      {description ? <div style={{ fontSize: `${theme.baseFontSize - 0.5}pt`, color: dark ? "#bbb" : "#3f3f46", marginTop: 2 }}>{description}</div> : null}
      {cleanBullets.length ? (
        <ul style={{ margin: "4px 0 0 0", padding: "0 0 0 16px", listStyleType: "disc", fontSize: `${theme.baseFontSize - 0.5}pt`, color: dark ? "#bbb" : "#3f3f46", lineHeight: theme.lineHeight }}>
          {cleanBullets.map((b: string, i: number) => <li key={i} style={{ marginBottom: 1 }}>{b}</li>)}
        </ul>
      ) : null}
    </div>
  );
}

/**
 * One company heading for ALL roles sharing a normalized company name.
 * Roles are rendered with the existing Entry look and stay fully independent
 * (own title, dates, bullets, description); only the repeated company name
 * is lifted to a single heading. The heading keeps with the first role via
 * break-after: avoid, while the group itself may span pages naturally.
 */
function CompanyExperience({ group, theme, dark }: { group: CompanyGroup; theme: ThemeSettings; dark?: boolean }) {
  const [firstRole, ...restRoles] = group.roles;
  const renderRole = (e: any) => (
    <Entry
      key={e.id}
      title={e.jobTitle}
      subtitle={e.location && e.location !== group.location ? e.location : undefined}
      date={fmtRange(e.startDate, e.endDate, e.currentlyWorking, theme.dateFormat)}
      bullets={e.bullets}
      description={e.description}
      theme={theme}
      dark={dark}
      tight
    />
  );
  return (
    <div style={{ marginBottom: theme.elementGap }}>
      {/* Company heading keeps with the first role; remaining roles paginate naturally. */}
      <div style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
        <div style={{ breakAfter: "avoid", pageBreakAfter: "avoid", marginBottom: 4 }}>
          <div style={{ fontWeight: 800, fontSize: `${theme.baseFontSize + 1}pt`, color: dark ? "#fff" : "#18181b" }}>
            {group.companyName}
          </div>
          {group.location ? (
            <div style={{ fontSize: `${theme.baseFontSize - 0.5}pt`, color: dark ? "#aaa" : "#52525b" }}>
              {group.location}
            </div>
          ) : null}
        </div>
        {firstRole ? <div style={{ marginTop: 4 }}>{renderRole(firstRole)}</div> : null}
      </div>
      {restRoles.length ? (
        <div style={{ display: "grid", gap: theme.elementGap * 0.6, marginTop: theme.elementGap * 0.6 }}>
          {restRoles.map(renderRole)}
        </div>
      ) : null}
    </div>
  );
}

export default function TemplateEngine({ resume, theme, layout }: { resume: Resume; theme: ThemeSettings; layout: TemplateLayout }) {  const p = resume.personalInfo;
  const nameSize = theme.baseFontSize + theme.nameFontSizeDelta;
  const titleSize = theme.baseFontSize + theme.titleFontSizeDelta;
  const order = theme.sectionOrder?.length ? theme.sectionOrder : ["summary", "experience", "education", "skills", "projects", "certifications", "languages"];
  const dark = layout === "dark";

  const sectionBody = (key: string): React.ReactNode => {
    switch (key) {
      case "summary":
        return p.summary ? <div key={key}><Heading title="Professional Summary" theme={theme} dark={dark} /><p style={{ fontSize: `${theme.baseFontSize - 0.5}pt`, lineHeight: theme.lineHeight, color: dark ? "#ddd" : "#27272a" }}>{p.summary}</p></div> : null;
      case "experience":
        return resume.workExperience.length ? <div key={key}><Heading title="Work Experience" theme={theme} dark={dark} />{groupExperienceByCompany(resume.workExperience).map((g, gi) => <CompanyExperience key={`${g.companyName}-${gi}`} group={g} theme={theme} dark={dark} />)}</div> : null;
      case "education":
        return resume.education.length ? <div key={key}><Heading title="Education" theme={theme} dark={dark} />{resume.education.map((ed) => <Entry key={ed.id} title={`${ed.degree}${ed.fieldOfStudy ? ` in ${ed.fieldOfStudy}` : ""}`} subtitle={`${ed.schoolName}${ed.location ? ` · ${ed.location}` : ""}`} date={fmtRange(ed.startDate, ed.endDate, ed.currentlyStudying, theme.dateFormat)} theme={theme} dark={dark} />)}</div> : null;
      case "skills":
        return resume.skills.length ? <div key={key}><Heading title="Skills" theme={theme} dark={dark} /><div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>{resume.skills.map((s) => <span key={s.id} style={{ fontSize: `${theme.baseFontSize - 1.5}pt`, background: dark ? "#222" : "#f4f4f5", border: dark ? "1px solid #333" : "1px solid #e4e4e7", color: dark ? "#eee" : undefined, padding: "2px 7px", borderRadius: 999 }}>{s.name}</span>)}</div></div> : null;
      case "projects":
        return resume.projects.length ? <div key={key}><Heading title="Projects" theme={theme} dark={dark} />{resume.projects.map((pr) => <Entry key={pr.id} title={pr.title} subtitle={pr.technologies?.join(" · ")} date={pr.startDate ? fmtRange(pr.startDate, pr.endDate, pr.ongoing, theme.dateFormat) : ""} description={pr.description} theme={theme} dark={dark} />)}</div> : null;
      case "certifications":
        return resume.certifications.length ? <div key={key}><Heading title="Certifications" theme={theme} dark={dark} />{resume.certifications.map((c) => <div key={c.id} style={{ fontSize: `${theme.baseFontSize - 0.5}pt`, marginBottom: 4, color: dark ? "#ddd" : undefined, breakInside: "avoid", pageBreakInside: "avoid" }}><span style={{ fontWeight: 600 }}>{c.name}</span><span style={{ color: dark ? "#888" : "#71717a" }}> — {c.issuingOrganization}</span></div>)}</div> : null;
      case "languages":
        return resume.languages.length ? <div key={key}><Heading title="Languages" theme={theme} dark={dark} /><div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: `${theme.baseFontSize - 0.5}pt`, color: dark ? "#ddd" : undefined }}>{resume.languages.map((l) => <span key={l.id}><b>{l.name}</b> <span style={{ color: dark ? "#888" : "#71717a" }}>{l.proficiency}</span></span>)}</div></div> : null;
      default: return null;
    }
  };

  const paper: React.CSSProperties = {
    fontFamily: theme.bodyFont,
    fontSize: `${theme.baseFontSize}pt`,
    lineHeight: theme.lineHeight,
    color: dark ? "#f4f4f5" : "#18181b",
    padding: `${theme.marginY}mm ${theme.marginX}mm`,
    background: dark ? "#131315" : "#fff",
    width: "100%",
    height: "100%",
    overflow: "hidden",
  };

  const footer = (theme.showFooterName || theme.showFooterEmail || theme.showPageNumbers) ? (
    <div style={{ marginTop: 12, paddingTop: 6, borderTop: dark ? "1px solid #333" : "1px solid #e4e4e7", fontSize: "7pt", color: dark ? "#666" : "#a1a1aa", display: "flex", justifyContent: "space-between" }}>
      <span>{theme.showFooterName ? p.fullName : ""}{theme.showFooterEmail && p.email ? ` · ${p.email}` : ""}</span>
      {theme.showPageNumbers ? <span>1</span> : <span />}
    </div>
  ) : null;

  // Sidebar layouts
  if (layout === "sidebar-left" || layout === "sidebar-right") {
    const left = layout === "sidebar-left";
    const w = theme.columnWidthLeft;
    return (
      <div style={{ display: "flex", width: "100%", height: "100%", background: dark ? "#131315" : "#fff" }}>
        <div style={{ width: `${w}%`, background: theme.accentColor, color: "#fff", padding: `${theme.marginY}mm 6mm`, order: left ? 0 : 1, flexShrink: 0 }}>
          {(p as any).photo ? <img src={(p as any).photo} alt="" style={{ width: 72, height: 72, borderRadius: 999, objectFit: "cover", marginBottom: 8 }} /> : null}
          <div style={{ fontSize: `${nameSize - 4}pt`, fontWeight: 800, lineHeight: 1.15 }}>{p.fullName || "Your Name"}</div>
          <div style={{ fontSize: `${titleSize - 2}pt`, opacity: 0.85, marginBottom: 12 }}>{p.professionalTitle}</div>
          <div style={{ display: "grid", gap: 10, fontSize: `${theme.baseFontSize - 0.5}pt` }}>
            <Contact resume={resume} theme={{ ...theme, showIcons: true }} light />
            {resume.skills.length ? <div><div style={{ fontWeight: 700, marginBottom: 4 }}>SKILLS</div><div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>{resume.skills.map((s) => <span key={s.id} style={{ background: "rgba(255,255,255,0.15)", padding: "2px 7px", borderRadius: 999 }}>{s.name}</span>)}</div></div> : null}
            {resume.education.length ? <div><div style={{ fontWeight: 700, marginBottom: 4 }}>EDUCATION</div>{resume.education.map((e) => <div key={e.id} style={{ marginBottom: 6, breakInside: "avoid", pageBreakInside: "avoid" }}><div style={{ fontWeight: 600 }}>{e.degree}</div><div style={{ opacity: 0.85 }}>{e.schoolName}</div><div style={{ opacity: 0.7 }}>{fmtRange(e.startDate, e.endDate, e.currentlyStudying, theme.dateFormat)}</div></div>)}</div> : null}
            {resume.languages.length ? <div><div style={{ fontWeight: 700, marginBottom: 4 }}>LANGUAGES</div>{resume.languages.map((l) => <div key={l.id} style={{ display: "flex", justifyContent: "space-between" }}><span>{l.name}</span><span style={{ opacity: 0.7 }}>{l.proficiency}</span></div>)}</div> : null}
          </div>
        </div>
        <div style={{ flex: 1, ...paper }}>
          {p.summary ? <div style={{ marginBottom: theme.elementGap }}><Heading title="Profile" theme={theme} /><p style={{ fontSize: `${theme.baseFontSize - 0.5}pt` }}>{p.summary}</p></div> : null}
          {resume.workExperience.length ? <div style={{ marginBottom: theme.elementGap }}><Heading title="Work Experience" theme={theme} />{groupExperienceByCompany(resume.workExperience).map((g, gi) => <CompanyExperience key={`${g.companyName}-${gi}`} group={g} theme={theme} />)}</div> : null}
          {resume.projects.length ? <div><Heading title="Projects" theme={theme} />{resume.projects.map((pr) => <Entry key={pr.id} title={pr.title} subtitle={pr.technologies?.join(" · ")} description={pr.description} theme={theme} />)}</div> : null}
          {resume.certifications.length ? <div><Heading title="Certifications" theme={theme} />{resume.certifications.map((c) => <div key={c.id} style={{ fontSize: `${theme.baseFontSize - 0.5}pt` }}><b>{c.name}</b> — {c.issuingOrganization}</div>)}</div> : null}
          {footer}
        </div>
      </div>
    );
  }

  // Top accent band
  if (layout === "top-accent") {
    return (
      <div style={paper}>
        <div style={{ background: theme.accentColor, margin: `-${theme.marginY}mm -${theme.marginX}mm ${theme.elementGap}px`, padding: `${theme.marginY}mm ${theme.marginX}mm 12px`, color: "#fff" }}>
          <div style={{ fontFamily: theme.nameFont, fontSize: `${nameSize}pt`, fontWeight: 800, lineHeight: 1.1 }}>{p.fullName || "Your Name"}</div>
          <div style={{ fontSize: `${titleSize}pt`, opacity: 0.9 }}>{p.professionalTitle || "Professional Title"}</div>
          <div style={{ marginTop: 6 }}><Contact resume={resume} theme={theme} light /></div>
        </div>
        <div style={{ display: "grid", gap: theme.elementGap }}>{order.map((k) => sectionBody(k))}</div>
        {footer}
      </div>
    );
  }

  // Photo centered
  if (layout === "photo-top") {
    return (
      <div style={paper}>
        <div style={{ textAlign: "center", marginBottom: theme.elementGap }}>
          {(p as any).photo
            ? <img src={(p as any).photo} alt="" style={{ width: 76, height: 76, borderRadius: 999, objectFit: "cover", margin: "0 auto 8px" }} />
            : <div style={{ width: 76, height: 76, borderRadius: 999, background: "#f4f4f5", border: "1px dashed #d4d4d8", margin: "0 auto 8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8pt", color: "#a1a1aa" }}>Photo</div>}
          <div style={{ fontFamily: theme.nameFont, fontSize: `${nameSize}pt`, fontWeight: 800 }}>{p.fullName || "Your Name"}</div>
          <div style={{ fontSize: `${titleSize}pt`, color: theme.applyAccentTo.jobTitle ? theme.accentColor : "#52525b", fontWeight: 600 }}>{p.professionalTitle}</div>
          <div style={{ marginTop: 6, display: "flex", justifyContent: "center" }}><Contact resume={resume} theme={theme} /></div>
        </div>
        <div style={{ display: "grid", gap: theme.elementGap }}>{order.map((k) => sectionBody(k))}</div>
        {footer}
      </div>
    );
  }

  // Dark + single share body, dark flag drives colors
  return (
    <div style={paper}>
      <div style={{ marginBottom: theme.elementGap }}>
        <div style={{ fontFamily: theme.nameFont, fontSize: `${nameSize}pt`, fontWeight: 800, color: theme.applyAccentTo.name ? theme.accentColor : dark ? "#fff" : "#18181b", lineHeight: 1.1 }}>{p.fullName || "Your Name"}</div>
        <div style={{ fontSize: `${titleSize}pt`, fontWeight: 600, color: theme.applyAccentTo.jobTitle ? theme.accentColor : dark ? "#aaa" : "#52525b", marginTop: 2 }}>{p.professionalTitle || "Professional Title"}</div>
        <div style={{ marginTop: 6 }}><Contact resume={resume} theme={theme} light={dark} /></div>
      </div>
      <div style={{ display: "grid", gap: theme.elementGap }}>{order.map((k) => sectionBody(k))}</div>
      {footer}
    </div>
  );
}
