import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { LinearGradient } from 'expo-linear-gradient';
import { Spacing, BorderRadius } from '../constants/theme';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const { theme, completeOnboarding } = useApp();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <View style={styles.illustrationContainer}>
          <LinearGradient
            colors={[theme.primary, theme.secondary]}
            style={styles.circle}
          />
          <View style={[styles.iconContainer, { backgroundColor: theme.card, shadowColor: theme.text }]}>
            <Feather name="check-square" size={64} color={theme.primary} />
          </View>
        </View>

        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: theme.text }]}>Done Today</Text>
          <Text style={[styles.subtitle, { color: theme.subtext }]}>
            Track habits. Get things done.
          </Text>

          <View style={styles.bulletsContainer}>
            <View style={[styles.bulletItem, { backgroundColor: theme.card }]}>
              <View style={[styles.bulletIcon, { backgroundColor: theme.primarySoft }]}>
                <Feather name="bar-chart-2" size={20} color={theme.primary} />
              </View>
              <Text style={[styles.bulletText, { color: theme.text }]}>Track daily habits</Text>
            </View>
            <View style={[styles.bulletItem, { backgroundColor: theme.card }]}>
              <View style={[styles.bulletIcon, { backgroundColor: theme.primarySoft }]}>
                <Feather name="list" size={20} color={theme.primary} />
              </View>
              <Text style={[styles.bulletText, { color: theme.text }]}>Simple to-do list</Text>
            </View>
            <View style={[styles.bulletItem, { backgroundColor: theme.card }]}>
              <View style={[styles.bulletIcon, { backgroundColor: theme.primarySoft }]}>
                <Feather name="award" size={20} color={theme.primary} />
              </View>
              <Text style={[styles.bulletText, { color: theme.text }]}>Stay consistent every day</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.primary, shadowColor: theme.primary }]}
          onPress={completeOnboarding}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Start</Text>
          <Feather name="arrow-right" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  illustrationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xxl,
  },
  circle: {
    position: 'absolute',
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: (width * 0.7) / 2,
    opacity: 0.1,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 24,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
    width: '100%',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: Spacing.s,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: Spacing.xl,
    textAlign: 'center',
  },
  bulletsContainer: {
    alignSelf: 'stretch',
    gap: Spacing.m,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.m,
    padding: Spacing.m,
    borderRadius: BorderRadius.l,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  bulletIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bulletText: {
    fontSize: 16,
    fontWeight: '600',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    height: 56,
    borderRadius: BorderRadius.round,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
