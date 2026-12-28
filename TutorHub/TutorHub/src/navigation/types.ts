import { NavigatorScreenParams } from '@react-navigation/native';

export type AppTabsParamList = {
  Sessions: undefined;
  MyBookings: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  AppTabs: NavigatorScreenParams<AppTabsParamList>;
  SessionDetails: { sessionId: number };
  BookSession: { sessionId: number };
};