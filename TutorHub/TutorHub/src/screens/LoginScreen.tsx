import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { AuthStackParamList } from '@/navigation/types';
import { signInWithEmail } from '@/services/authApi';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin() {
    const trimmedEmail = email.trim();
    const nextEmailError =
      !trimmedEmail || !trimmedEmail.includes('@')
        ? 'Enter a valid email address.'
        : undefined;
    const nextPasswordError =
      password.length < 6 ? 'Password must be at least 6 characters.' : undefined;

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setFormError(null);

    if (nextEmailError || nextPasswordError) {
      return;
    }

    setSubmitting(true);
    try {
      await signInWithEmail(trimmedEmail, password);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>TutorHub</Text>
        <Text style={styles.subtitle}>Sign in to book a peer tutor.</Text>

        <FormField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@ustp.edu.ph"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          error={emailError}
        />

        <FormField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="At least 6 characters"
          secureTextEntry
          error={passwordError}
        />

        {formError ? <Text style={styles.formError}>{formError}</Text> : null}

        <PrimaryButton
          title={submitting ? 'Signing in...' : 'Log in'}
          onPress={() => {
            void handleLogin();
          }}
          disabled={submitting}
        />

        <View style={styles.footerRow}>
          <Pressable onPress={() => navigation.navigate('Register')}>
            <Text style={styles.link}>New here? Create an account</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F8FAFC' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 16 },
  title: { fontSize: 30, fontWeight: '800', color: '#11185A' },
  subtitle: { fontSize: 15, color: '#475569', marginTop: -8 },
  formError: { color: '#DC2626', fontSize: 14, fontWeight: '600' },
  footerRow: { alignItems: 'center', marginTop: 8 },
  link: { color: '#11185A', fontWeight: '700', fontSize: 14 },
});