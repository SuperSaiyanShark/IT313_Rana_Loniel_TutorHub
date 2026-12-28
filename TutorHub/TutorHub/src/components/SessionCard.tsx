import React from 'react';
import {Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import { TutorSession } from '../types/tutoring';
import { formatScheduleLabel } from '../utils/formatSchedule';

type SessionCardProps = {
    session: TutorSession;
    booked: boolean;
    onPress: (sessionId: number) => void;
};

export function SessionCard({ session, booked, onPress}: SessionCardProps){
    const initial = session.subject.trim().charAt(0).toUpperCase() || '?';
    const schedule = formatScheduleLabel(session.day, session.start_time);

    return (
        <Pressable
            onPress={()=> onPress(session.id)}
            style={({pressed})=>[styles.card, styles.shadow, pressed && styles.cardPressed]}
            accessibilityRole="button"
            accessibilityLabel={'Open ${session.subject'}
        >
            <View style={[styles.avatar, {backgroundColor: session.color}]}>
                <Text style={styles.avatarText}>{initial}</Text>
            </View>

            <View style={styles.body}>
                <View style={styles.titleRow}>
                    <Text style={styles.subject} numberOfLines={1}>
                        {session.subject}
                    </Text>
                    {booked && (
                        <View style={styles.bookedBadge}>
                            <Text style={styles.bookedText}>Booked</Text>
                        </View>
                    )}
                </View>
                <Text style={styles.meta} numberOfLines={1}>
                    {session.category} Â· {schedule}
                </Text>

                <Text style={styles.description} numberOfLines={2}>
                    {session.description}
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    gap: 12,
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  shadow: {
    ...Platform.select({
      ios: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
      default: {},
    }),
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  body: {
    flex: 1,
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  subject: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  bookedBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  bookedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400E',
  },
  meta: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    color: '#334155',
  },
});