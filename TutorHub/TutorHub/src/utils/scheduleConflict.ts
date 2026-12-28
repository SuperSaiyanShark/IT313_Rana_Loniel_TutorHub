import { Booking, TutorSession } from '@/types/tutoring';

function toMinutes(hhmm: string): number {
  const [hours, minutes] = hhmm.split(':').map(Number);
  return hours * 60 + minutes;
}

export function hasConflict(
  target: Pick<TutorSession, 'id' | 'day' | 'start_time' | 'end_time'>,
  bookings: Booking[],
  sessions: TutorSession[],
): boolean {
  const sessionById = new Map(sessions.map((s) => [s.id, s]));
  const targetStart = toMinutes(target.start_time);
  const targetEnd = toMinutes(target.end_time);

  return bookings.some((booking) => {
    if (booking.session_id === target.id) return false;
    const existing = sessionById.get(booking.session_id);
    if (!existing || existing.day !== target.day) return false;

    const existingStart = toMinutes(existing.start_time);
    const existingEnd = toMinutes(existing.end_time);
    return targetStart < existingEnd && targetEnd > existingStart;
  });
}