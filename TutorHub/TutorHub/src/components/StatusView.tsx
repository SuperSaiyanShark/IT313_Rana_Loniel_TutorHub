import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from './PrimaryButton';

type StatusViewProps = {
  mode: 'loading' | 'error' | 'empty';
  message: string;
  onRetry?: () => void;
};

export function StatusView({ mode, message, onRetry }: StatusViewProps) {
  return (
    <View style={styles.container}>
      {mode === 'loading' ? (
        <ActivityIndicator size="large" color="#11185A" />
      ) : null}
      <Text style={[styles.message, mode === 'error' && styles.errorMessage]}>
        {message}
      </Text>
      {mode === 'error' && onRetry ? (
        <PrimaryButton title="Retry" onPress={onRetry} style={styles.retryBtn} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  message: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
  errorMessage: {
    color: '#B91C1C',
    fontWeight: '600',
  },
  retryBtn: {
    minWidth: 140,
  },
});