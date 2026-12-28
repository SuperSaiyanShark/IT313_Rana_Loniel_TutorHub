import { Category, TutorSession } from '../types/tutoring';

export type CategoryFilter = 'All' | Category;

export const CATEGORIES: CategoryFilter[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export function filterSessions(
  sessions: TutorSession[],
  query: string,
  category: CategoryFilter,
): TutorSession[] {
  const normalizedQuery = query.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesCategory = category === 'All' || session.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const matchesSubject = session.subject.toLowerCase().includes(normalizedQuery);
    const matchesTutor = session.tutor.toLowerCase().includes(normalizedQuery);
    return matchesSubject || matchesTutor;
  });
}