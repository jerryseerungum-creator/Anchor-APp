import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RenewalBanner } from '../components/RenewalBanner';
import { StatCard } from '../components/StatCard';
import { SubscriptionListItem } from '../components/SubscriptionListItem';
import { Waterline } from '../components/Waterline';
import { useAppState } from '../context/AppStateContext';
import { colors } from '../theme/colors';
import { annualTotal, formatCurrency, monthlyTotal, upcomingRenewals } from '../utils/subscriptionMath';

export function DashboardScreen() {
  const { state } = useAppState();
  const navigation = useNavigation<any>();
  const budget = state.monthlyBudget ?? 0;
  const monthly = monthlyTotal(state.subscriptions);
  const annual = annualTotal(state.subscriptions);
  const renewalsSoon = upcomingRenewals(state.subscriptions, 30);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Anchor</Text>
            <Text style={styles.subGreeting}>Your subscriptions, held against reality</Text>
          </View>
          <Pressable
            style={styles.bellButton}
            onPress={() => navigation.navigate('RenewalAlerts')}
          >
            <Text style={styles.bellIcon}>🔔</Text>
            {renewalsSoon.length > 0 && (
              <View style={styles.bellBadge}>
                <Text style={styles.bellBadgeText}>{renewalsSoon.length}</Text>
              </View>
            )}
          </Pressable>
        </View>

        {renewalsSoon.length > 0 && (
          <RenewalBanner
            subscriptions={renewalsSoon}
            onPress={() => navigation.navigate('RenewalAlerts')}
          />
        )}

        <Waterline subscriptions={state.subscriptions} budget={budget} />

        <View style={styles.statsRow}>
          <StatCard label="Monthly total" value={formatCurrency(monthly)} accent={colors.teal} />
          <StatCard label="Annual total" value={formatCurrency(annual)} accent={colors.amber} />
          <StatCard
            label="Active subs"
            value={String(state.subscriptions.length)}
            accent={colors.coral}
          />
        </View>

        <View style={styles.listHeaderRow}>
          <Text style={styles.listHeader}>Subscriptions</Text>
          <Text style={styles.listCount}>{state.subscriptions.length}</Text>
        </View>

        {state.subscriptions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Nothing tracked yet</Text>
            <Text style={styles.emptyBody}>
              Add your first subscription to see how it stacks up against your budget.
            </Text>
            <Pressable
              style={styles.emptyButton}
              onPress={() => navigation.navigate('Add')}
            >
              <Text style={styles.emptyButtonText}>Add a subscription</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.list}>
            {state.subscriptions.map((sub) => (
              <SubscriptionListItem
                key={sub.id}
                subscription={sub}
                budget={budget}
                onPress={() =>
                  navigation.navigate('SubscriptionDetail', { subscriptionId: sub.id })
                }
              />
            ))}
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
  },
  subGreeting: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 4,
    maxWidth: 240,
  },
  bellButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellIcon: {
    fontSize: 17,
  },
  bellBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  bellBadgeText: {
    color: '#0A1420',
    fontSize: 10,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  listHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 4,
  },
  listHeader: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  listCount: {
    color: colors.textMuted,
    fontSize: 13,
  },
  list: {
    gap: 10,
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
    marginBottom: 16,
  },
  emptyButton: {
    backgroundColor: colors.teal,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },
  emptyButtonText: {
    color: '#04231F',
    fontWeight: '700',
    fontSize: 13,
  },
});
