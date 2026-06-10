import { format, isValid, parseISO } from "date-fns";

/**
 * Safely formats a date value that may be a string, Date object, or invalid
 * Returns formatted date string or fallback value
 */
export function formatDate(
    dateValue: Date | string | undefined | null,
    formatString: string = "MMM yyyy",
    fallback: string = ""
): string {
    if (!dateValue) return fallback;

    try {
        // Handle string dates (from JSON serialization)
        let date: Date;
        if (typeof dateValue === "string") {
            // Try parsing as ISO string first
            date = parseISO(dateValue);
            // If that doesn't work, try regular Date constructor
            if (!isValid(date)) {
                date = new Date(dateValue);
            }
        } else {
            date = dateValue;
        }

        // Validate the date
        if (!isValid(date)) {
            return fallback;
        }

        return format(date, formatString);
    } catch {
        return fallback;
    }
}

/**
 * Formats a date range for display (start - end or start - Present)
 */
export function formatDateRange(
    startDate: Date | string | undefined | null,
    endDate: Date | string | undefined | null,
    isCurrent: boolean = false,
    formatString: string = "MMM yyyy"
): string {
    const start = formatDate(startDate, formatString, "");
    const end = isCurrent ? "Present" : formatDate(endDate, formatString, "");

    if (!start && !end) return "";
    if (!start) return end;
    if (!end) return start;

    return `${start} - ${end}`;
}
