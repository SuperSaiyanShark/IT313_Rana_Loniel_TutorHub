import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '@/components/FormField';
import { StatusView } from '@/components/StatusView';
import { useBookSession } from '@/hooks/useBookSession';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
import { hasConflict } from '@/utils/scheduleConflict';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

type FormErrors = {
  studentId?: string;
  topic?: string;
};

const STUDENT_ID_REGEX = /^\d{10}$/;

export function BookSessionScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;

  const { data: sessions = [], isLoading: sessionsLoading } = useSessions();
  const { data: bookings = [] } = useBookings();
  const { bookSession } = useBookSession();

  const session = useMemo(
    () => sessions.find((s) => s.id === sessionId),
    [sessions, sessionId],
  );

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const alreadyBooked = useMemo(
    () => bookings.some((b) => b.session_id === sessionId),
    [bookings, sessionId],
  );

  const conflict = useMemo(
    () => (session ? hasConflict(session, bookings, sessions) : false),
    [session, bookings, sessions],
  );

  const noSeats = session ? session.seats <= 0 : false;
  const submitBlocked =
    bookSession.isPending || alreadyBooked || conflict || noSeats;

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    const trimmedId = studentId.trim();
    const trimmedTopic = topic.trim();

    if (!STUDENT_ID_REGEX.test(trimmedId)) {
      nextErrors.studentId = 'A student ID has 10 digits.';
    }
    if (trimmedTopic.length < 5) {
      nextErrors.topic = 'Describe the topic in at least 5 characters.';
    }
    return nextErrors;
  }

  function handleSubmit() {
    if (!session || submitBlocked) {
      return;
    }

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const trimmedId = studentId.trim();
    const trimmedTopic = topic.trim();

    bookSession.mutate(
      {
        sessionId: session.id,
        studentId: trimmedId,
        topic: trimmedTopic,
      },
      {
        onSuccess: () => {
          Alert.alert(
            'Booking confirmed',
            `${session.subject} booked for Student ID ${trimmedId}.`,
            [{ text: 'OK', onPress: () => navigation.goBack() }],
          );
        },
        onError: (err) => {
          Alert.alert(
            'Could not save booking',
            err instanceof Error ? err.message : 'Please try again.',
          );
        },
      },
    );
  }

  if (sessionsLoading && !session) {
    return <StatusView mode="loading" message="Loading session..." />;
  }

  if (!session) {
    return <StatusView mode="empty" message="Session not found." />;
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Book {session.subject}</Text>
        <Text style={styles.meta}>
          {session.day} · {session.start_time}–{session.end_time} · {session.room}
        </Text>

        {alreadyBooked ? (
          <Text style={styles.notice}>You already have a booking for this session.</Text>
        ) : conflict ? (
          <Text style={styles.notice}>
            This overlaps with another session already in your bookings.
          </Text>
        ) : noSeats ? (
          <Text style={styles.notice}>No seats remaining for this session.</Text>
        ) : null}

        <FormField
          label="Student ID"
          value={studentId}
          onChangeText={(text) => {
            setStudentId(text.replace(/[^\d]/g, ''));
            if (errors.studentId) {
              setErrors((prev) => ({ ...prev, studentId: undefined }));
            }
          }}
          placeholder="2023100000"
          keyboardType="number-pad"
          maxLength={10}
          error={errors.studentId}
        />

        <FormField
          label="What do you need help with?"
          value={topic}
          onChangeText={(text) => {
            setTopic(text);
            if (errors.topic) {
              setErrors((prev) => ({ ...prev, topic: undefined }));
            }
          }}
          placeholder="Linked lists, exam review, or specific exercises"
          multiline
          error={errors.topic}
        />

        <View style={styles.actions}>
          <Pressable
            onPress={handleSubmit}
            disabled={submitBlocked}
            style={({ pressed }) => [
              styles.submitBtn,
              submitBlocked && styles.disabledBtn,
              pressed && !submitBlocked && styles.pressed,
            ]}
          >
            <Text style={styles.submitText}>
              {bookSession.isPending ? 'Saving booking...' : 'Confirm booking'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [styles.cancelBtn, pressed && styles.pressed]}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    padding: 20,
    gap: 16,
    flexGrow: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  meta: {
    fontSize: 14,
    color: '#475569',
    marginTop: -10,
  },
  notice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#B45309',
    backgroundColor: '#FEF3C7',
    padding: 12,
    borderRadius: 10,
  },
  actions: {
    marginTop: 8,
    gap: 10,
  },
  submitBtn: {
    backgroundColor: '#11185A',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabledBtn: {
    opacity: 0.5,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelBtn: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
  },
  cancelText: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.88,
  },
});