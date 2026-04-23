// navigation/MainTabNavigator.tsx

import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MapScreen from '../screens/main/MapScreen';
import ListScreen from '../screens/main/ListScreen';
import FavoritesScreen from '../screens/main/FavoritesScreen';
import ProfileScreen from '../screens/main/ProfileScreen';

export type MainTabParamList = {
  Mapa: undefined;
  Lista: undefined;
  Favoritos: undefined;
  Perfil: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({color, size}) => {
          const icons: Record<string, string> = {
            Mapa: '🗺️',
            Lista: '📋',
            Favoritos: '❤️',
            Perfil: '👤',
          };
          return <TabIcon label={icons[route.name] ?? '•'} size={size} />;
        },
        tabBarActiveTintColor: '#22c55e',
        tabBarInactiveTintColor: '#9ca3af',
        headerShown: true,
      })}>
      <Tab.Screen name="Mapa" component={MapScreen} />
      <Tab.Screen name="Lista" component={ListScreen} />
      <Tab.Screen name="Favoritos" component={FavoritesScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function TabIcon({label, size}: {label: string; size: number}) {
  const {Text} = require('react-native');
  return <Text style={{fontSize: size - 4}}>{label}</Text>;
}
