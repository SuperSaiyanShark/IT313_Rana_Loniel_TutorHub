import React, { useCallback, useState} from 'react';
import { FlatList, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SessionCard } from './src/components/SessionCard';
import { STARTER_SESSIONS } from './src/data/sessions';
import { TutorSession } from './src/types/tutoring';

export default function App(){
  const [sessions, setSessions] = useState<TutorSession[]>(STARTER_SESSIONS);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = useCallback(()=>{
    setRefreshing(true);
    setSessions([...STARTER_SESSIONS]);
    setRefreshing(false);
  },[]);

  const handlePressSession = useCallback((sessionId: number)=>{
    void sessionId;
  },[]);

  const renderItem = useCallback(
  ({item}: {item:TutorSession})=>(
    <SessionCard session={item} booked={false} onPress={handlePressSession}/>
  ),
  [handlePressSession],
  );

return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#11185A" />
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>TutorHub</Text>
      </View>

      <FlatList
        data={sessions}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <Text style={styles.countHeader}>
            {sessions.length} {sessions.length === 1 ? 'session' : 'sessions'} this week
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No sessions match your search.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#F8FAFC',
  },
  headerBar:{
    backgroundColor: '#11185A',
    paddingHorizontal:16,
    paddingVertical:14,
  },
  headerTitle:{
    color:'#FFFFFF',
    fontSize:20,
    fontWeight:'700',
  },
  listContent:{
    padding:16,
    flexGrow:1,
  },
  separator:{
    height:12,
  },
  countHeader:{
    fontSize:13,
    fontWeight:'600',
    color:'#475569',
    marginBottom:10,
  },
  emptyText:{
    textAlign:'center',
    color:'#64748b',
    fontSize:14,
    marginTop:32,
  },
});