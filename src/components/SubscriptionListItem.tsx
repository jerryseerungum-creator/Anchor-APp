import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { categoryColors, colors } from '../theme/colors';
import { Subscription } from '../types';
import { daysUntil, formatCurrency, toMonthlyEquivalent } from '../utils/subscriptionMath';

const cycleLabel: Record<Subscription['cycle'], string> = {
  weekly: '/wk',
  fortnightly: '/2wk',
  monthly: '/mo',
  yearly: '/yr',
};

interface Props {
  subscription: Subscription;
  budget: number;
  onPress?: () => void;
}

export function SubscriptionListItem({ subscription, budget, onPress }: Props) {
  const color = categoryColors[subscription.category];
  const monthly = toMonthlyEquivalent(subscription.cost, subscription.cycle);
  const percent = budget > 0 ? (monthly / budget) * 100 : 0;

  const renewalText = (() => {
    if (!subscription.renewalDate) return null;
    const days = daysUntil(subscription.renewalDate);
    if (days < 0) return 'Renewal date passed';
    if (days === 0) return 'Renews today';
    if (days === 1) return 'Renews tomorrow';
    return `Renews in ${days} days`;
  })();

  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={[styles.swatch, { backgroundColor: color }]} />
      <View style={styles.info}>
        <Text style={styles.name}>{subscription.name}</Text>
        <Text style={styles.meta}>
          {subscription.category} · {formatCurrency(subscription.cost)}
          {cycleLabel[subscription.cycle]}
          {renewalText ? ` · ${renewalText}` : ''}
        </Text>
      </View>
      <View style={styles.amountBlock}>
        <Text style={styles.amount}>{formatCurrency(monthly)}/mo</Text>
        <Text style={styles.percent}>{percent.toFixed(1)}% of budget</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  swatch: {
    width: 10,
    height: 40,
    borderRadius: 5,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 3,
  },
  amountBlock: {
    alignItems: 'flex-end',
  },
  amount: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  percent: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 3,
  },
});
