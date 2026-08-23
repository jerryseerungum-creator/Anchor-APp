import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
  Alert,
  Image,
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
import { PresetChipRow } from '../components/PresetChipRow';
import { SegmentedControl } from '../components/SegmentedControl';
import { useAppState } from '../context/AppStateContext';
import { billingCycles, categories, SubscriptionPreset, subscriptionPresets } from '../data/presets';
import { colors } from '../theme/colors';
import { BillingCycle, Category } from '../types';
import { extractSubscriptionFromImage } from '../utils/ocr';

type EntryMethod = 'manual' | 'photo';

export function AddSubscriptionScreen() {
  const { addSubscription } = useAppState();
  const navigation = useNavigation<any>();

  const [method, setMethod] = useState<EntryMethod>('manual');

  const [name, setName] = useState('');
  const [cost, setCost] = useState('');
  const [cycle, setCycle] = useState<BillingCycle>('monthly');
  const [category, setCategory] = useState<Category>('Streaming');
  const [renewalDate, setRenewalDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const resetForm = () => {
    setName('');
    setCost('');
    setCycle('monthly');
    setCategory('Streaming');
    setRenewalDate(null);
    setPhotoUri(null);
  };

  const applyPreset = (preset: SubscriptionPreset) => {
    setName(preset.name);
    setCost(String(preset.cost));
    setCycle(preset.cycle);
    setCategory(preset.category);
  };

  const handleTakePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Camera access needed',
        'Enable camera access in Settings to scan a subscription receipt or app screen.'
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.6,
      allowsEditing: true,
    });

    if (result.canceled || !result.assets || result.assets.length === 0) return;

    const uri = result.assets[0].uri;
    setPhotoUri(uri);
    setIsScanning(true);
    try {
      const extracted = await extractSubscriptionFromImage(uri);
      if (extracted.name) setName(extracted.name);
      if (extracted.cost !== undefined) setCost(String(extracted.cost));
      if (extracted.category) setCategory(extracted.category);
    } finally {
      setIsScanning(false);
      setMethod('manual');
    }
  };

  const canSave = name.trim().length > 0 && Number(cost) > 0;

  const handleSave = async () => {
    if (!canSave) return;
    await addSubscription({
      name: name.trim(),
      cost: Number(cost),
      cycle,
      category,
      renewalDate: renewalDate ? renewalDate.toISOString() : undefined,
    });
    resetForm();
    navigation.navigate('Dashboard');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.heading}>Add subscription</Text>
          <Text style={styles.subheading}>
            Track it once — Anchor keeps it measured against your budget from here.
          </Text>

          <SegmentedControl
            options={[
              { label: 'Manual', value: 'manual' as EntryMethod },
              { label: 'Photo', value: 'photo' as EntryMethod },
            ]}
            value={method}
            onChange={setMethod}
          />

          {method === 'photo' ? (
            <View style={styles.photoBlock}>
              {photoUri ? (
                <Image source={{ uri: photoUri }} style={styles.photoPreview} />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <Text style={styles.photoPlaceholderIcon}>📷</Text>
                  <Text style={styles.photoPlaceholderText}>
                    Capture a receipt, invoice, or app screen
                  </Text>
                </View>
              )}

              <Pressable style={styles.primaryButton} onPress={handleTakePhoto} disabled={isScanning}>
                <Text style={styles.primaryButtonText}>
                  {isScanning ? 'Scanning…' : photoUri ? 'Retake photo' : 'Take photo'}
                </Text>
              </Pressable>

              <Text style={styles.photoHint}>
                We extract the name, cost, and category automatically, then hand you the
                manual form to confirm before saving. Nothing is uploaded anywhere else.
              </Text>
            </View>
          ) : (
            <View style={styles.formBlock}>
              <View>
                <Text style={styles.label}>Quick add</Text>
                <PresetChipRow presets={subscriptionPresets} onSelect={applyPreset} />
              </View>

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
                <Pressable
                  style={styles.dateButton}
                  onPress={() => setShowDatePicker((prev) => !prev)}
                >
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
                      <Pressable
                        style={styles.datePickerDone}
                        onPress={() => setShowDatePicker(false)}
                      >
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
                <Text style={styles.primaryButtonText}>Save subscription</Text>
              </Pressable>
            </View>
          )}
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
  heading: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
  },
  subheading: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: -10,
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
  photoBlock: {
    gap: 14,
  },
  photoPlaceholder: {
    height: 220,
    borderRadius: 18,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  photoPlaceholderIcon: {
    fontSize: 32,
  },
  photoPlaceholderText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  photoPreview: {
    height: 220,
    borderRadius: 18,
    backgroundColor: colors.surface,
  },
  photoHint: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 18,
  },
});
