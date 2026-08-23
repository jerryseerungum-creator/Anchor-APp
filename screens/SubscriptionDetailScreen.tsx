import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryChips } from '../components/CategoryChips';
import { SegmentedControl } from '../components/SegmentedControl';
import { useAppState } from '../context/AppStateContext';
import { billingCycles, categories } from '../data/presets';
import { colors } from '../theme/colors';
import { BillingCycle, Category } from '../types';

export function SubscriptionDetailScreen() {
  const { state, updateSubscription, removeSubscription } = useAppState();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const subscriptionId: string = route.params?.subscriptionId;

  const subscription = state.subscriptions.find((sub) => sub.id === subscriptionId);

  const [name, setName] = useState(subscription?.name ?? '');
  const [cost, setCost] = useState(subscription ? String(subscription.cost) : '');
  const [cycle, setCycle] = useState<BillingCycle>(subscription?.cycle ?? 'monthly');
  const [category, setCategory] = useState<Category>(subscription?.category ?? 'Streaming');
  const [renewalDate, setRenewalDate] = useState<Date | null>(
    subscription?.renewalDate ? new Date(subscription.renewalDate) : null
  );
  const [showDatePicker, setShowDatePicker] = useState(false);

  if (!subscription) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.missingBlock}>
          <Text style={styles.missingText}>This subscription no longer exists.</Text>
          <Pressable style={styles.primaryButton} onPress={() => navigation.goBack()}>
            <Text style={styles.primaryButtonText}>Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const canSave = name.trim().length > 0 && Number(cost) > 0;

  const handleSave = async () => {
    if (!canSave) return;
    await updateSubscription(subscription.id, {
      name: name.trim(),
      cost: Number(cost),
      cycle,
      category,
      renewalDate: renewalDate ? renewalDate.toISOString() : undefined,
    });
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert('Remove subscription', `Stop tracking ${subscription.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          await removeSubscription(subscription.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.headerRow}>
            <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
              <Text style={styles.backText}>‹ Back</Text>
            </Pressable>
          </View>

          <Text style={styles.heading}>Edit subscription</Text>

          <View style={styles.formBlock}>
            <View>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Netflix"
                placeholderTextColor={colors.textMuted}
                value={name}
                onChangeText={setName}
              />
            </View>

            <View>
              <Text style={styles.label}>Cost</Text>
              <View style={styles.costRow}>
                <Text style={styles.costPrefix}>$</Text>
                <TextInput
                  style={[styles.input, styles.costInput]}
                  placeholder="0.00"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="decimal-pad"
                  value={cost}
                  onChangeText={setCost}
                />
              </View>
            </View>

            <View>
              <Text style={styles.label}>Billing cycle</Text>
              <SegmentedControl options={billingCycles} value={cycle} onChange={setCycle} />
            </View>

            <View>
              <Text style={styles.label}>Category</Text>
              <CategoryChips categories={categories} value={category} onChange={setCategory} />
            </View>

            <View>
              <Text style={styles.label}>Renewal date (optional)</Text>
              <Pressable style={styles.dateButton} onPress={() => setShowDatePicker((prev) => !prev)}>
                <Text style={styles.dateButtonText}>
                  {renewalDate ? renewalDate.toDateString() : 'Set a renewal date'}
                </Text>
                {renewalDate && (
                  <Pressable
                    onPress={() => {
                      setRenewalDate(null);
                      setShowDatePicker(false);
                    }}
                    hitSlop={8}
                  >
                    <Text style={styles.clearText}>Clear</Text>
                  </Pressable>
                )}
              </Pressable>
              {showDatePicker && (
                <View style={styles.datePickerBlock}>
                  <DateTimePicker
                    value={renewalDate ?? new Date()}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'inline' : 'default'}
                    onChange={(event, selectedDate) => {
                      if (Platform.OS === 'android') setShowDatePicker(false);
                      if (event.type === 'dismissed') return;
                      if (selectedDate) setRenewalDate(selectedDate);
                    }}
                  />
                  {Platform.OS === 'ios' && (
                    <Pressable style={styles.datePickerDone} onPress={() => setShowDatePicker(false)}>
                      <Text style={styles.datePickerDoneText}>Done</Text>
                    </Pressable>
                  )}
                </View>
              )}
            </View>

            <Pressable
              style={[styles.primaryButton, !canSave && styles.primaryButtonDisabled]}
              onPress={handleSave}
              disabled={!canSave}
            >
              <Text style={styles.primaryButtonText}>Save changes</Text>
            </Pressable>

            <Pressable style={styles.deleteButton} onPress={handleDelete}>
              <Text style={styles.deleteButtonText}>Remove subscription</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 60,
    gap: 18,
  },
  headerRow: {
    flexDirection: 'row',
  },
  backText: {
    color: colors.teal,
    fontSize: 15,
    fontWeight: '600',
  },
  heading: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
  },
  formBlock: {
    gap: 18,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.textPrimary,
    fontSize: 15,
  },
  costRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  costPrefix: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: '700',
    position: 'absolute',
    left: 14,
    zIndex: 1,
  },
  costInput: {
    flex: 1,
    paddingLeft: 28,
  },
  dateButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateButtonText: {
    color: colors.textPrimary,
    fontSize: 14,
  },
  clearText: {
    color: colors.coral,
    fontSize: 12,
    fontWeight: '700',
  },
  datePickerBlock: {
    marginTop: 10,
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  datePickerDone: {
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  datePickerDoneText: {
    color: colors.teal,
    fontWeight: '700',
    fontSize: 14,
  },
  primaryButton: {
    backgroundColor: colors.teal,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.4,
  },
  primaryButtonText: {
    color: '#04231F',
    fontWeight: '800',
    fontSize: 15,
  },
  deleteButton: {
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.coral,
  },
  deleteButtonText: {
    color: colors.coral,
    fontWeight: '800',
    fontSize: 14,
  },
  missingBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 24,
  },
  missingText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
