import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BidModal from '../../components/BidModal';
import CountdownTimer from '../../components/CountdownTimer';
import { Colors, Spacing } from '../../constants/theme';
import { useAuction } from '../../services/AuctionContext';
import { formatNPR, timeAgo } from '../../utils/format';

const { width } = Dimensions.get('window');

export default function AuctionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getAuction, placeBid, isLoggedIn } = useAuction();

  const [showBidModal, setShowBidModal] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showFullDesc, setShowFullDesc] = useState(false);

  const auction = getAuction(id);

  if (!auction) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={{ color: Colors.muted, textAlign: 'center', marginTop: 80 }}>
          Auction not found.
        </Text>
      </SafeAreaView>
    );
  }

  const { artwork, status, current_bid, bid_count, bids } = auction;

  const handleBid = async (amount: number) => {
    await placeBid(auction.id, amount);
  };

  const handleBidPress = () => {
    if (!isLoggedIn) {
      Alert.alert(
        'Sign in required',
        'You need to be signed in to place a bid.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In', onPress: () => router.push('/(auth)/login' as any) },
        ],
      );
      return;
    }
    setShowBidModal(true);
  };

  const canBid = status === 'live';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>‹ Back</Text>
      </TouchableOpacity>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <View style={styles.imageCarousel}>
          <FlatList
            data={artwork.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => i.toString()}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveImageIndex(index);
            }}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.image} resizeMode="cover" />
            )}
          />
          {artwork.images.length > 1 && (
            <View style={styles.dotRow}>
              {artwork.images.map((_, i) => (
                <View
                  key={i}
                  style={[styles.dot, i === activeImageIndex && styles.dotActive]}
                />
              ))}
            </View>
          )}
        </View>

        <View style={styles.content}>
          {/* Status & Lot Info */}
          <View style={styles.statusRow}>
            <View style={[styles.statusBadge, { backgroundColor: status === 'live' ? Colors.success : status === 'upcoming' ? Colors.gold : Colors.muted }]}>
              <Text style={styles.statusText}>
                {status === 'live' ? '● LIVE' : status === 'upcoming' ? 'UPCOMING' : 'ENDED'}
              </Text>
            </View>
            <Text style={styles.category}>{artwork.category}</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>{artwork.title}</Text>
          <Text style={styles.artist}>{artwork.artist.name}</Text>
          <Text style={styles.artistNat}>
            {artwork.artist.nationality} · b. {artwork.artist.born}
          </Text>

          {/* Medium & Dimensions */}
          <View style={styles.detailsRow}>
            <Text style={styles.detail}>{artwork.medium}</Text>
            <Text style={styles.detailDot}>·</Text>
            <Text style={styles.detail}>{artwork.dimensions}</Text>
            <Text style={styles.detailDot}>·</Text>
            <Text style={styles.detail}>{artwork.year}</Text>
          </View>

          <View style={styles.goldLine} />

          {/* Countdown */}
          {status !== 'ended' && (
            <CountdownTimer
              endsAt={auction.ends_at}
              startsAt={auction.starts_at}
              status={status}
            />
          )}

          {/* Bid Info */}
          <View style={styles.bidInfoBox}>
            <View style={styles.bidInfoRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.bidInfoLabel}>
                  {status === 'ended' ? 'SOLD FOR' : status === 'live' ? 'CURRENT BID' : 'STARTING BID'}
                </Text>
                <Text style={styles.currentBidText}>
                  NPR {formatNPR(current_bid)}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.bidInfoLabel}>ESTIMATE</Text>
                <Text style={styles.estimateText}>
                  NPR {formatNPR(artwork.estimate_low)}–{formatNPR(artwork.estimate_high)}
                </Text>
                <Text style={styles.bidCount}>{bid_count} bids</Text>
              </View>
            </View>
          </View>

          {/* Bid Button */}
          {canBid && (
            <TouchableOpacity style={styles.bidBtn} onPress={handleBidPress}>
              <Text style={styles.bidBtnText}>PLACE A BID</Text>
            </TouchableOpacity>
          )}

          <View style={styles.goldLine} />

          {/* Description */}
          <Text style={styles.sectionHeading}>ABOUT THIS WORK</Text>
          <Text style={styles.description} numberOfLines={showFullDesc ? undefined : 4}>
            {artwork.description}
          </Text>
          <TouchableOpacity onPress={() => setShowFullDesc(!showFullDesc)}>
            <Text style={styles.readMore}>{showFullDesc ? 'Read less' : 'Read more'}</Text>
          </TouchableOpacity>

          {/* Artist Bio */}
          <Text style={styles.sectionHeading}>ABOUT THE ARTIST</Text>
          <Text style={styles.description}>{artwork.artist.bio}</Text>

          {/* Provenance */}
          {artwork.provenance && (
            <>
              <Text style={styles.sectionHeading}>PROVENANCE</Text>
              <Text style={styles.description}>{artwork.provenance}</Text>
            </>
          )}

          <View style={styles.goldLine} />

          {/* Bid History */}
          {bids && bids.length > 0 && (
            <>
              <Text style={styles.sectionHeading}>BID HISTORY</Text>
              {bids.map((bid, idx) => (
                <View key={bid.id} style={styles.bidHistoryRow}>
                  <View style={styles.bidHistoryLeft}>
                    <Text style={styles.bidHistoryRank}>#{idx + 1}</Text>
                    <View>
                      <Text style={styles.bidHistoryName}>{bid.user_name}</Text>
                      <Text style={styles.bidHistoryTime}>{timeAgo(bid.placed_at)}</Text>
                    </View>
                  </View>
                  <Text style={styles.bidHistoryAmount}>NPR {formatNPR(bid.amount)}</Text>
                </View>
              ))}
            </>
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Sticky Bid Footer */}
      {canBid && (
        <View style={styles.stickyFooter}>
          <View>
            <Text style={styles.footerLabel}>CURRENT BID</Text>
            <Text style={styles.footerBid}>NPR {formatNPR(current_bid)}</Text>
          </View>
          <TouchableOpacity style={styles.footerBidBtn} onPress={handleBidPress}>
            <Text style={styles.footerBidBtnText}>BID NOW</Text>
          </TouchableOpacity>
        </View>
      )}

      <BidModal
        visible={showBidModal}
        currentBid={current_bid}
        auctionTitle={artwork.title}
        onClose={() => setShowBidModal(false)}
        onConfirm={handleBid}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  backBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backText: { fontSize: 16, color: Colors.primary },
  scroll: { flex: 1 },
  imageCarousel: { backgroundColor: '#000' },
  image: { width, height: 360 },
  dotRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.4)' },
  dotActive: { backgroundColor: '#FFF' },
  content: { padding: Spacing.md, backgroundColor: Colors.surface },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: Spacing.sm },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { color: '#FFF', fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  category: { fontSize: 11, color: Colors.muted, letterSpacing: 1.5 },
  title: {
    fontSize: 26,
    fontFamily: 'Georgia',
    color: Colors.primary,
    lineHeight: 34,
    marginBottom: 4,
  },
  artist: { fontSize: 16, color: Colors.primary, fontStyle: 'italic', marginBottom: 2 },
  artistNat: { fontSize: 12, color: Colors.muted },
  detailsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  detail: { fontSize: 12, color: Colors.muted },
  detailDot: { fontSize: 12, color: Colors.border },
  goldLine: { height: 1, backgroundColor: Colors.gold, opacity: 0.3, marginVertical: Spacing.md },
  bidInfoBox: {
    backgroundColor: Colors.background,
    padding: Spacing.md,
    marginVertical: Spacing.sm,
  },
  bidInfoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  bidInfoLabel: { fontSize: 10, letterSpacing: 1.5, color: Colors.muted, marginBottom: 4 },
  currentBidText: { fontSize: 28, fontFamily: 'Georgia', color: Colors.primary },
  estimateText: { fontSize: 13, color: Colors.muted },
  bidCount: { fontSize: 11, color: Colors.gold, marginTop: 2 },
  bidBtn: {
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    alignItems: 'center',
    marginVertical: Spacing.sm,
  },
  bidBtnText: { color: '#FFF', letterSpacing: 2, fontWeight: '700', fontSize: 14 },
  sectionHeading: {
    fontSize: 10,
    letterSpacing: 2,
    color: Colors.muted,
    fontWeight: '600',
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  description: { fontSize: 14, color: Colors.primary, lineHeight: 23 },
  readMore: { color: Colors.gold, fontSize: 13, marginTop: 6, fontStyle: 'italic' },
  bidHistoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  bidHistoryLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bidHistoryRank: { fontSize: 12, color: Colors.muted, width: 24 },
  bidHistoryName: { fontSize: 14, color: Colors.primary },
  bidHistoryTime: { fontSize: 11, color: Colors.muted, marginTop: 1 },
  bidHistoryAmount: { fontSize: 15, fontFamily: 'Georgia', color: Colors.primary },
  stickyFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  footerLabel: { fontSize: 10, letterSpacing: 1.5, color: Colors.muted, marginBottom: 2 },
  footerBid: { fontSize: 18, fontFamily: 'Georgia', color: Colors.primary },
  footerBidBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 12,
  },
  footerBidBtnText: { color: '#FFF', letterSpacing: 2, fontWeight: '700', fontSize: 13 },
});
