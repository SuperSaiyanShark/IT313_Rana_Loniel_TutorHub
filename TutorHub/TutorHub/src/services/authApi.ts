import { supabase } from '@/services/supabase';

export async function signInWithEmail(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    console.log(error.message)
    throw new Error('Invalid email or password. Please try again.');
  }
}

export async function signUpWithEmail(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
  });

  if (error) {
    console.log(error.message)
    throw new Error('Could not create account. Check your email and try again.');
    
  }
}

export async function signOutUser(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error('Could not sign out. Please try again.');
  }
}
