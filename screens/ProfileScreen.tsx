import Constants from 'expo-constants';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppState } from '../context/AppStateContext';
import { colors } from '../theme/colors';

const USER_EMAIL = 'jerryseerungum@gmail.com';

export function ProfileScreen() {
  const { state, setNotificationsEnabled, signOut } = useAppState();

  const planLabel = state.plan === 'annual' ? 'Anchor Plus — Annual ($40/yr)' : 'Anchor Plus — Monthly ($4/mo)';

  const handleSignOut = () => {
    Alert.alert('Sign out', 'This clears your local Anchor data on this device.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: () => signOut() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Profile</Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Account</Text>
          <Text style={styles.email}>{USER_EMAIL}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Plan</Text>
          <Text style={styles.planName}>{planLabel}</Text>
          <Pressable style={styles.manageButton}>
            <Text style={styles.manageButtonText}>Manage subscription</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Payment method</Text>
          <View style={styles.paymentRow}>
            <View style={styles.cardBadge}>
              <Text style={styles.cardBadgeText}>VISA</Text>
            </View>
            <Text style={styles.planName}>•••• 4242</Text>
          </View>
          <Pressable style={styles.manageButton}>
            <Text style={styles.manageButtonText}>Update payment method</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.flexShrink}>
              <Text style={styles.cardLabel}>Renewal notifications</Text>
              <Text style={styles.rowHint}>Get alerted 30 days before a subscription renews</Text>
            </View>
            <Switch
              value={state.notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.border, true: colors.teal }}
              thumbColor={colors.textPrimary}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Monthly budget</Text>
          <Text style={styles.planName}>${(state.monthlyBudget ?? 0).toFixed(2)} / mo</Text>
        </View>

        <Pressable style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign out</Text>
        </Pressable>

        <Text style={styles.version}>Anchor v{Constants.expoConfig?.version ?? '1.0.0'}</Text>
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
    gap: 14,
    paddingBottom: 40,
  },
  heading: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  cardLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  email: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 6,
  },
  planName: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 6,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 6,
  },
  cardBadge: {
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  cardBadgeText: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  manageButton: {
    marginTop: 12,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  manageButtonText: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: '700',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  flexShrink: {
    flex: 1,
  },
  rowHint: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 4,
  },
  signOutButton: {
    marginTop: 8,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.coral,
  },
  signOutText: {
    color: colors.coral,
    fontWeight: '800',
    fontSize: 14,
  },
  version: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
});
