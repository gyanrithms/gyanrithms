import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ArtworkCard from '../../components/ArtworkCard';
import { Colors, Spacing } from '../../constants/theme';
import { useAuction } from '../../services/AuctionContext';
import { AuctionStatus } from '../../types';

type Filter = AuctionStatus | 'all';

const FILTERS: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Live', value: 'live' },
  { label: 'Upcoming', value: 'upcoming' },
  { label: 'Ended', value: 'ended' },
];

export default function AuctionsScreen() {
  const { auctions } = useAuction();
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = filter === 'all' ? auctions : auctions.filter((a) => a.status === filter);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Auctions</Text>
        <Text style={styles.subtitle}>{filtered.length} lots</Text>
      </View>

      {/* Filter Pills */}
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f.value}
            style={[styles.filterPill, filter === f.value && styles.filterPillActive]}
            onPress={() => setFilter(f.value)}
          >
            <Text
              style={[styles.filterText, filter === f.value && styles.filterTextActive]}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(a) => a.id}
        renderItem={({ item }) => <ArtworkCard auction={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No {filter} auctions</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: { fontSize: 28, fontFamily: 'Georgia', color: Colors.primary },
  subtitle: { fontSize: 12, color: Colors.muted, marginTop: 2 },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: 8,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterPillActive: { borderColor: Colors.primary, backgroundColor: Colors.primary },
  filterText: { fontSize: 12, color: Colors.muted, letterSpacing: 0.5 },
  filterTextActive: { color: Colors.surface, fontWeight: '600' },
  list: { paddingTop: Spacing.md },
  empty: { flex: 1, alignItems: 'center', paddingTop: 80 },
  emptyText: { color: Colors.muted, fontStyle: 'italic' },
});
