import React, { useState } from 'react';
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
import { FormField } from '../components/FormField';
import { STARTER_SESSIONS } from '../data/sessions';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

type FormErrors = {
  studentId?: string;
  topic?: string;
};

const STUDENT_ID_REGEX = /^\d{10}$/;

export function BookSessionScreen({ route, navigation }: Props) {
  const session = STARTER_SESSIONS.find((s) => s.id === route.params.sessionId);

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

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
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    Alert.alert(
      'Booking confirmed (local preview)',
      `${session?.subject ?? 'Session'} booked for Student ID ${studentId.trim()}.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }],
    );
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
        <Text style={styles.heading}>
          {session ? `Book ${session.subject}` : 'Book Session'}
        </Text>
        {session ? (
          <Text style={styles.meta}>
            {session.day} · {session.start_time}–{session.end_time} · {session.room}
          </Text>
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
            style={({ pressed }) => [styles.submitBtn, pressed && styles.pressed]}
          >
            <Text style={styles.submitText}>Confirm booking</Text>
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