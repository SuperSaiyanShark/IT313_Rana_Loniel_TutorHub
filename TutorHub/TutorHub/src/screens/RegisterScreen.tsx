import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { AuthStackParamList } from '@/navigation/types';
import { signUpWithEmail } from '@/services/authApi';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [confirmError, setConfirmError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleRegister() {
    const trimmedEmail = email.trim();
    const nextEmailError =
      !trimmedEmail || !trimmedEmail.includes('@')
        ? 'Enter a valid email address.'
        : undefined;
    const nextPasswordError =
      password.length < 6 ? 'Password must be at least 6 characters.' : undefined;
    const nextConfirmError =
      confirmPassword !== password ? 'Passwords do not match.' : undefined;

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setConfirmError(nextConfirmError);
    setFormError(null);

    if (nextEmailError || nextPasswordError || nextConfirmError) {
      return;
    }

    setSubmitting(true);
    try {
      await signUpWithEmail(trimmedEmail, password);
      Alert.alert(
        'Account created',
        'Check your email if confirmation is enabled, or log in to continue.',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }],
      );
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to register.');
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
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>Register with your student email.</Text>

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

        <FormField
          label="Confirm password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Re-enter password"
          secureTextEntry
          error={confirmError}
        />

        {formError ? <Text style={styles.formError}>{formError}</Text> : null}

        <PrimaryButton
          title={submitting ? 'Creating account...' : 'Register'}
          onPress={() => {
            void handleRegister();
          }}
          disabled={submitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F8FAFC' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 16 },
  title: { fontSize: 28, fontWeight: '800', color: '#11185A' },
  subtitle: { fontSize: 15, color: '#475569', marginTop: -8 },
  formError: { color: '#DC2626', fontSize: 14, fontWeight: '600' },
});