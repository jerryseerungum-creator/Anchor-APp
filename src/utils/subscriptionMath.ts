import { BudgetStatus } from '../theme/colors';
import { BillingCycle, Subscription } from '../types';

export function toMonthlyEquivalent(cost: number, cycle: BillingCycle): number {
  switch (cycle) {
    case 'weekly':
      return (cost * 52) / 12;
    case 'fortnightly':
      return (cost * 26) / 12;
    case 'yearly':
      return cost / 12;
    case 'monthly':
    default:
      return cost;
  }
}

export function monthlyTotal(subscriptions: Subscription[]): number {
  return subscriptions.reduce(
    (sum, sub) => sum + toMonthlyEquivalent(sub.cost, sub.cycle),
    0
  );
}

export function annualTotal(subscriptions: Subscription[]): number {
  return monthlyTotal(subscriptions) * 12;
}

export function percentOfBudget(monthly: number, budget: number): number {
  if (!budget || budget <= 0) return 0;
  return (monthly / budget) * 100;
}

export function budgetStatus(percent: number): BudgetStatus {
  if (percent > 20) return 'Heavy';
  if (percent >= 10) return 'Watch';
  return 'Safe';
}

export function daysUntil(dateIso: string): number {
  const now = new Date();
  const target = new Date(dateIso);
  const msPerDay = 1000 * 60 * 60 * 24;
  const startOfNow = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfTarget = Date.UTC(
    target.getFullYear(),
    target.getMonth(),
    target.getDate()
  );
  return Math.round((startOfTarget - startOfNow) / msPerDay);
}

export function upcomingRenewals(
  subscriptions: Subscription[],
  withinDays = 30
): Subscription[] {
  return subscriptions
    .filter((sub) => sub.renewalDate)
    .filter((sub) => {
      const days = daysUntil(sub.renewalDate as string);
      return days >= 0 && days <= withinDays;
    })
    .sort(
      (a, b) => daysUntil(a.renewalDate as string) - daysUntil(b.renewalDate as string)
    );
}

export function formatCurrency(value: number): string {
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
