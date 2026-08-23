import { BillingCycle, Category } from '../types';

export interface SubscriptionPreset {
  name: string;
  cost: number;
  cycle: BillingCycle;
  category: Category;
}

export const subscriptionPresets: SubscriptionPreset[] = [
  { name: 'Netflix', cost: 15.99, cycle: 'monthly', category: 'Streaming' },
  { name: 'Spotify', cost: 11.99, cycle: 'monthly', category: 'Streaming' },
  { name: 'ChatGPT Plus', cost: 20, cycle: 'monthly', category: 'Software' },
  { name: 'iCloud+', cost: 2.99, cycle: 'monthly', category: 'Cloud Storage' },
  { name: 'Amazon Prime', cost: 139, cycle: 'yearly', category: 'Other' },
  { name: 'Adobe CC', cost: 54.99, cycle: 'monthly', category: 'Software' },
  { name: 'Gym', cost: 45, cycle: 'monthly', category: 'Fitness' },
  { name: 'Disney+', cost: 13.99, cycle: 'monthly', category: 'Streaming' },
];

export const categories: Category[] = [
  'Streaming',
  'Software',
  'Fitness',
  'Cloud Storage',
  'Gaming',
  'Other',
];

export const billingCycles: { label: string; value: BillingCycle }[] = [
  { label: 'Weekly', value: 'weekly' },
  { label: 'Fortnightly', value: 'fortnightly' },
  { label: 'Monthly', value: 'monthly' },
  { label: 'Yearly', value: 'yearly' },
];
