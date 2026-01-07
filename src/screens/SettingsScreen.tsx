import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { Feather } from '@expo/vector-icons';

export default function SettingsScreen() {
  const { theme, themeMode, setThemeMode } = useApp();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Configurações</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.subtext }]}>APARÊNCIA</Text>
          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <View style={[styles.row, { borderBottomColor: theme.border, borderBottomWidth: 1 }]}>
              <Text style={[styles.label, { color: theme.text }]}>Tema do Sistema</Text>
              <Switch 
                value={themeMode === 'system'} 
                onValueChange={(val) => setThemeMode(val ? 'system' : 'light')} 
              />
            </View>
            {themeMode !== 'system' && (
              <View style={styles.row}>
                <Text style={[styles.label, { color: theme.text }]}>Modo Escuro</Text>
                <Switch 
                  value={themeMode === 'dark'} 
                  onValueChange={(val) => setThemeMode(val ? 'dark' : 'light')} 
                />
              </View>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.subtext }]}>SOBRE</Text>
          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <View style={styles.row}>
              <Text style={[styles.label, { color: theme.text }]}>Versão</Text>
              <Text style={{ color: theme.subtext }}>1.0.0</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  content: {
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 16,
  },
  card: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  label: {
    fontSize: 16,
  },
});
