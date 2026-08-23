import { DarkTheme, NavigationContainer, Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';

import { useAppState } from '../context/AppStateContext';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { PaywallScreen } from '../screens/PaywallScreen';
import { RenewalAlertsScreen } from '../screens/RenewalAlertsScreen';
import { SubscriptionDetailScreen } from '../screens/SubscriptionDetailScreen';
import { colors } from '../theme/colors';
import { MainTabs } from './MainTabs';

export type RootStackParamList = {
  Onboarding: undefined;
  Paywall: undefined;
  Main: undefined;
  RenewalAlerts: undefined;
  SubscriptionDetail: { subscriptionId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.surface,
    border: colors.border,
    primary: colors.teal,
    text: colors.textPrimary,
  },
};

export function RootNavigator() {
  const { state, isLoading } = useAppState();

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator color={colors.teal} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!state.hasOnboarded ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : !state.isSubscribed ? (
          <Stack.Screen name="Paywall" component={PaywallScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen
              name="RenewalAlerts"
              component={RenewalAlertsScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen name="SubscriptionDetail" component={SubscriptionDetailScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
