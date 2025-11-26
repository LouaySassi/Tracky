/**
 * Pay Period Utilities
 * Handles pay period calculations (25th to 25th of each month)
 */

export interface PayPeriod {
  key: string; // Format: "2024-11-25" (start date)
  startDate: Date;
  endDate: Date;
  label: string; // Format: "Nov 25 - Dec 24, 2024"
}

/**
 * Get the current pay period based on today's date
 * Pay period runs from 25th of one month to 24th of next month
 */
export function getCurrentPayPeriod(): PayPeriod {
  const now = new Date();
  const currentDay = now.getDate();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  let startDate: Date;
  let endDate: Date;

  if (currentDay >= 25) {
    // We're in the period that started on the 25th of this month
    startDate = new Date(currentYear, currentMonth, 25);
    endDate = new Date(currentYear, currentMonth + 1, 24);
  } else {
    // We're in the period that started on the 25th of last month
    startDate = new Date(currentYear, currentMonth - 1, 25);
    endDate = new Date(currentYear, currentMonth, 24);
  }

  const key = formatPayPeriodKey(startDate);
  const label = formatPayPeriodLabel(startDate, endDate);

  return { key, startDate, endDate, label };
}

/**
 * Format pay period key as YYYY-MM-DD (start date)
 */
export function formatPayPeriodKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format pay period label for display
 * Example: "Nov 25 - Dec 24, 2024"
 */
export function formatPayPeriodLabel(startDate: Date, endDate: Date): string {
  const startMonth = startDate.toLocaleDateString('en-US', { month: 'short' });
  const startDay = startDate.getDate();
  const endMonth = endDate.toLocaleDateString('en-US', { month: 'short' });
  const endDay = endDate.getDate();
  const year = endDate.getFullYear();

  return `${startMonth} ${startDay} - ${endMonth} ${endDay}, ${year}`;
}

/**
 * Navigate to previous pay period
 */
export function getPreviousPayPeriod(currentKey: string): PayPeriod {
  const startDate = parsePayPeriodKey(currentKey);
  // Go back one month
  const prevStartDate = new Date(startDate);
  prevStartDate.setMonth(prevStartDate.getMonth() - 1);
  
  const prevEndDate = new Date(prevStartDate);
  prevEndDate.setMonth(prevEndDate.getMonth() + 1);
  prevEndDate.setDate(24);

  const key = formatPayPeriodKey(prevStartDate);
  const label = formatPayPeriodLabel(prevStartDate, prevEndDate);

  return { key, startDate: prevStartDate, endDate: prevEndDate, label };
}

/**
 * Navigate to next pay period
 */
export function getNextPayPeriod(currentKey: string): PayPeriod {
  const startDate = parsePayPeriodKey(currentKey);
  // Go forward one month
  const nextStartDate = new Date(startDate);
  nextStartDate.setMonth(nextStartDate.getMonth() + 1);
  
  const nextEndDate = new Date(nextStartDate);
  nextEndDate.setMonth(nextEndDate.getMonth() + 1);
  nextEndDate.setDate(24);

  const key = formatPayPeriodKey(nextStartDate);
  const label = formatPayPeriodLabel(nextStartDate, nextEndDate);

  return { key, startDate: nextStartDate, endDate: nextEndDate, label };
}

/**
 * Parse pay period key back to Date
 */
export function parsePayPeriodKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Get pay period from a key
 */
export function getPayPeriodFromKey(key: string): PayPeriod {
  const startDate = parsePayPeriodKey(key);
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + 1);
  endDate.setDate(24);

  const label = formatPayPeriodLabel(startDate, endDate);

  return { key, startDate, endDate, label };
}
