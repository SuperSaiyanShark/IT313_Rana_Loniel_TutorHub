import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { STARTER_SESSIONS } from '../data/sessions';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export function BookSessionScreen({ route, navigation }: Props) {
  const session = STARTER_SESSIONS.find((s) => s.id === route.params.sessionId);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book {session?.subject ?? 'Session'}</Text>
      <Text style={styles.subtitle}>Form fields and validation are added in Step 6.</Text>
      <Pressable style={styles.closeBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.closeText}>Close</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 12, backgroundColor: '#F8FAFC' },
  title: { fontSize: 20, fontWeight: '700', color: '#0F172A' },
  subtitle: { fontSize: 14, color: '#475569' },
  closeBtn: {
    marginTop: 12,
    backgroundColor: '#11185A',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  closeText: { color: '#FFFFFF', fontWeight: '700' },
});