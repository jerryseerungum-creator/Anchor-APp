import { Category } from '../types';

export const colors = {
  background: '#0A1420',
  surface: '#101E30',
  surfaceElevated: '#16283F',
  border: '#213A56',
  textPrimary: '#F2F6FB',
  textSecondary: '#8FA6C2',
  textMuted: '#5C7594',

  teal: '#2DD4BF',
  amber: '#F5A623',
  coral: '#FF6B6B',
  violet: '#9B8CFF',
  sky: '#4DA8FF',
  slate: '#8FA3BF',

  danger: '#FF6B6B',
  success: '#2DD4BF',
};

export const categoryColors: Record<Category, string> = {
  Streaming: colors.teal,
  Software: colors.amber,
  Fitness: colors.coral,
  'Cloud Storage': colors.violet,
  Gaming: colors.sky,
  Other: colors.slate,
};

export type BudgetStatus = 'Safe' | 'Watch' | 'Heavy';

export const statusColors: Record<BudgetStatus, string> = {
  Safe: colors.teal,
  Watch: colors.amber,
  Heavy: colors.coral,
};
