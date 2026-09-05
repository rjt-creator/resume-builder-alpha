import { WorkExperience } from "@/types/resume";

export interface CompanyGroup {
    /** Company name exactly as first entered by the user. */
    companyName: string;
    /** Location from the first role carrying one (roles keep their own). */
    location?: string;
    /** Roles in original order. Entries are references, never merged or mutated. */
    roles: WorkExperience[];
}

/**
 * Normalize a company name for comparison ONLY.
 * Trimming + collapsing whitespace + lowercasing can never merge
 * genuinely different names ("ABC Technologies" vs "ABC Technology
 * Solutions" still differ), while tolerating user typos in case/spacing.
 */
export function normalizeCompanyName(name: string): string {
    return (name ?? "").trim().replace(/\s+/g, " ").toLowerCase();
}

/**
 * Group ALL roles sharing a normalized company name under one heading,
 * wherever they appear in the list. First-seen company order is preserved
 * and roles keep their original relative order.
 *
 * Pure render-layer helper: input entries are never merged or mutated,
 * so every role stays independently editable in the editor.
 */
export function groupExperienceByCompany(entries: WorkExperience[]): CompanyGroup[] {
    const groups: CompanyGroup[] = [];
    const indexByKey = new Map<string, number>();

    for (const entry of entries) {
        const key = normalizeCompanyName(entry.companyName);
        const existing = indexByKey.get(key);
        if (existing === undefined) {
            indexByKey.set(key, groups.length);
            groups.push({
                companyName: entry.companyName,
                location: entry.location,
                roles: [entry],
            });
        } else {
            const group = groups[existing];
            if (!group.location && entry.location) {
                group.location = entry.location;
            }
            group.roles.push(entry);
        }
    }

    return groups;
}
