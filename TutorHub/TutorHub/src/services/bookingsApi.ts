import { supabase } from '@/services/supabase';
import { Booking } from '@/types/tutoring';

export type CreateBookingInput = {
  sessionId: number;
  studentId: string;
  topic: string;
};

export async function fetchBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.log('fetchBookings error:', error.message, error.code);
    throw new Error(error.message || 'Failed to load bookings.');
  }
  
  console.log('fetchBookings rows:', data?.length ?? 0);
  return (data ?? []) as Booking[];
}

export async function createBooking(input: CreateBookingInput): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .insert({
      session_id: input.sessionId,
      student_id: input.studentId.trim(),
      topic: input.topic.trim(),
    })
    .select('*')
    .single();

  if (error) {
    if (error.code === '23505') {
      throw new Error('You have already booked this session.');
    }
    throw new Error(error.message || 'Could not save booking.');
  }

  return data as Booking;
}

export async function checkInBooking(bookingId: number): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .update({ checked_in: true })
    .eq('id', bookingId)
    .select('*')
    .single();

  if (error) {
    throw new Error(error.message || 'Could not check in.');
  }

  return data as Booking;
}

export async function deleteBooking(bookingId: number): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', bookingId);

  if (error) {
    throw new Error(error.message || 'Could not cancel booking.');
  }
}