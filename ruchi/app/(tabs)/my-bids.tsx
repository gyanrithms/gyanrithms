import { useRouter } from 'expo-router';
import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../constants/theme';
import { useAuction } from '../../services/AuctionContext';
import { Auction } from '../../types';
import { formatNPR } from '../../utils/format';

export default function MyBidsScreen() {
  const { auctions, currentUser, isLoggedIn } = useAuction();
  const router = useRouter();

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>My Bids</Text>
        </View>
        <View style={styles.notLoggedIn}>
          <Text style={styles.notLoggedInTitle}>Sign in to track your bids</Text>
          <Text style={styles.notLoggedInSub}>
            Monitor your active bids, watch live auctions, and review won lots.
          </Text>
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => router.push('/(auth)/login' as any)}
          >
            <Text style={styles.loginBtnText}>SIGN IN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.registerBtn}
            onPress={() => router.push('/(auth)/register' as any)}
          >
            <Text style={styles.registerBtnText}>CREATE ACCOUNT</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const myBidAuctions: { auction: Auction; myBid: number; isWinning: boolean }[] = auctions
    .filter((a) => a.bids?.some((b) => b.user_id === currentUser?.id))
    .map((a) => {
      const myBid = Math.max(...(a.bids?.filter((b) => b.user_id === currentUser?.id).map((b) => b.amount) ?? [0]));
      const isWinning = a.current_bid === myBid && a.status !== 'ended';
      return { auction: a, myBid, isWinning };
    });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bids</Text>
        <Text style={styles.subtitle}>{myBidAuctions.length} lots</Text>
      </View>

      <FlatList
        data={myBidAuctions}
        keyExtractor={(item) => item.auction.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No bids placed yet</Text>
            <Text style={styles.emptySub}>Browse our live auctions to start bidding.</Text>
            <TouchableOpacity
              style={styles.browseBtn}
              onPress={() => router.push('/(tabs)/auctions' as any)}
            >
              <Text style={styles.browseBtnText}>BROWSE AUCTIONS</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item: { auction, myBid, isWinning } }) => (
          <TouchableOpacity
            style={styles.bidItem}
            activeOpacity={0.85}
            onPress={() => router.push(`/auction/${auction.id}` as any)}
          >
            <View style={styles.bidItemTop}>
              <View style={{ flex: 1 }}>
                <Text style={styles.lotCategory}>{auction.artwork.category.toUpperCase()}</Text>
                <Text style={styles.lotTitle} numberOfLines={1}>{auction.artwork.title}</Text>
                <Text style={styles.lotArtist}>{auction.artwork.artist.name}</Text>
              </View>
              <View style={[styles.statusChip, { backgroundColor: isWinning ? Colors.success : auction.status === 'ended' ? Colors.muted : Colors.error }]}>
                <Text style={styles.statusChipText}>
                  {auction.status === 'ended' ? 'ENDED' : isWinning ? 'WINNING' : 'OUTBID'}
                </Text>
              </View>
            </View>

            <View style={styles.bidItemBottom}>
              <View>
                <Text style={styles.bidLabel}>YOUR BID</Text>
                <Text style={styles.bidAmount}>NPR {formatNPR(myBid)}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.bidLabel}>CURRENT BID</Text>
                <Text style={[styles.bidAmount, { color: isWinning ? Colors.success : Colors.primary }]}>
                  NPR {formatNPR(auction.current_bid)}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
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
  list: { paddingVertical: Spacing.md },
  bidItem: {
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
  },
  bidItemTop: { flexDirection: 'row', marginBottom: Spacing.sm, gap: 8 },
  lotCategory: { fontSize: 10, color: Colors.gold, letterSpacing: 1.5, marginBottom: 2 },
  lotTitle: { fontSize: 16, fontFamily: 'Georgia', color: Colors.primary },
  lotArtist: { fontSize: 12, color: Colors.muted, fontStyle: 'italic', marginTop: 2 },
  statusChip: { paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start' },
  statusChipText: { color: '#FFF', fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  bidItemBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.sm,
  },
  bidLabel: { fontSize: 9, letterSpacing: 1.5, color: Colors.muted, marginBottom: 2 },
  bidAmount: { fontSize: 16, fontFamily: 'Georgia', color: Colors.primary },
  notLoggedIn: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  notLoggedInTitle: { fontSize: 22, fontFamily: 'Georgia', color: Colors.primary, marginBottom: 12, textAlign: 'center' },
  notLoggedInSub: { fontSize: 14, color: Colors.muted, textAlign: 'center', lineHeight: 21, marginBottom: Spacing.xl },
  loginBtn: { backgroundColor: Colors.primary, paddingHorizontal: 40, paddingVertical: 14, marginBottom: 12, width: '100%', alignItems: 'center' },
  loginBtnText: { color: '#FFF', letterSpacing: 2, fontWeight: '700', fontSize: 13 },
  registerBtn: { borderWidth: 1, borderColor: Colors.primary, paddingHorizontal: 40, paddingVertical: 14, width: '100%', alignItems: 'center' },
  registerBtnText: { color: Colors.primary, letterSpacing: 2, fontWeight: '700', fontSize: 13 },
  empty: { alignItems: 'center', paddingTop: 80, paddingHorizontal: Spacing.xl },
  emptyTitle: { fontSize: 20, fontFamily: 'Georgia', color: Colors.primary, marginBottom: 8 },
  emptySub: { fontSize: 13, color: Colors.muted, textAlign: 'center', marginBottom: Spacing.xl },
  browseBtn: { backgroundColor: Colors.primary, paddingHorizontal: 32, paddingVertical: 12 },
  browseBtnText: { color: '#FFF', letterSpacing: 2, fontWeight: '700', fontSize: 12 },
});
