import React, { useCallback, useMemo } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FilterChip } from '@/components/FilterChip';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import { TutorSession } from '@/types/tutoring';
import { CATEGORIES, filterSessions } from '@/utils/filterSessions';

type SessionsNavProp = NativeStackNavigationProp<RootStackParamList>;

export function SessionsScreen() {
  const navigation = useNavigation<SessionsNavProp>();
  const {
    data: sessions = [],
    isLoading,
    isError,
    isRefetching,
    refetch,
  } = useSessions();

  const query = useFilterStore((state) => state.query);
  const category = useFilterStore((state) => state.category);
  const setQuery = useFilterStore((state) => state.setQuery);
  const setCategory = useFilterStore((state) => state.setCategory);
  const clearFilters = useFilterStore((state) => state.clearFilters);

  const filteredSessions = useMemo(
    () => filterSessions(sessions, query, category),
    [sessions, query, category],
  );

  const hasActiveFilter = query.trim().length > 0 || category !== 'All';

  const handlePressSession = useCallback(
    (sessionId: number) => {
      navigation.navigate('SessionDetails', { sessionId });
    },
    [navigation],
  );

  const handleRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  const renderItem = useCallback(
    ({ item }: { item: TutorSession }) => (
      <SessionCard session={item} booked={false} onPress={handlePressSession} />
    ),
    [handlePressSession],
  );

  if (isLoading && sessions.length === 0) {
    return <StatusView mode="loading" message="Loading sessions..." />;
  }

  if (isError && sessions.length === 0) {
    return (
      <StatusView
        mode="error"
        message="Could not load tutoring sessions. Check your connection."
        onRetry={handleRefresh}
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        <View style={styles.searchRow}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search subject or tutor"
            placeholderTextColor="#64748B"
            style={styles.searchInput}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {hasActiveFilter ? (
            <Pressable onPress={clearFilters} style={styles.clearBtn}>
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {CATEGORIES.map((item) => (
            <FilterChip
              key={item}
              label={item}
              selected={category === item}
              onPress={() => setCategory(item)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredSessions}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        refreshing={isRefetching}
        onRefresh={handleRefresh}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <Text style={styles.countHeader}>
            {filteredSessions.length}{' '}
            {filteredSessions.length === 1 ? 'session' : 'sessions'} this week
          </Text>
        }
        ListEmptyComponent={
          <StatusView mode="empty" message="No sessions match your search." />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  controls: { paddingTop: 12, paddingBottom: 6, gap: 10 },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 16 },
  searchInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0F172A',
  },
  clearBtn: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  clearText: { fontSize: 13, fontWeight: '700', color: '#0F172A' },
  chipsRow: { paddingHorizontal: 16, gap: 8 },
  listContent: { padding: 16, paddingTop: 8, flexGrow: 1 },
  separator: { height: 12 },
  countHeader: { fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 10 },
});