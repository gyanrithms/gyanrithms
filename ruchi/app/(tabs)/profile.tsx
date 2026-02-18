import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../constants/theme';
import { useAuction } from '../../services/AuctionContext';

export default function ProfileScreen() {
  const { currentUser, isLoggedIn, logout } = useAuction();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: logout },
    ]);
  };

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
        </View>
        <View style={styles.notLoggedIn}>
          <Text style={styles.notLoggedInTitle}>Welcome to Ruchi</Text>
          <Text style={styles.notLoggedInSub}>
            Sign in to manage your account, track bids, and access your collection.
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

  const initials = currentUser?.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() ?? 'U';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.name}>{currentUser?.name}</Text>
          <Text style={styles.email}>{currentUser?.email}</Text>
          {currentUser?.verified && (
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>✓ Verified Bidder</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{currentUser?.bidsPlaced}</Text>
          <Text style={styles.statLabel}>BIDS PLACED</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{currentUser?.wonAuctions}</Text>
          <Text style={styles.statLabel}>LOTS WON</Text>
        </View>
      </View>

      <View style={styles.menuSection}>
        <Text style={styles.menuSectionLabel}>ACCOUNT</Text>
        {[
          { label: 'Bidding History', action: () => router.push('/(tabs)/my-bids' as any) },
          { label: 'Payment Methods', action: () => {} },
          { label: 'Notifications', action: () => {} },
          { label: 'Terms & Conditions', action: () => {} },
          { label: 'Privacy Policy', action: () => {} },
        ].map((item) => (
          <TouchableOpacity key={item.label} style={styles.menuItem} onPress={item.action}>
            <Text style={styles.menuItemText}>{item.label}</Text>
            <Text style={styles.menuChevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>SIGN OUT</Text>
      </TouchableOpacity>

      <Text style={styles.version}>Ruchi v1.0 · Nepal's Fine Art Auction House</Text>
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
  profileCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  avatar: {
    width: 64,
    height: 64,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFF', fontSize: 22, fontFamily: 'Georgia' },
  profileInfo: { flex: 1 },
  name: { fontSize: 20, fontFamily: 'Georgia', color: Colors.primary },
  email: { fontSize: 13, color: Colors.muted, marginTop: 2 },
  verifiedBadge: {
    backgroundColor: Colors.success,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  verifiedText: { color: '#FFF', fontSize: 10, fontWeight: '700' },
  statsRow: {
    backgroundColor: Colors.surface,
    flexDirection: 'row',
    marginTop: 1,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  stat: { flex: 1, alignItems: 'center', paddingVertical: Spacing.lg },
  statValue: { fontSize: 28, fontFamily: 'Georgia', color: Colors.primary },
  statLabel: { fontSize: 10, letterSpacing: 1.5, color: Colors.muted, marginTop: 4 },
  statDivider: { width: 1, backgroundColor: Colors.border },
  menuSection: {
    backgroundColor: Colors.surface,
    marginTop: Spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  menuSectionLabel: {
    fontSize: 10,
    letterSpacing: 2,
    color: Colors.muted,
    padding: Spacing.md,
    paddingBottom: 4,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  menuItemText: { fontSize: 15, color: Colors.primary },
  menuChevron: { fontSize: 20, color: Colors.muted },
  logoutBtn: {
    margin: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.error,
    padding: Spacing.md,
    alignItems: 'center',
  },
  logoutText: { color: Colors.error, letterSpacing: 2, fontWeight: '700', fontSize: 13 },
  version: { textAlign: 'center', fontSize: 11, color: Colors.muted, marginTop: Spacing.sm },
  notLoggedIn: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  notLoggedInTitle: { fontSize: 22, fontFamily: 'Georgia', color: Colors.primary, marginBottom: 12 },
  notLoggedInSub: { fontSize: 14, color: Colors.muted, textAlign: 'center', lineHeight: 21, marginBottom: Spacing.xl },
  loginBtn: { backgroundColor: Colors.primary, paddingHorizontal: 40, paddingVertical: 14, marginBottom: 12, width: '100%', alignItems: 'center' },
  loginBtnText: { color: '#FFF', letterSpacing: 2, fontWeight: '700', fontSize: 13 },
  registerBtn: { borderWidth: 1, borderColor: Colors.primary, paddingHorizontal: 40, paddingVertical: 14, width: '100%', alignItems: 'center' },
  registerBtnText: { color: Colors.primary, letterSpacing: 2, fontWeight: '700', fontSize: 13 },
});
