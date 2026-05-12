/**
 * Motivational Messages
 * Curated list of motivational messages for daily inspiration
 */

const MOTIVATIONAL_MESSAGES = [
  'Small steps still move you forward.',
  'Focus on progress, not perfection.',
  'One clear goal can change your whole day.',
  'Do the important thing first.',
  'Your focus today shapes your tomorrow.',
  'Consistency beats intensity.',
  'Progress over perfection, always.',
  'You are capable of amazing things.',
  'Every moment is a chance to refocus.',
  'Simplicity is the ultimate sophistication.',
  'Deep work creates real impact.',
  'What gets measured gets managed.',
  "You've got this.",
  'Think less, do more.',
  'Excellence is a habit, not an act.',
];

/**
 * Get a random motivational message
 */
export function getRandomMotivationalMessage(): string {
  const randomIndex = Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length);
  return MOTIVATIONAL_MESSAGES[randomIndex];
}

/**
 * Get a motivational message based on index
 */
export function getMotivationalMessageByIndex(index: number): string {
  const safeIndex = index % MOTIVATIONAL_MESSAGES.length;
  return MOTIVATIONAL_MESSAGES[safeIndex];
}

/**
 * Get all motivational messages
 */
export function getAllMotivationalMessages(): string[] {
  return [...MOTIVATIONAL_MESSAGES];
}

/**
 * Get message count
 */
export function getMessageCount(): number {
  return MOTIVATIONAL_MESSAGES.length;
}

/**
 * Get a message based on day (for consistent daily message)
 * Uses the day of year to pick a message
 */
export function getMessageByDay(date: Date = new Date()): string {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  return getMotivationalMessageByIndex(dayOfYear);
}
