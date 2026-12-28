import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BOOKINGS_QUERY_KEY } from '@/hooks/useBookings';
import {
  checkInBooking,
  createBooking,
  CreateBookingInput,
  deleteBooking,
} from '@/services/bookingsApi';

export function useBookSession() {
  const queryClient = useQueryClient();

  const bookMutation = useMutation({
    mutationFn: (input: CreateBookingInput) => createBooking(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEY });
    },
  });

  const checkInMutation = useMutation({
    mutationFn: (bookingId: number) => checkInBooking(bookingId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEY });
    },
  });

  const cancelMutation = useMutation({
    mutationFn: (bookingId: number) => deleteBooking(bookingId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEY });
    },
  });

  return {
    bookSession: bookMutation,
    checkIn: checkInMutation,
    cancelBooking: cancelMutation,
  };
}