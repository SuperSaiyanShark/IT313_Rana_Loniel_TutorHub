import { hasConflict } from '@/utils/scheduleConflict';
import { Booking, TutorSession } from '@/types/tutoring';

function makeSession(
  overrides: Partial<TutorSession> &
    Pick<TutorSession, 'id' | 'subject' | 'day' | 'start_time' | 'end_time'>,
): TutorSession {
  return {
    tutor: 'Tutor',
    category: 'Programming',
    description: 'Campus tutoring session',
    room: 'ICT Lab 2',
    lat: 8.4856,
    lng: 124.6565,
    seats: 5,
    color: '#11185A',
    ...overrides,
  };
}

const sessions: TutorSession[] = [
  makeSession({
    id: 1,
    subject: 'Data Structures',
    day: 'Mon',
    start_time: '15:00',
    end_time: '16:30',
    room: 'ICT Lab 2',
  }),
  makeSession({
    id: 2,
    subject: 'Algorithms',
    day: 'Mon',
    start_time: '16:00',
    end_time: '17:30',
    room: 'ICT Lab 3',
  }),
  makeSession({
    id: 3,
    subject: 'Databases',
    day: 'Mon',
    start_time: '16:30',
    end_time: '18:00',
    room: 'ICT Lab 1',
  }),
  makeSession({
    id: 4,
    subject: 'Web Development',
    day: 'Tue',
    start_time: '15:00',
    end_time: '16:30',
    room: 'ICT Lab 4',
  }),
];

const bookings: Booking[] = [
  {
    id: 10,
    user_id: 'user-1',
    session_id: 1,
    student_id: '2022305488',
    topic: 'Linked lists',
    checked_in: false,
    created_at: '2026-12-28T00:00:00Z',
  },
];

describe('hasConflict', () => {
  it('flags overlapping sessions on the same day', () => {
    expect(hasConflict(sessions[1], bookings, sessions)).toBe(true);
  });

  it('allows back-to-back sessions on the same day', () => {
    expect(hasConflict(sessions[2], bookings, sessions)).toBe(false);
  });

  it('allows overlapping times on a different day', () => {
    expect(hasConflict(sessions[3], bookings, sessions)).toBe(false);
  });

  it('ignores the session that is already booked', () => {
    expect(hasConflict(sessions[0], bookings, sessions)).toBe(false);
  });
});