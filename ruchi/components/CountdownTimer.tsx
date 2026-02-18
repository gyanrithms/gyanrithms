import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, Spacing } from '../constants/theme';

interface Props {
  endsAt: string;
  status: 'upcoming' | 'live' | 'ended';
  startsAt?: string;
}

function pad(n: number) {
  return n.toString().padStart(2, '0');
}

function getTimeLeft(target: string): { h: number; m: number; s: number; total: number } {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  const total = Math.floor(diff / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return { h, m, s, total };
}

export default function CountdownTimer({ endsAt, status, startsAt }: Props) {
  const target = status === 'upcoming' && startsAt ? startsAt : endsAt;
  const [time, setTime] = useState(() => getTimeLeft(target));

  useEffect(() => {
    if (status === 'ended') return;
    const interval = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(interval);
  }, [target, status]);

  if (status === 'ended') {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>AUCTION CLOSED</Text>
      </View>
    );
  }

  const label = status === 'upcoming' ? 'OPENS IN' : 'CLOSES IN';
  const urgent = status === 'live' && time.h === 0 && time.m < 10;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.clockRow}>
        <View style={styles.unit}>
          <Text style={[styles.digit, urgent && styles.urgent]}>{pad(time.h)}</Text>
          <Text style={styles.unitLabel}>HRS</Text>
        </View>
        <Text style={[styles.colon, urgent && styles.urgent]}>:</Text>
        <View style={styles.unit}>
          <Text style={[styles.digit, urgent && styles.urgent]}>{pad(time.m)}</Text>
          <Text style={styles.unitLabel}>MIN</Text>
        </View>
        <Text style={[styles.colon, urgent && styles.urgent]}>:</Text>
        <View style={styles.unit}>
          <Text style={[styles.digit, urgent && styles.urgent]}>{pad(time.s)}</Text>
          <Text style={styles.unitLabel}>SEC</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: Spacing.sm },
  label: {
    fontSize: 10,
    letterSpacing: 2,
    color: Colors.muted,
    fontFamily: 'System',
    fontWeight: '600',
    marginBottom: 6,
  },
  clockRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  unit: { alignItems: 'center', minWidth: 36 },
  digit: {
    fontSize: 28,
    fontWeight: '300',
    color: Colors.primary,
    fontFamily: 'Georgia',
    lineHeight: 32,
  },
  unitLabel: { fontSize: 9, color: Colors.muted, letterSpacing: 1.5, marginTop: 2 },
  colon: { fontSize: 24, color: Colors.muted, marginBottom: 10 },
  urgent: { color: Colors.error },
});
