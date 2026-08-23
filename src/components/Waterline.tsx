import React, { useState } from 'react';
import { LayoutChangeEvent, StyleSheet, Text, View } from 'react-native';

import { categoryColors, colors, statusColors } from '../theme/colors';
import { Subscription } from '../types';
import { budgetStatus, percentOfBudget, toMonthlyEquivalent } from '../utils/subscriptionMath';

interface WaterlineProps {
  subscriptions: Subscription[];
  budget: number;
}

const WATCH_MARK = 10;
const HEAVY_MARK = 20;

export function Waterline({ subscriptions, budget }: WaterlineProps) {
  const [trackWidth, setTrackWidth] = useState(0);

  const onLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
  };

  const monthly = subscriptions.reduce(
    (sum, sub) => sum + toMonthlyEquivalent(sub.cost, sub.cycle),
    0
  );
  const totalPercent = percentOfBudget(monthly, budget);
  const status = budgetStatus(totalPercent);
  const clampedTotalPercent = Math.min(totalPercent, 100);
  const overflowPercent = Math.max(totalPercent - 100, 0);

  let cumulative = 0;
  const segments = subscriptions.map((sub) => {
    const subMonthly = toMonthlyEquivalent(sub.cost, sub.cycle);
    const subPercent = percentOfBudget(subMonthly, budget);
    const start = cumulative;
    const visibleEnd = Math.min(cumulative + subPercent, 100);
    const visibleWidth = Math.max(visibleEnd - start, 0);
    cumulative += subPercent;
    return {
      id: sub.id,
      color: categoryColors[sub.category],
      leftPercent: start,
      widthPercent: visibleWidth,
    };
  });

  return (
    <View style={styles.wrapper}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Waterline</Text>
        <View style={[styles.statusPill, { backgroundColor: `${statusColors[status]}26` }]}>
          <View style={[styles.statusDot, { backgroundColor: statusColors[status] }]} />
          <Text style={[styles.statusText, { color: statusColors[status] }]}>{status}</Text>
        </View>
      </View>

      <View style={styles.track} onLayout={onLayout}>
        {segments.map((seg) => (
          <View
            key={seg.id}
            style={[
              styles.segment,
              {
                left: `${seg.leftPercent}%`,
                width: `${seg.widthPercent}%`,
                backgroundColor: seg.color,
              },
            ]}
          />
        ))}

        {trackWidth > 0 && (
          <View style={[styles.markerLine, { left: `${WATCH_MARK}%` }]} pointerEvents="none" />
        )}
        {trackWidth > 0 && (
          <View
            style={[styles.markerLineFaint, { left: `${HEAVY_MARK}%` }]}
            pointerEvents="none"
          />
        )}

        {overflowPercent > 0 && (
          <View style={styles.overflowBadge}>
            <Text style={styles.overflowText}>+{Math.round(overflowPercent)}%</Text>
          </View>
        )}
      </View>

      <View style={styles.markerLabelRow}>
        <Text style={styles.markerLabel}>0%</Text>
        <Text style={[styles.markerLabel, styles.markerLabelHighlight]}>10%</Text>
        <Text style={styles.markerLabel}>100% of budget</Text>
      </View>

      <Text style={styles.summaryText}>
        {clampedTotalPercent < totalPercent
          ? `${Math.round(totalPercent)}% of budget used`
          : `${totalPercent.toFixed(1)}% of budget used`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    gap: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  track: {
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.surfaceElevated,
    overflow: 'hidden',
    position: 'relative',
  },
  segment: {
    position: 'absolute',
    top: 0,
    bottom: 0,
  },
  markerLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  markerLineFaint: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  overflowBadge: {
    position: 'absolute',
    right: 4,
    top: 3,
    bottom: 3,
    paddingHorizontal: 6,
    borderRadius: 8,
    backgroundColor: colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overflowText: {
    color: '#0A1420',
    fontSize: 10,
    fontWeight: '800',
  },
  markerLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  markerLabel: {
    color: colors.textMuted,
    fontSize: 11,
  },
  markerLabelHighlight: {
    color: colors.textSecondary,
    fontWeight: '700',
  },
  summaryText: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 10,
  },
});
