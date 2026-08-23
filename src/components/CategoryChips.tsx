import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { categoryColors, colors } from '../theme/colors';
import { Category } from '../types';

interface Props {
  categories: Category[];
  value: Category;
  onChange: (value: Category) => void;
}

export function CategoryChips({ categories, value, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      {categories.map((category) => {
        const active = category === value;
        const color = categoryColors[category];
        return (
          <Pressable
            key={category}
            onPress={() => onChange(category)}
            style={[
              styles.chip,
              {
                borderColor: active ? color : colors.border,
                backgroundColor: active ? `${color}26` : colors.surfaceElevated,
              },
            ]}
          >
            <View style={[styles.dot, { backgroundColor: color }]} />
            <Text style={[styles.label, active && { color: colors.textPrimary }]}>
              {category}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
});
