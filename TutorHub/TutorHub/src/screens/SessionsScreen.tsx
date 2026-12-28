import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FilterChip } from '../components/FilterChip';
import { SessionCard } from '../components/SessionCard';
import { STARTER_SESSIONS } from '../data/sessions';
import { RootStackParamList } from '../navigation/types';
import { TutorSession } from '../types/tutoring';
import { CATEGORIES, CategoryFilter, filterSessions } from '../utils/filterSessions';

type SessionsNavProp = NativeStackNavigationProp<RootStackParamList>;

export function SessionsScreen() {
  const navigation = useNavigation<SessionsNavProp>();
  const [sessions, setSessions] = useState<TutorSession[]>(STARTER_SESSIONS);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [refreshing, setRefreshing] = useState(false);

  const filteredSessions = useMemo(
    () => filterSessions(sessions, query, category),
    [sessions, query, category],
  );

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setSessions([...STARTER_SESSIONS]);
    setRefreshing(false);
  }, []);

  const handlePressSession = useCallback(
    (sessionId: number) => {
      navigation.navigate('SessionDetails', { sessionId });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: TutorSession }) => (
      <SessionCard session={item} booked={false} onPress={handlePressSession} />
    ),
    [handlePressSession],
  );

  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search subject or tutor"
          placeholderTextColor="#64748B"
          style={styles.searchInput}
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="while-editing"
        />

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
        refreshing={refreshing}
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
          <Text style={styles.emptyText}>No sessions match your search.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  controls: { paddingTop: 12, paddingBottom: 6, gap: 10 },
  searchInput: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0F172A',
  },
  chipsRow: { paddingHorizontal: 16, gap: 8 },
  listContent: { padding: 16, paddingTop: 8, flexGrow: 1 },
  separator: { height: 12 },
  countHeader: { fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 10 },
  emptyText: { textAlign: 'center', color: '#64748B', fontSize: 14, marginTop: 32 },
});