import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { AppState, PlanId, Subscription } from '../types';

const STORAGE_KEY = 'anchor:app-state';

const defaultState: AppState = {
  hasOnboarded: false,
  monthlyBudget: null,
  subscriptions: [],
  isSubscribed: false,
  plan: null,
  notificationsEnabled: true,
};

interface AppStateContextValue {
  state: AppState;
  isLoading: boolean;
  setMonthlyBudget: (budget: number) => Promise<void>;
  completeOnboarding: (budget: number) => Promise<void>;
  activatePlan: (plan: PlanId) => Promise<void>;
  addSubscription: (sub: Omit<Subscription, 'id'>) => Promise<void>;
  updateSubscription: (id: string, sub: Partial<Subscription>) => Promise<void>;
  removeSubscription: (id: string) => Promise<void>;
  setNotificationsEnabled: (enabled: boolean) => Promise<void>;
  signOut: () => Promise<void>;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setState({ ...defaultState, ...JSON.parse(raw) });
        }
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const persist = useCallback(async (next: AppState) => {
    setState(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const setMonthlyBudget = useCallback(
    async (budget: number) => {
      await persist({ ...state, monthlyBudget: budget });
    },
    [state, persist]
  );

  const completeOnboarding = useCallback(
    async (budget: number) => {
      await persist({ ...state, monthlyBudget: budget, hasOnboarded: true });
    },
    [state, persist]
  );

  const activatePlan = useCallback(
    async (plan: PlanId) => {
      await persist({ ...state, isSubscribed: true, plan });
    },
    [state, persist]
  );

  const addSubscription = useCallback(
    async (sub: Omit<Subscription, 'id'>) => {
      const newSub: Subscription = {
        ...sub,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      };
      await persist({ ...state, subscriptions: [...state.subscriptions, newSub] });
    },
    [state, persist]
  );

  const updateSubscription = useCallback(
    async (id: string, sub: Partial<Subscription>) => {
      await persist({
        ...state,
        subscriptions: state.subscriptions.map((item) =>
          item.id === id ? { ...item, ...sub } : item
        ),
      });
    },
    [state, persist]
  );

  const removeSubscription = useCallback(
    async (id: string) => {
      await persist({
        ...state,
        subscriptions: state.subscriptions.filter((item) => item.id !== id),
      });
    },
    [state, persist]
  );

  const setNotificationsEnabled = useCallback(
    async (enabled: boolean) => {
      await persist({ ...state, notificationsEnabled: enabled });
    },
    [state, persist]
  );

  const signOut = useCallback(async () => {
    await persist(defaultState);
  }, [persist]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      isLoading,
      setMonthlyBudget,
      completeOnboarding,
      activatePlan,
      addSubscription,
      updateSubscription,
      removeSubscription,
      setNotificationsEnabled,
      signOut,
    }),
    [
      state,
      isLoading,
      setMonthlyBudget,
      completeOnboarding,
      activatePlan,
      addSubscription,
      updateSubscription,
      removeSubscription,
      setNotificationsEnabled,
      signOut,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return ctx;
}
