export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  verified: boolean;
  bidsPlaced: number;
  wonAuctions: number;
}

export interface Artist {
  id: string;
  name: string;
  nationality: string;
  bio: string;
  born?: number;
  died?: number;
}

export interface Artwork {
  id: string;
  title: string;
  artist: Artist;
  year: number;
  medium: string;
  dimensions: string;
  description: string;
  images: string[];
  provenance?: string;
  estimate_low: number;
  estimate_high: number;
  category: ArtworkCategory;
}

export type ArtworkCategory =
  | 'Photography'
  | 'Painting'
  | 'Sculpture'
  | 'Print'
  | 'Drawing'
  | 'Mixed Media';

export interface Auction {
  id: string;
  artwork: Artwork;
  status: AuctionStatus;
  starting_bid: number;
  current_bid: number;
  bid_count: number;
  starts_at: string;
  ends_at: string;
  winner_id?: string;
  bids?: Bid[];
  featured: boolean;
}

export type AuctionStatus = 'upcoming' | 'live' | 'ended';

export interface Bid {
  id: string;
  auction_id: string;
  user_id: string;
  user_name: string;
  amount: number;
  placed_at: string;
}

export type RootStackParamList = {
  '(tabs)': undefined;
  '(auth)/login': undefined;
  '(auth)/register': undefined;
  'auction/[id]': { id: string };
};
