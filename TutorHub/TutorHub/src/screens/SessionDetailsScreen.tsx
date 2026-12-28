import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { STARTER_SESSIONS } from '../data/sessions';
import { RootStackParamList } from '../navigation/types';
import { formatTime12h } from '../utils/formatSchedule';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const session = STARTER_SESSIONS.find((s) => s.id === sessionId);

  if (!session) {
    return (
      <View style={styles.centered}>
        <Text style={styles.missingText}>Session not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={[styles.banner, { backgroundColor: session.color }]}>
        <Text style={styles.bannerLetter}>{session.subject.charAt(0).toUpperCase()}</Text>
      </View>

      <Text style={styles.subject}>{session.subject}</Text>
      <Text style={styles.meta}>
        {session.category} · {session.seats} seats
      </Text>
      <Text style={styles.description}>{session.description}</Text>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Tutor</Text>
        <Text style={styles.value}>{session.tutor}</Text>

        <Text style={styles.label}>When</Text>
        <Text style={styles.value}>
          {session.day}, {formatTime12h(session.start_time)} – {formatTime12h(session.end_time)}
        </Text>

        <Text style={styles.label}>Where</Text>
        <Text style={styles.value}>{session.room}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
        onPress={() => navigation.navigate('BookSession', { sessionId: session.id })}
      >
        <Text style={styles.primaryBtnText}>Book session</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12, backgroundColor: '#F8FAFC', flexGrow: 1 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  missingText: { fontSize: 15, color: '#475569' },
  banner: {
    height: 110,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerLetter: { color: '#FFFFFF', fontSize: 42, fontWeight: '800' },
  subject: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  meta: { fontSize: 14, color: '#475569', fontWeight: '600' },
  description: { fontSize: 15, lineHeight: 22, color: '#334155' },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  label: { fontSize: 12, color: '#64748B', fontWeight: '600', marginTop: 4 },
  value: { fontSize: 15, color: '#0F172A', fontWeight: '600' },
  primaryBtn: {
    marginTop: 8,
    backgroundColor: '#11185A',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.88 },
}); 