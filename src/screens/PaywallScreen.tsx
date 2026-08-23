import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppState } from '../context/AppStateContext';
import { colors } from '../theme/colors';
import { PlanId } from '../types';

const features = [
  'Unlimited tracked subscriptions',
  'The Waterline — spend measured against your budget, not just totals',
  'Renewal alerts before you get charged',
  'Photo capture with auto-fill — no bank or Gmail linking, ever',
];

export function PaywallScreen() {
  const { activatePlan } = useAppState();
  const [selected, setSelected] = useState<PlanId>('annual');
  const [isPurchasing, setIsPurchasing] = useState(false);

  const handleSubscribe = async () => {
    setIsPurchasing(true);
    try {
      // Placeholder purchase flow — wire up react-native-iap / StoreKit &
      // Play Billing here. On success, the store will call activatePlan.
      await new Promise((resolve) => setTimeout(resolve, 600));
      await activatePlan(selected);
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <View>
          <Text style={styles.eyebrow}>ANCHOR PLUS</Text>
          <Text style={styles.title}>Unlock Anchor</Text>
          <Text style={styles.body}>
            Anchor is subscription-supported, not ad-supported. One plan, everything
            included.
          </Text>
        </View>

        <View style={styles.features}>
          {features.map((feature) => (
            <View key={feature} style={styles.featureRow}>
              <View style={styles.featureDot} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        <View style={styles.plans}>
          <Pressable
            style={[styles.planCard, selected === 'monthly' && styles.planCardActive]}
            onPress={() => setSelected('monthly')}
          >
            <Text style={styles.planLabel}>Monthly</Text>
            <Text style={styles.planPrice}>$4.00</Text>
            <Text style={styles.planUnit}>per month</Text>
          </Pressable>

          <Pressable
            style={[styles.planCard, selected === 'annual' && styles.planCardActive]}
            onPress={() => setSelected('annual')}
          >
            <View style={styles.savingsBadge}>
              <Text style={styles.savingsText}>SAVE 15%</Text>
            </View>
            <Text style={styles.planLabel}>Annual</Text>
            <Text style={styles.planPrice}>$40.00</Text>
            <Text style={styles.planUnit}>per year</Text>
          </Pressable>
        </View>

        <Pressable style={styles.subscribeButton} onPress={handleSubscribe} disabled={isPurchasing}>
          <Text style={styles.subscribeText}>
            {isPurchasing ? 'Processing…' : `Subscribe — ${selected === 'monthly' ? '$4/mo' : '$40/yr'}`}
          </Text>
        </Pressable>

        <Text style={styles.disclaimer}>
          Cancel anytime from your device's subscription settings.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 24,
  },
  eyebrow: {
    color: colors.teal,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 30,
    fontWeight: '800',
    marginTop: 6,
  },
  body: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 8,
    lineHeight: 20,
  },
  features: {
    gap: 12,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  featureDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.teal,
    marginTop: 6,
  },
  featureText: {
    color: colors.textSecondary,
    fontSize: 13,
    flex: 1,
    lineHeight: 19,
  },
  plans: {
    flexDirection: 'row',
    gap: 12,
  },
  planCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 16,
  },
  planCardActive: {
    borderColor: colors.teal,
    backgroundColor: 'rgba(45,212,191,0.08)',
  },
  savingsBadge: {
    position: 'absolute',
    top: -10,
    right: 12,
    backgroundColor: colors.amber,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  savingsText: {
    color: '#2B1900',
    fontSize: 10,
    fontWeight: '800',
  },
  planLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  planPrice: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    marginTop: 8,
  },
  planUnit: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  subscribeButton: {
    backgroundColor: colors.teal,
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: 'center',
  },
  subscribeText: {
    color: '#04231F',
    fontWeight: '800',
    fontSize: 15,
  },
  disclaimer: {
    color: colors.textMuted,
    fontSize: 11,
    textAlign: 'center',
  },
});
