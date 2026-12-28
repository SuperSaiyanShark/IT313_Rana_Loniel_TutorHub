import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { STARTER_SESSIONS } from '../data/sessions';
import { BookSessionScreen } from '../screens/BookSessionScreen';
import { SessionDetailsScreen } from '../screens/SessionDetailsScreen';
import { AppTabs } from './AppTabs';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#11185A' },
        headerTintColor: '#FFFFFF',
      }}
    >
      <Stack.Screen
        name="AppTabs"
        component={AppTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SessionDetails"
        component={SessionDetailsScreen}
        options={({ route }) => {
          const session = STARTER_SESSIONS.find((s) => s.id === route.params.sessionId);
          return { title: session?.subject ?? 'Session Details' };
        }}
      />
      <Stack.Screen
        name="BookSession"
        component={BookSessionScreen}
        options={({ route }) => {
          const session = STARTER_SESSIONS.find((s) => s.id === route.params.sessionId);
          return {
            presentation: 'modal',
            title: session ? `Book ${session.subject}` : 'Book Session',
          };
        }}
      />
    </Stack.Navigator>
  );
}