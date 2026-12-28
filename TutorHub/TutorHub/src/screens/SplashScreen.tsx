import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TutorHub</Text>
      <ActivityIndicator size="large" color="#FFFFFF" />
      <Text style={styles.caption}>Restoring your session...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#11185A',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  title: { fontSize: 30, fontWeight: '800', color: '#FFFFFF' },
  caption: { fontSize: 14, color: '#CBD5E1' },
});