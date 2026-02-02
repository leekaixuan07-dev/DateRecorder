import { formatDistanceToNow, parseISO, differenceInDays } from 'date-fns';

/**
 * Calculates the difference in days between now and the target date.
 * Returns a user-friendly string (e.g., "5 days ago", "In 2 days").
 */
export const calculateRelativeTime = (dateString) => {
    if (!dateString) return '';
    const date = parseISO(dateString);
    const now = new Date();
    const diffDays = differenceInDays(now, date);

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays === -1) return 'Tomorrow';

    // Provide raw days for sorting/logic if needed, but for display:
    if (diffDays > 0) {
        return `${diffDays} days ago`;
    } else {
        return `In ${Math.abs(diffDays)} days`;
    }
};

/**
 * Formats a date string for display (e.g., "Feb 2, 2026")
 */
export const formatDisplayDate = (dateString) => {
    if (!dateString) return '';
    return formatDistanceToNow(parseISO(dateString), { addSuffix: true });
};
