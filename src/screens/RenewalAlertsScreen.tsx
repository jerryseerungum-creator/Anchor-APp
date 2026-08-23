import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categoryColors, colors } from '../theme/colors';
import { useAppState } from '../context/AppStateContext';
import { daysUntil, formatCurrency, toMonthlyEquivalent, upcomingRenewals } from '../utils/subscriptionMath';

export function RenewalAlertsScreen() {
  const { state } = useAppState();
  const renewals = upcomingRenewals(state.subscriptions, 30);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Renewal alerts</Text>
        <Text style={styles.subheading}>
          Subscriptions renewing within the next 30 days.
        </Text>

        {renewals.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Nothing renewing soon</Text>
            <Text style={styles.emptyBody}>
              Add renewal dates to your subscriptions to get alerts here before you're
              charged.
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {renewals.map((sub) => {
              const days = daysUntil(sub.renewalDate as string);
              const monthly = toMonthlyEquivalent(sub.cost, sub.cycle);
              return (
                <View key={sub.id} style={styles.row}>
                  <View style={[styles.swatch, { backgroundColor: categoryColors[sub.category] }]} />
                  <View style={styles.info}>
                    <Text style={styles.name}>{sub.name}</Text>
                    <Text style={styles.meta}>
                      {sub.category} · {formatCurrency(monthly)}/mo equivalent
                    </Text>
                  </View>
                  <View style={styles.daysBadge}>
                    <Text style={styles.daysText}>
                      {days === 0 ? 'Today' : days === 1 ? '1 day' : `${days} days`}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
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
    gap: 16,
    paddingBottom: 40,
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
  list: {
    gap: 10,
  },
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
  daysBadge: {
    backgroundColor: 'rgba(245,166,35,0.16)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  daysText: {
    color: colors.amber,
    fontSize: 12,
    fontWeight: '800',
  },
  emptyState: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    padding: 24,
    alignItems: 'center',
  },
  emptyTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  emptyBody: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
  },
});
