/**
 * Today's date in India as YYYY-MM-DD, the same format a date input uses.
 * The server runs in UTC, so its own "today" is wrong until 5:30 am in India.
 */
export function todayInIndia(now: Date = new Date()): string {
  // The en-CA locale formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
