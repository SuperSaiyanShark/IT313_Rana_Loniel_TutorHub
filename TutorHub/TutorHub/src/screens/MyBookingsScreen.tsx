
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function MyBookingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>No bookings yet.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8FAFC' },
  text: { fontSize: 15, color: '#64748B' },
});