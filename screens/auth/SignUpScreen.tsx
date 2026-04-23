// screens/auth/SignUpScreen.tsx

import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AuthStackParamList} from '../../navigation/AuthNavigator';
import {useAuthStore} from '../../store/authStore';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export default function SignUpScreen({navigation}: Props) {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const {signUpWithEmail, isLoading, errorMessage, isEmailConfirmationPending, clearError} =
    useAuthStore();

  const passwordsMatch = password === confirmPassword;
  const canSubmit =
    !isLoading &&
    displayName.trim() !== '' &&
    email.trim() !== '' &&
    password.length >= 6 &&
    passwordsMatch;

  async function handleSignUp() {
    clearError();
    await signUpWithEmail(email.trim(), password, displayName.trim());
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.icon}>👤</Text>
        <Text style={styles.title}>Criar conta</Text>

        {/* Email confirmation pending */}
        {isEmailConfirmationPending && (
          <View style={styles.infoBanner}>
            <Text style={styles.infoText}>
              ✉️  Confirme seu e-mail para continuar.
            </Text>
          </View>
        )}

        {/* Fields */}
        <TextInput
          style={styles.input}
          placeholder="Seu nome"
          value={displayName}
          onChangeText={setDisplayName}
          autoCapitalize="words"
        />
        <TextInput
          style={styles.input}
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TextInput
          style={styles.input}
          placeholder="Confirmar senha"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        {confirmPassword !== '' && !passwordsMatch && (
          <Text style={styles.error}>As senhas não coincidem.</Text>
        )}
        {errorMessage ? (
          <Text style={styles.error}>{errorMessage}</Text>
        ) : null}

        {/* Submit */}
        <TouchableOpacity
          style={[styles.primaryButton, !canSubmit && styles.disabled]}
          onPress={handleSignUp}
          disabled={!canSubmit}>
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.primaryButtonText}>Criar conta</Text>
          )}
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Já tem conta? Entrar</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: '#fff'},
  container: {flexGrow: 1, padding: 24, alignItems: 'stretch', gap: 12},
  icon: {fontSize: 48, textAlign: 'center', marginTop: 40},
  title: {fontSize: 28, fontWeight: 'bold', textAlign: 'center'},
  infoBanner: {
    backgroundColor: '#eff6ff',
    borderRadius: 10,
    padding: 12,
  },
  infoText: {color: '#1d4ed8', fontSize: 14},
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  error: {color: 'red', fontSize: 13},
  primaryButton: {
    backgroundColor: '#22c55e',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  primaryButtonText: {color: '#fff', fontWeight: '600', fontSize: 16},
  disabled: {opacity: 0.5},
  divider: {height: 1, backgroundColor: '#eee', marginVertical: 4},
  link: {color: '#22c55e', textAlign: 'center', fontSize: 14},
});
