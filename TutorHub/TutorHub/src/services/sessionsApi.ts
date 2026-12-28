import { STARTER_SESSIONS } from '@/data/sessions';
import { TutorSession } from '@/types/tutoring';

export async function fetchSessions(): Promise<TutorSession[]> {
  return STARTER_SESSIONS;
}

export async function fetchSessionById(
  sessionId: number,
): Promise<TutorSession | undefined> {
  const sessions = await fetchSessions();
  return sessions.find((session) => session.id === sessionId);
}