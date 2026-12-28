import { supabase } from '@/services/supabase';
import { TutorSession } from '@/types/tutoring';

export async function fetchSessions(): Promise<TutorSession[]> {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.log('fetchSessions error:', error.message, error.code);
    throw new Error(error.message || 'Failed to load sessions.');
  }

  return (data ?? []) as TutorSession[];
}

export async function fetchSessionById(
  sessionId: number,
): Promise<TutorSession | null> {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .eq('id', sessionId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message || 'Failed to load session details.');
  }

  return (data as TutorSession | null) ?? null;
}