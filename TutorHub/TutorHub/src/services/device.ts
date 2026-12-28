import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

export type PermissionOutcome =
  | { status: 'granted' }
  | { status: 'denied' }
  | { status: 'blocked' };

export async function pickLibraryPhoto(): Promise<string | null> {
  const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) {
    return null;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
  });

  if (result.canceled || result.assets.length === 0) {
    return null;
  }

  return result.assets[0].uri;
}

export async function takeCameraPhoto(): Promise<
  { uri: string | null; permission: PermissionOutcome }
> {
  const current = await ImagePicker.getCameraPermissionsAsync();
  let perm = current;

  if (!current.granted && current.canAskAgain) {
    perm = await ImagePicker.requestCameraPermissionsAsync();
  }

  if (perm.granted) {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (result.canceled || result.assets.length === 0) {
      return { uri: null, permission: { status: 'granted' } };
    }
    return { uri: result.assets[0].uri, permission: { status: 'granted' } };
  }

  return {
    uri: null,
    permission: { status: perm.canAskAgain ? 'denied' : 'blocked' },
  };
}

export async function getCurrentCoords(): Promise<
  { coords: { lat: number; lng: number } | null; denied: boolean }
> {
  const perm = await Location.requestForegroundPermissionsAsync();
  if (!perm.granted) {
    return { coords: null, denied: true };
  }

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    coords: {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    },
    denied: false,
  };
}

export async function scheduleSessionReminder(
  subject: string,
  room: string,
  seconds = 5,
): Promise<string | null> {
  const perm = await Notifications.requestPermissionsAsync();
  if (!perm.granted) {
    return null;
  }

  return Notifications.scheduleNotificationAsync({
    content: {
      title: `TutorHub: ${subject}`,
      body: `Session starting soon at ${room}.`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
    },
  });
}

export async function cancelSessionReminder(notificationId: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
}