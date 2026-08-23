import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { Subscription } from '../types';
import { daysUntil } from '../utils/subscriptionMath';

interface Props {
  subscriptions: Subscription[];
  onPress?: () => void;
}

export function RenewalBanner({ subscriptions, onPress }: Props) {
  if (subscriptions.length === 0) return null;

  const soonest = subscriptions[0];
  const days = daysUntil(soonest.renewalDate as string);
  const extra = subscriptions.length - 1;

  return (
    <Pressable style={styles.banner} onPress={onPress}>
      <View style={styles.bell}>
        <Text style={styles.bellText}>🔔</Text>
      </View>
      <View style={styles.textBlock}>
        <Text style={styles.title}>
          {soonest.name} renews {days === 0 ? 'today' : days === 1 ? 'tomorrow' : `in ${days} days`}
        </Text>
        <Text style={styles.subtitle}>
          {extra > 0
            ? `+${extra} more renewal${extra > 1 ? 's' : ''} within 30 days`
            : 'Within the next 30 days'}
        </Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245,166,35,0.12)',
    borderColor: 'rgba(245,166,35,0.35)',
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    gap: 10,
  },
  bell: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(245,166,35,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellText: {
    fontSize: 15,
  },
  textBlock: {
    flex: 1,
  },
  title: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 13,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  chevron: {
    color: colors.amber,
    fontSize: 20,
    fontWeight: '700',
  },
});
