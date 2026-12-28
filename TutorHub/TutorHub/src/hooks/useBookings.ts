import { useQuery } from '@tanstack/react-query';
import { fetchBookings } from '@/services/bookingsApi';

export const BOOKINGS_QUERY_KEY = ['bookings'] as const;

export function useBookings(enabled = true) {
  return useQuery({
    queryKey: BOOKINGS_QUERY_KEY,
    queryFn: fetchBookings,
    staleTime: 30_000,
    enabled,
  });
}