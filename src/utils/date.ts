/**
 * Date Utility Functions
 * Handles date comparisons, formatting, and daily reset logic
 */

/**
 * Get today's date in YYYY-MM-DD format (local timezone)
 */
export function getTodayString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Check if a given date string is today
 */
export function isToday(dateString: string): boolean {
  return dateString === getTodayString();
}

/**
 * Check if a given date string is in the past
 */
export function isPastDate(dateString: string): boolean {
  const today = getTodayString();
  return dateString < today;
}

/**
 * Get time-based greeting (morning, afternoon, evening)
 */
export function getTimeBasedGreeting(): 'morning' | 'afternoon' | 'evening' {
  const now = new Date();
  const hour = now.getHours();

  if (hour < 12) {
    return 'morning';
  } else if (hour < 18) {
    return 'afternoon';
  } else {
    return 'evening';
  }
}

/**
 * Format a date string to a readable format
 * E.g., "2026-04-19" -> "April 19, 2026"
 */
export function formatDateReadable(dateString: string): string {
  const [year, month, day] = dateString.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Get greeting text based on time of day and name
 */
export function getGreetingText(name?: string): string {
  const greeting = getTimeBasedGreeting();
  const displayName = name ? `, ${name}` : '';

  switch (greeting) {
    case 'morning':
      return `Good morning${displayName}`;
    case 'afternoon':
      return `Good afternoon${displayName}`;
    case 'evening':
      return `Good evening${displayName}`;
    default:
      return `Welcome${displayName}`;
  }
}

/**
 * Format time for display (HH:MM AM/PM)
 */
export function formatTime(date: Date = new Date()): string {
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;
  hours = hours ? hours : 12; // Replace 0 with 12
  const hoursStr = String(hours).padStart(2, '0');

  return `${hoursStr}:${minutes} ${ampm}`;
}

/**
 * Format time for display (HH:MM 24-hour format)
 */
export function formatTime24Hour(date: Date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

/**
 * Validate date string format (YYYY-MM-DD)
 */
export function isValidDateFormat(dateString: string): boolean {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) {
    return false;
  }

  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}
