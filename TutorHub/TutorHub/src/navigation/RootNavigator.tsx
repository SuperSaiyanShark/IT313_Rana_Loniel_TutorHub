import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '@/context/authContext';
import { useSessions } from '@/hooks/useSessions';
import { SplashScreen } from '@/screens/SplashScreen';
import { BookSessionScreen } from '@/screens/BookSessionScreen';
import { SessionDetailsScreen } from '@/screens/SessionDetailsScreen';
import { AuthStack } from './AuthStack';
import { AppTabs } from './AppTabs';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { session, loading } = useAuth();
  const { data: sessions = [] } = useSessions();

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#11185A' },
        headerTintColor: '#FFFFFF',
      }}
    >
      {session ? (
        <>
          <Stack.Screen
            name="AppTabs"
            component={AppTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SessionDetails"
            component={SessionDetailsScreen}
            options={({ route }) => {
              const target = sessions.find((s) => s.id === route.params.sessionId);
              return { title: target?.subject ?? 'Session Details' };
            }}
          />
          <Stack.Screen
            name="BookSession"
            component={BookSessionScreen}
            options={({ route }) => {
              const target = sessions.find((s) => s.id === route.params.sessionId);
              return {
                presentation: 'modal',
                title: target ? `Book ${target.subject}` : 'Book Session',
              };
            }}
          />
        </>
      ) : (
        <Stack.Screen
          name="Auth"
          component={AuthStack}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
}