// screens/auth/LoginScreen.tsx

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
import {randomNonce, hashNonce} from '../../utils/crypto';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({navigation}: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {loginWithEmail, signInWithApple, isLoading, errorMessage, clearError} =
    useAuthStore();

  async function handleLogin() {
    clearError();
    await loginWithEmail(email.trim(), password);
  }

  async function handleApple() {
    if (Platform.OS !== 'ios') return;
    clearError();
    try {
      // Dynamic import keeps Android bundle from crashing on missing native module
      const {appleAuth} = await import(
        '@invertase/react-native-apple-authentication'
      );
      const rawNonce = randomNonce();
      const hashedNonce = hashNonce(rawNonce);

      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
        nonce: hashedNonce,
      });

      if (!appleAuthRequestResponse.identityToken) {
        throw new Error('Sign In with Apple falhou: sem identity token.');
      }

      await signInWithApple(appleAuthRequestResponse.identityToken, rawNonce);
    } catch (e: unknown) {
      // User cancelled is not an error worth surfacing
    }
  }

  const canSubmit = !isLoading && email.trim() !== '' && password !== '';

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <Text style={styles.icon}>🍽️</Text>
        <Text style={styles.title}>Entrar</Text>
        <Text style={styles.subtitle}>
          Encontre restaurantes sem glúten em POA
        </Text>

        {/* Fields */}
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

        {/* Error */}
        {errorMessage ? (
          <Text style={styles.error}>{errorMessage}</Text>
        ) : null}

        {/* Login button */}
        <TouchableOpacity
          style={[styles.primaryButton, !canSubmit && styles.disabled]}
          onPress={handleLogin}
          disabled={!canSubmit}>
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.primaryButtonText}>Entrar</Text>
          )}
        </TouchableOpacity>

        {/* Sign In with Apple — iOS only */}
        {Platform.OS === 'ios' && (
          <TouchableOpacity
            style={styles.appleButton}
            onPress={handleApple}
            disabled={isLoading}>
            <Text style={styles.appleButtonText}> Continuar com Apple</Text>
          </TouchableOpacity>
        )}

        <View style={styles.divider} />

        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.link}>Não tem conta? Criar</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: '#fff'},
  container: {
    flexGrow: 1,
    padding: 24,
    alignItems: 'stretch',
    gap: 12,
  },
  icon: {fontSize: 56, textAlign: 'center', marginTop: 40},
  title: {fontSize: 28, fontWeight: 'bold', textAlign: 'center'},
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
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
  appleButton: {
    backgroundColor: '#000',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  appleButtonText: {color: '#fff', fontWeight: '600', fontSize: 16},
  divider: {height: 1, backgroundColor: '#eee', marginVertical: 4},
  link: {color: '#22c55e', textAlign: 'center', fontSize: 14},
});
