// screens/main/ProfileScreen.tsx
import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {useAuthStore} from '../../store/authStore';

export default function ProfileScreen() {
  const {signOut, isLoading} = useAuthStore();

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>👤</Text>
      <Text style={styles.text}>Em breve</Text>
      <TouchableOpacity style={styles.signOutButton} onPress={signOut} disabled={isLoading}>
        <Text style={styles.signOutText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16},
  icon: {fontSize: 48},
  text: {fontSize: 16, color: '#666'},
  signOutButton: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  signOutText: {color: '#ef4444', fontWeight: '600'},
});
