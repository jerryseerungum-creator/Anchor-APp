import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { SubscriptionPreset } from '../data/presets';
import { categoryColors, colors } from '../theme/colors';

interface Props {
  presets: SubscriptionPreset[];
  onSelect: (preset: SubscriptionPreset) => void;
}

const cycleShorthand: Record<SubscriptionPreset['cycle'], string> = {
  weekly: '/wk',
  fortnightly: '/2wk',
  monthly: '/mo',
  yearly: '/yr',
};

export function PresetChipRow({ presets, onSelect }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {presets.map((preset) => (
        <Pressable
          key={preset.name}
          style={[styles.chip, { borderColor: categoryColors[preset.category] }]}
          onPress={() => onSelect(preset)}
        >
          <Text style={styles.name}>{preset.name}</Text>
          <Text style={styles.cost}>
            ${preset.cost.toFixed(2)}
            {cycleShorthand[preset.cycle]}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 96,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: '700',
  },
  cost: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
});
