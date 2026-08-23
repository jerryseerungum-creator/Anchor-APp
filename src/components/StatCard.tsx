import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';

interface Props {
  label: string;
  value: string;
  accent?: string;
}

export function StatCard({ label, value, accent = colors.teal }: Props) {
  return (
    <View style={styles.card}>
      <View style={[styles.accentBar, { backgroundColor: accent }]} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  accentBar: {
    width: 22,
    height: 3,
    borderRadius: 2,
    marginBottom: 10,
  },
  value: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  label: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },
});
