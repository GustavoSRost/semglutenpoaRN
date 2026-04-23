// screens/main/FavoritesScreen.tsx
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export default function FavoritesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>❤️</Text>
      <Text style={styles.text}>Em breve</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8},
  icon: {fontSize: 48},
  text: {fontSize: 16, color: '#666'},
});
