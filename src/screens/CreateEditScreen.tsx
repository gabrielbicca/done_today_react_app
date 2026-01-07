import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, Spacing, BorderRadius } from '../constants/theme';
import { HabitItem } from '../components/HabitItem';
import { TodoItem } from '../components/TodoItem';
import { Habit, Todo } from '../types';

export default function CreateEditScreen() {
  const { theme, addHabit, addTodo } = useApp();
  const navigation = useNavigation();
  const route = useRoute<any>();
  const type = route.params?.type || 'habit';

  const COLORS = Object.values(theme.accent);
  
  const [text, setText] = useState('');
  const [duration, setDuration] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  const handleSave = () => {
    if (!text.trim()) return;

    if (type === 'habit') {
      const durationNum = duration ? parseInt(duration, 10) : undefined;
      addHabit(text.trim(), selectedColor, durationNum);
    } else {
      addTodo(text.trim());
    }
    navigation.goBack();
  };

  // Preview Data
  const previewHabit: Habit = {
    id: 'preview',
    name: text || (type === 'habit' ? 'Nome do Hábito' : ''),
    color: selectedColor,
    duration: duration ? parseInt(duration, 10) : undefined,
    completedDates: [],
  };

  const previewTodo: Todo = {
    id: 'preview',
    text: text || 'Descrição da tarefa',
    completed: false,
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>
          {type === 'habit' ? 'Novo Hábito' : 'Nova Tarefa'}
        </Text>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={[styles.closeBtn, { backgroundColor: theme.secondary }]}
        >
          <Feather name="x" size={20} color={theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.previewContainer}>
          <Text style={[styles.label, { color: theme.subtext, marginBottom: Spacing.s }]}>PREVIEW</Text>
          {type === 'habit' ? (
            <HabitItem 
              habit={previewHabit} 
              onToggle={() => {}} 
              theme={theme} 
            />
          ) : (
            <TodoItem 
              todo={previewTodo} 
              onToggle={() => {}} 
              onDelete={() => {}} 
              theme={theme} 
            />
          )}
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: theme.text }]}>Nome</Text>
          <TextInput
            style={[styles.input, { 
              backgroundColor: theme.card, 
              color: theme.text,
              borderColor: theme.border
            }]}
            placeholder={type === 'habit' ? "Ex: Ler 10 páginas" : "Ex: Comprar leite"}
            placeholderTextColor={theme.subtext}
            value={text}
            onChangeText={setText}
            autoFocus
            selectionColor={theme.primary}
          />
        </View>

        {type === 'habit' && (
          <>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Tempo Estimado (minutos)</Text>
              <TextInput
                style={[styles.input, { 
                  backgroundColor: theme.card, 
                  color: theme.text,
                  borderColor: theme.border
                }]}
                placeholder="Ex: 15"
                placeholderTextColor={theme.subtext}
                value={duration}
                onChangeText={setDuration}
                keyboardType="numeric"
                selectionColor={theme.primary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Meta Diária: {dailyTarget}x</Text>
              <View style={styles.frequencyContainer}>
                {[1, 2, 3, 4, 5].map((num) => (
                  <TouchableOpacity
                    key={num}
                    style={[
                      styles.frequencyButton,
                      { borderColor: theme.border },
                      dailyTarget === num && { backgroundColor: theme.primary, borderColor: theme.primary }
                    ]}
                    onPress={() => setDailyTarget(num)}
                  >
                    <Text style={[
                      styles.frequencyText,
                      { color: theme.text },
                      dailyTarget === num && { color: '#FFFFFF', fontWeight: 'bold' }
                    ]}>
                      {num}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Período (Opcional)</Text>
              <View style={styles.dateRow}>
                <TouchableOpacity 
                  style={[styles.dateButton, { backgroundColor: theme.card, borderColor: theme.border }]}
                  onPress={() => setShowStartPicker(true)}
                >
                  <Text style={[styles.dateLabel, { color: theme.subtext }]}>Início</Text>
                  <Text style={[styles.dateValue, { color: theme.text }]}>
                    {startDate.toLocaleDateString('pt-BR')}
                  </Text>
                </TouchableOpacity>

                <Feather name="arrow-right" size={20} color={theme.subtext} />

                <TouchableOpacity 
                  style={[styles.dateButton, { backgroundColor: theme.card, borderColor: theme.border }]}
                  onPress={() => setShowEndPicker(true)}
                >
                  <Text style={[styles.dateLabel, { color: theme.subtext }]}>Fim</Text>
                  <Text style={[styles.dateValue, { color: theme.text }]}>
                    {endDate ? endDate.toLocaleDateString('pt-BR') : 'Indefinido'}
                  </Text>
                </TouchableOpacity>
              </View>
              {endDate && (
                <TouchableOpacity onPress={() => setEndDate(undefined)} style={{ alignSelf: 'flex-end', marginTop: 8 }}>
                  <Text style={{ color: theme.danger, fontSize: 12 }}>Limpar data final</Text>
                </TouchableOpacity>
              )}
            </View>

            {showStartPicker && (
              <DateTimePicker
                value={startDate}
                mode="date"
                display="default"
                onChange={(event, date) => {
                  setShowStartPicker(false);
                  if (date) setStartDate(date);
                }}
              />
            )}

            {showEndPicker && (
              <DateTimePicker
                value={endDate || new Date()}
                mode="date"
                display="default"
                minimumDate={startDate}
                onChange={(event, date) => {
                  setShowEndPicker(false);
                  if (date) setEndDate(date);
                }}
              />
            )}

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Frequência Semanal: {frequency}x</Text>
              <View style={styles.frequencyContainer}>
                {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                  <TouchableOpacity
                    key={num}
                    style={[
                      styles.frequencyButton,
                      { borderColor: theme.border },
                      frequency === num && { backgroundColor: theme.primary, borderColor: theme.primary }
                    ]}
                    onPress={() => setFrequency(num)}
                  >
                    <Text style={[
                      styles.frequencyText,
                      { color: theme.text },
                      frequency === num && { color: '#FFFFFF', fontWeight: 'bold' }
                    ]}>
                      {num}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Cor de destaque</Text>
              <View style={styles.colorsRow}>
                {COLORS.map(color => (
                  <TouchableOpacity
                    key={color}
                    style={[
                      styles.colorOption,
                      { backgroundColor: color },
                      selectedColor === color && { 
                        borderColor: theme.background,
                        borderWidth: 3,
                        transform: [{ scale: 1.1 }]
                      },
                      selectedColor === color && styles.selectedColorShadow
                    ]}
                    onPress={() => setSelectedColor(color)}
                  />
                ))}
              </View>
            </View>
          </>
        )}
      </ScrollView>

      <View style={[styles.footer, { 
        borderTopColor: theme.border,
        backgroundColor: theme.background
      }]}>
        <TouchableOpacity 
          style={[
            styles.saveButton, 
            { backgroundColor: text.trim() ? theme.primary : theme.border },
            !text.trim() && { opacity: 0.5 }
          ]}
          onPress={handleSave}
          disabled={!text.trim()}
          activeOpacity={0.8}
        >
          <Text style={[
            styles.saveButtonText,
            { color: text.trim() ? '#FFFFFF' : theme.subtext }
          ]}>
            Criar {type === 'habit' ? 'Hábito' : 'Tarefa'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.l,
    paddingTop: Spacing.l,
    paddingBottom: Spacing.m,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: Spacing.l,
  },
  previewContainer: {
    marginBottom: Spacing.xl,
    opacity: 0.9,
  },
  inputGroup: {
    marginBottom: Spacing.xl,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: Spacing.s,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    height: 56,
    borderRadius: BorderRadius.m,
    borderWidth: 1,
    paddingHorizontal: Spacing.m,
    fontSize: 18,
  },
  colorsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.m,
  },
  frequencyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  frequencyButton: {
    flex: 1,
    height: 44,
    borderRadius: BorderRadius.m,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  frequencyText: {
    fontSize: 16,
  },
  colorOption: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  selectedColorShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  footer: {
    padding: Spacing.l,
    borderTopWidth: 1,
  },
  saveButton: {
    height: 56,
    borderRadius: BorderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
