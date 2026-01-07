import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Feather } from '@expo/vector-icons';
import { View, ActivityIndicator, Platform } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import ProgressScreen from '../screens/ProgressScreen';
import HabitDetailScreen from '../screens/HabitDetailScreen';
import TodoScreen from '../screens/TodoScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CreateEditScreen from '../screens/CreateEditScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import { useApp } from '../context/AppContext';
import { Spacing } from '../constants/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  const { theme } = useApp();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.card,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          height: Platform.OS === 'ios' ? 88 : 60,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.subtext,
        tabBarLabelStyle: {
          fontWeight: '500',
          fontSize: 10,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Feather.glyphMap;

          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Habits') iconName = 'check-circle';
          else if (route.name === 'ToDo') iconName = 'list';
          else if (route.name === 'Settings') iconName = 'settings';
          else iconName = 'circle';

          return (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: focused ? theme.primarySoft : 'transparent',
              paddingHorizontal: 16,
              paddingVertical: 4,
              borderRadius: 16,
            }}>
              <Feather name={iconName} size={20} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Progress" component={ProgressScreen} options={{ title: 'Progresso' }} />
      <Tab.Screen name="ToDo" component={TodoScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { theme, isLoading, isOnboardingCompleted } = useApp();
  const isDark = theme.background === '#121417';

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.background }}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  const MyTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      primary: theme.primary,
      background: theme.background,
      card: theme.card,
      text: theme.text,
      border: theme.border,
      notification: theme.primary,
    },
  };

  return (
    <NavigationContainer theme={MyTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isOnboardingCompleted ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <>
            <Stack.Screen name="Tabs" component={TabNavigator} />
            <Stack.Screen 
              name="CreateEdit" 
              component={CreateEditScreen} 
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen 
              name="HabitDetail" 
              component={HabitDetailScreen} 
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
