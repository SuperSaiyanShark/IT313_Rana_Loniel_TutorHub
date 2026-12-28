import React, { useCallback, useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StatusView } from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
import { Booking, TutorSession } from '@/types/tutoring';

type BookingsNavProp = NativeStackNavigationProp<RootStackParamList>;

export function MyBookingsScreen() {
  const navigation = useNavigation<BookingsNavProp>();
  const {
    data: bookings = [],
    isLoading,
    isError,
    isRefetching,
    refetch,
  } = useBookings();
  const { data: sessions = [] } = useSessions();

  const sessionById = useMemo(
    () => new Map<number, TutorSession>(sessions.map((s) => [s.id, s])),
    [sessions],
  );

  const handleRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  const renderItem = useCallback(
    ({ item }: { item: Booking }) => {
      const session = sessionById.get(item.session_id);

      return (
        <Pressable
          onPress={() => navigation.navigate('SessionDetails', { sessionId: item.session_id })}
          style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
          <View style={styles.cardTop}>
            <Text style={styles.subject}>
              {session?.subject ?? `Session #${item.session_id}`}
            </Text>
            <View style={[styles.badge, item.checked_in ? styles.badgeCheckedIn : styles.badgeBooked]}>
              <Text
                style={[
                  styles.badgeText,
                  item.checked_in ? styles.badgeTextCheckedIn : styles.badgeTextBooked,
                ]}
              >
                {item.checked_in ? 'Checked in' : 'Booked'}
              </Text>
            </View>
          </View>

          {session ? (
            <Text style={styles.meta}>
              {session.day} · {session.start_time}–{session.end_time} · {session.room}
            </Text>
          ) : null}

          <Text style={styles.topic} numberOfLines={2}>
            {item.topic}
          </Text>
          <Text style={styles.studentId}>Student ID: {item.student_id}</Text>
        </Pressable>
      );
    },
    [navigation, sessionById],
  );

  if (isLoading && bookings.length === 0) {
    return <StatusView mode="loading" message="Loading bookings..." />;
  }

  if (isError && bookings.length === 0) {
    return (
      <StatusView
        mode="error"
        message="Could not load bookings. Check your connection."
        onRetry={handleRefresh}
      />
    );
  }

  return (
    <FlatList
      data={bookings}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      refreshing={isRefetching}
      onRefresh={handleRefresh}
      contentContainerStyle={styles.listContent}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={
        <StatusView mode="empty" message="No bookings yet." />
      }
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
    flexGrow: 1,
    backgroundColor: '#F8FAFC',
  },
  separator: {
    height: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  pressed: {
    opacity: 0.9,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  subject: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeBooked: {
    backgroundColor: '#DBEAFE',
  },
  badgeTextBooked: {
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: '700',
  },
  badgeCheckedIn: {
    backgroundColor: '#DCFCE7',
  },
  badgeTextCheckedIn: {
    color: '#15803D',
    fontSize: 12,
    fontWeight: '700',
  },
  meta: {
    fontSize: 13,
    color: '#475569',
  },
  topic: {
    fontSize: 14,
    color: '#1E293B',
  },
  studentId: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
});