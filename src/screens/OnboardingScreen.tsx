import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppState } from '../context/AppStateContext';
import { colors } from '../theme/colors';

export function OnboardingScreen() {
  const { completeOnboarding } = useAppState();
  const [budget, setBudget] = useState('');

  const parsed = Number(budget);
  const canContinue = budget.trim().length > 0 && parsed > 0;

  const handleContinue = async () => {
    if (!canContinue) return;
    await completeOnboarding(parsed);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.content}>
          <View style={styles.brand}>
            <View style={styles.mark} />
            <Text style={styles.brandName}>Anchor</Text>
          </View>

          <Text style={styles.title}>What's your monthly subscription budget?</Text>
          <Text style={styles.body}>
            Anchor measures every subscription against this number — not just what you
            spend, but how much of your budget it eats.
          </Text>

          <View style={styles.inputRow}>
            <Text style={styles.prefix}>$</Text>
            <TextInput
              style={styles.input}
              placeholder="150"
              placeholderTextColor={colors.textMuted}
              keyboardType="decimal-pad"
              value={budget}
              onChangeText={setBudget}
              autoFocus
            />
            <Text style={styles.suffix}>/mo</Text>
          </View>

          <Pressable
            style={[styles.button, !canContinue && styles.buttonDisabled]}
            onPress={handleContinue}
            disabled={!canContinue}
          >
            <Text style={styles.buttonText}>Continue</Text>
          </Pressable>

          <Text style={styles.footnote}>
            You can change this anytime from Settings. Nothing leaves your device.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 28,
    gap: 16,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  mark: {
    width: 12,
    height: 12,
    borderRadius: 3,
    backgroundColor: colors.teal,
  },
  brandName: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
  },
  body: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 16,
    marginTop: 12,
  },
  prefix: {
    color: colors.textSecondary,
    fontSize: 24,
    fontWeight: '700',
    marginRight: 6,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    paddingVertical: 16,
  },
  suffix: {
    color: colors.textMuted,
    fontSize: 15,
    fontWeight: '600',
  },
  button: {
    backgroundColor: colors.teal,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: '#04231F',
    fontWeight: '800',
    fontSize: 15,
  },
  footnote: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },
});
