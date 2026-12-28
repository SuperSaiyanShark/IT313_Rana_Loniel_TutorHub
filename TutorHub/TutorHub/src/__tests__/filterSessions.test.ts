import { filterSessions } from '@/utils/filterSessions';
import { TutorSession } from '@/types/tutoring';

function makeSession(
  overrides: Partial<TutorSession> & Pick<TutorSession, 'id' | 'subject' | 'category'>,
): TutorSession {
  return {
    tutor: 'Tutor',
    description: 'Campus tutoring session',
    day: 'Mon',
    start_time: '15:00',
    end_time: '16:30',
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
    tutor: 'Alex Santos',
    category: 'Programming',
    description: 'Linked lists and trees',
  }),
  makeSession({
    id: 2,
    subject: 'Calculus I',
    tutor: 'Maria Cruz',
    category: 'Math',
    description: 'Derivatives and limits',
  }),
  makeSession({
    id: 3,
    subject: 'Web Development',
    tutor: 'Ken Reyes',
    category: 'Programming',
    description: 'React Native and TypeScript',
  }),
];

describe('filterSessions', () => {
  it('returns all sessions when query is empty and category is All', () => {
    expect(filterSessions(sessions, '', 'All')).toHaveLength(3);
  });

  it('filters by search query (case-insensitive)', () => {
    const result = filterSessions(sessions, 'data', 'All');
    expect(result.map((s) => s.id)).toEqual([1]);
  });

  it('filters by category', () => {
    const result = filterSessions(sessions, '', 'Programming');
    expect(result.map((s) => s.id)).toEqual([1, 3]);
  });

  it('combines search query and category filter', () => {
    const result = filterSessions(sessions, 'web', 'Programming');
    expect(result.map((s) => s.id)).toEqual([3]);
  });

  it('returns an empty array when nothing matches', () => {
    expect(filterSessions(sessions, 'calculus', 'Programming')).toEqual([]);
  });


});