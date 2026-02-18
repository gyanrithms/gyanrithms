import { useRouter } from 'expo-router';
import React from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ArtworkCard from '../../components/ArtworkCard';
import { Colors, Spacing } from '../../constants/theme';
import { useAuction } from '../../services/AuctionContext';

export default function HomeScreen() {
  const { auctions } = useAuction();
  const router = useRouter();

  const liveAuctions = auctions.filter((a) => a.status === 'live');
  const upcomingAuctions = auctions.filter((a) => a.status === 'upcoming');
  const featuredAuction = liveAuctions[0];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.wordmark}>RUCHI</Text>
          <Text style={styles.tagline}>Fine Art Auctions</Text>
        </View>

        {/* Gold divider */}
        <View style={styles.goldBar} />

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.sectionTitle}>FEATURED AUCTION</Text>
          {featuredAuction && <ArtworkCard auction={featuredAuction} featured />}
        </View>

        {/* Live Now */}
        {liveAuctions.length > 1 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>LIVE NOW</Text>
              <TouchableOpacity onPress={() => router.push('/(tabs)/auctions' as any)}>
                <Text style={styles.viewAll}>VIEW ALL</Text>
              </TouchableOpacity>
            </View>
            {liveAuctions.slice(1).map((a) => (
              <ArtworkCard key={a.id} auction={a} />
            ))}
          </View>
        )}

        {/* Upcoming */}
        {upcomingAuctions.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>COMING SOON</Text>
            {upcomingAuctions.map((a) => (
              <ArtworkCard key={a.id} auction={a} />
            ))}
          </View>
        )}

        {/* About Banner */}
        <View style={styles.aboutBanner}>
          <Text style={styles.aboutTitle}>Nepal's Premier Fine Art Auction House</Text>
          <Text style={styles.aboutText}>
            Ruchi connects collectors with exceptional Nepali and Himalayan artworks.
            Every lot is carefully curated and authenticated by our specialists.
          </Text>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1 },
  header: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.surface,
  },
  wordmark: {
    fontSize: 36,
    letterSpacing: 12,
    fontFamily: 'Georgia',
    color: Colors.primary,
    fontWeight: '400',
  },
  tagline: {
    fontSize: 11,
    letterSpacing: 3,
    color: Colors.muted,
    marginTop: 4,
    fontWeight: '300',
  },
  goldBar: {
    height: 2,
    backgroundColor: Colors.gold,
  },
  heroSection: { backgroundColor: Colors.surface },
  section: { paddingTop: Spacing.lg },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 11,
    letterSpacing: 3,
    color: Colors.muted,
    fontWeight: '600',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  viewAll: {
    fontSize: 10,
    letterSpacing: 2,
    color: Colors.gold,
    fontWeight: '600',
  },
  aboutBanner: {
    margin: Spacing.md,
    padding: Spacing.xl,
    backgroundColor: Colors.primary,
  },
  aboutTitle: {
    fontSize: 18,
    fontFamily: 'Georgia',
    color: '#FFF',
    marginBottom: Spacing.sm,
    lineHeight: 25,
  },
  aboutText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 20,
  },
});
