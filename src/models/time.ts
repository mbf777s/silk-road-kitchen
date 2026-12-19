// Times are "HH:MM" strings and days are "YYYY-MM-DD" strings, in the phone's local time.

export function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function fromMinutes(total: number): string {
  const day = ((total % 1440) + 1440) % 1440; // wrap around midnight
  const h = Math.floor(day / 60);
  const m = day % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// 17:00, 17:30 ... 21:00
export const timeSlots: string[] = [];
for (let m = toMinutes('17:00'); m <= toMinutes('21:00'); m += 30) timeSlots.push(fromMinutes(m));

export function dayKey(date: Date): string {
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${mm}-${dd}`;
}

// The moment a booking starts, as a Date.
export function startOf(day: string, time: string): Date {
  const [y, mo, d] = day.split('-').map(Number);
  const [h, mi] = time.split(':').map(Number);
  return new Date(y, mo - 1, d, h, mi);
}

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2026-12-25" -> "Friday, Dec 25", or "Fri, Dec 25" when short
export function dayLabel(day: string, short = false): string {
  const date = startOf(day, '00:00');
  const weekday = weekdays[date.getDay()];
  return `${short ? weekday.slice(0, 3) : weekday}, ${months[date.getMonth()]} ${date.getDate()}`;
}

// Today and the next 6 days.
export function nextDays(now: Date, count = 7): string[] {
  const days: string[] = [];
  for (let i = 0; i < count; i++) {
    days.push(dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)));
  }
  return days;
}

// The coming Friday (today, if today is Friday).
export function comingFriday(now: Date): string {
  const ahead = (5 - now.getDay() + 7) % 7;
  return dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() + ahead));
}
