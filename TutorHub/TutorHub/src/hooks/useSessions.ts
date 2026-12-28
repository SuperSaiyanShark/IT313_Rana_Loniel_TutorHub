import { useCallback, useEffect, useState } from 'react';
import { fetchSessions } from '@/services/sessionsApi';
import { TutorSession } from '@/types/tutoring';

export function useSessions() {
  const [sessions, setSessions] = useState<TutorSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSessions();
      setSessions(data);
    } catch {
      setError('Could not load tutoring sessions.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { sessions, loading, error, refetch: load };
}