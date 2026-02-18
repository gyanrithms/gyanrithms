import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Replace these with your actual Supabase project URL and anon key
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? 'your-anon-key';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// ── Auctions ──────────────────────────────────────────────────────────────────

export async function fetchAuctions() {
  const { data, error } = await supabase
    .from('auctions')
    .select(`
      *,
      artwork:artworks (
        *,
        artist:artists (*)
      ),
      bids (*)
    `)
    .order('ends_at', { ascending: true });

  if (error) throw error;
  return data;
}

export async function fetchAuction(id: string) {
  const { data, error } = await supabase
    .from('auctions')
    .select(`
      *,
      artwork:artworks (
        *,
        artist:artists (*)
      ),
      bids (*)
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

// ── Bidding ───────────────────────────────────────────────────────────────────

export async function placeBid(auctionId: string, amount: number, userId: string, userName: string) {
  const { data, error } = await supabase
    .from('bids')
    .insert({
      auction_id: auctionId,
      user_id: userId,
      user_name: userName,
      amount,
      placed_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) throw error;

  // Update the current_bid on the auction
  await supabase
    .from('auctions')
    .update({ current_bid: amount, bid_count: supabase.rpc('increment_bid_count', { auction_id: auctionId }) })
    .eq('id', auctionId);

  return data;
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signUp(email: string, password: string, name: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } },
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getSession() {
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}
