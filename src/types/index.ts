export type BillingCycle = 'weekly' | 'fortnightly' | 'monthly' | 'yearly';

export type Category =
  | 'Streaming'
  | 'Software'
  | 'Fitness'
  | 'Cloud Storage'
  | 'Gaming'
  | 'Other';

export interface Subscription {
  id: string;
  name: string;
  cost: number;
  cycle: BillingCycle;
  category: Category;
  renewalDate?: string; // ISO date string, optional
}

export interface User {
  monthlyBudget: number;
}

export type PlanId = 'monthly' | 'annual';

export interface AppState {
  hasOnboarded: boolean;
  monthlyBudget: number | null;
  subscriptions: Subscription[];
  isSubscribed: boolean;
  plan: PlanId | null;
  notificationsEnabled: boolean;
}
