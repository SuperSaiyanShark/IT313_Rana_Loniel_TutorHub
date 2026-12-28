import React, { useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '@/context/authContext';
import { useBookings } from '@/hooks/useBookings';
import { useProfileStore } from '@/store/useProfileStore';
import { signOutUser } from '@/services/authApi';

type PermissionState = 'idle' | 'granted' | 'denied' | 'blocked';

export function ProfileScreen() {
  const { session } = useAuth();
  const { data: bookings = [] } = useBookings();
  const userId = session?.user.id ?? '';
  const photoUri = useProfileStore((s) => (userId ? s.photosByUser[userId] ?? null : null));
  const setPhotoUri = useProfileStore((s) => s.setPhotoUri);

  const [cameraStatus, setCameraStatus] = useState<PermissionState>('idle');
  const [signingOut, setSigningOut] = useState(false);

  const checkedInCount = bookings.filter((b) => b.checked_in).length;

  async function handleChoosePhoto() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      if (!perm.canAskAgain) {
        Alert.alert(
          'Photos permission blocked',
          'Open Settings to allow access to your photo library.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ],
        );
      } else {
        Alert.alert('Permission needed', 'Allow photo library access to choose a profile photo.');
      }
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (result.canceled) return;
    if (userId) {
    setPhotoUri(userId, result.assets[0].uri);
}
  }

  async function handleTakePhoto() {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      if (!perm.canAskAgain) {
        setCameraStatus('blocked');
      } else {
        setCameraStatus('denied');
      }
      return;
    }

    setCameraStatus('granted');

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (result.canceled) return;
    if (userId) {
    setPhotoUri(userId, result.assets[0].uri);
    }
  }

  async function handleLogOut() {
    try {
      setSigningOut(true);
      await signOutUser();
    } catch {
      Alert.alert('Sign out failed', 'Please try again.');
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.avatarRing}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.avatar} />
        ) : (
          <Text style={styles.noPhotoText}>No photo</Text>
        )}
      </View>

      <Text style={styles.email}>{session?.user.email ?? 'Signed in'}</Text>
      <Text style={styles.stats}>
        {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'} · {checkedInCount} checked in
      </Text>

      <View style={styles.buttonRow}>
        <Pressable
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
          onPress={handleChoosePhoto}
        >
          <Text style={styles.primaryBtnText}>Choose photo</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed]}
          onPress={handleTakePhoto}
        >
          <Text style={styles.secondaryBtnText}>Take photo</Text>
        </Pressable>
      </View>

      {cameraStatus === 'denied' && (
        <View style={styles.permissionCard}>
          <Text style={styles.permissionLabel}>Camera permission</Text>
          <Text style={styles.permissionText}>
            Denied. Tap Take photo again and allow camera access.
          </Text>
        </View>
      )}

      {cameraStatus === 'blocked' && (
        <View style={styles.permissionCard}>
          <Text style={styles.permissionLabel}>Camera permission</Text>
          <Text style={styles.permissionText}>Blocked. Open Settings to allow it.</Text>
          <Pressable onPress={() => Linking.openSettings()} style={styles.settingsLink}>
            <Text style={styles.settingsLinkText}>Open Settings</Text>
          </Pressable>
        </View>
      )}

      <Pressable
        disabled={signingOut}
        onPress={handleLogOut}
        style={({ pressed }) => [styles.logoutBtn, pressed && styles.pressed]}
      >
        <Text style={styles.logoutText}>{signingOut ? 'Logging out...' : 'Log out'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 24,
  },
  avatarRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#F59E0B',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginTop: 16,
    marginBottom: 16,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  noPhotoText: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
  },
  email: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  stats: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 16,
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: '#11185A',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#11185A',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#11185A',
    fontWeight: '600',
    fontSize: 14,
  },
  permissionCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 20,
  },
  permissionLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 2,
  },
  permissionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  settingsLink: {
    marginTop: 8,
  },
  settingsLinkText: {
    color: '#11185A',
    fontWeight: '600',
    fontSize: 14,
  },
  logoutBtn: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  logoutText: {
    color: '#DC2626',
    fontWeight: '600',
    fontSize: 15,
  },
  pressed: {
    opacity: 0.75,
  },
});