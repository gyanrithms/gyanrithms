import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors, Spacing } from '../constants/theme';
import { Auction } from '../types';
import { formatNPR } from '../utils/format';
import CountdownTimer from './CountdownTimer';

interface Props {
  auction: Auction;
  featured?: boolean;
}

const { width } = Dimensions.get('window');

export default function ArtworkCard({ auction, featured = false }: Props) {
  const router = useRouter();
  const { artwork, status, current_bid, bid_count } = auction;

  const statusColor =
    status === 'live' ? Colors.success : status === 'upcoming' ? Colors.gold : Colors.muted;
  const statusLabel =
    status === 'live' ? 'LIVE' : status === 'upcoming' ? 'UPCOMING' : 'ENDED';

  return (
    <TouchableOpacity
      style={[styles.card, featured && styles.featuredCard]}
      activeOpacity={0.9}
      onPress={() => router.push(`/auction/${auction.id}` as any)}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: artwork.images[0] }}
          style={[styles.image, featured && styles.featuredImage]}
          resizeMode="cover"
        />
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{statusLabel}</Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.category}>{artwork.category.toUpperCase()}</Text>
        <Text style={styles.title} numberOfLines={2}>{artwork.title}</Text>
        <Text style={styles.artist}>{artwork.artist.name}</Text>
        <Text style={styles.medium}>{artwork.medium}, {artwork.year}</Text>

        <View style={styles.divider} />

        {status !== 'ended' && (
          <CountdownTimer
            endsAt={auction.ends_at}
            startsAt={auction.starts_at}
            status={status}
          />
        )}

        <View style={styles.priceRow}>
          <View>
            <Text style={styles.priceLabel}>
              {status === 'ended' ? 'SOLD FOR' : status === 'live' ? 'CURRENT BID' : 'ESTIMATE'}
            </Text>
            <Text style={styles.price}>
              {status === 'upcoming'
                ? `NPR ${formatNPR(artwork.estimate_low)} – ${formatNPR(artwork.estimate_high)}`
                : `NPR ${formatNPR(current_bid)}`}
            </Text>
          </View>
          {status !== 'upcoming' && (
            <View style={styles.bidCount}>
              <Text style={styles.bidCountText}>{bid_count}</Text>
              <Text style={styles.bidCountLabel}>BIDS</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  featuredCard: {
    marginHorizontal: 0,
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  imageWrapper: { position: 'relative' },
  image: {
    width: '100%',
    height: 240,
    backgroundColor: Colors.border,
  },
  featuredImage: { height: 320 },
  statusBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  info: { padding: Spacing.md },
  category: {
    fontSize: 10,
    color: Colors.gold,
    letterSpacing: 2,
    fontWeight: '600',
    marginBottom: 4,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Georgia',
    color: Colors.primary,
    fontWeight: '400',
    lineHeight: 26,
    marginBottom: 4,
  },
  artist: {
    fontSize: 13,
    color: Colors.primary,
    fontStyle: 'italic',
    marginBottom: 2,
  },
  medium: { fontSize: 12, color: Colors.muted },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.sm,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 4,
  },
  priceLabel: { fontSize: 10, color: Colors.muted, letterSpacing: 1.5, marginBottom: 3 },
  price: {
    fontSize: 18,
    fontFamily: 'Georgia',
    color: Colors.primary,
    fontWeight: '400',
  },
  bidCount: { alignItems: 'center' },
  bidCountText: { fontSize: 20, fontFamily: 'Georgia', color: Colors.gold },
  bidCountLabel: { fontSize: 9, color: Colors.muted, letterSpacing: 1.5 },
});
