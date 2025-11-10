import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

/**
 * Format a timestamp to relative time (e.g. "2 hours ago")
 */
export function formatRelativeTime(timestamp: number): string {
  return dayjs(timestamp).fromNow();
}
