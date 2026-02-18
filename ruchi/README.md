# Ruchi – Fine Art Auctions

Nepal's premier fine art auction app, inspired by Christie's. Browse, bid, and collect exceptional Nepali and Himalayan artworks. Prices in NPR.

## Features

- **Live Auctions** – Real-time bidding with countdown timers
- **Browse & Discover** – Curated artworks across Photography, Painting, Sculpture, Drawing, and more
- **Bid History** – Full transparency on every lot
- **My Bids** – Track winning and outbid status in real time
- **User Accounts** – Secure auth via Supabase, verified bidder badges
- **Christie's-style UI** – Elegant serif typography, warm off-white palette, gold accents

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Mobile | React Native + Expo (SDK 54) |
| Language | TypeScript |
| Routing | Expo Router (file-based) |
| Backend | Supabase (PostgreSQL + Auth + Realtime) |
| State | React Context + useReducer |
| Target | iOS App Store (+ Android) |

## Getting Started

### 1. Install dependencies
```bash
cd ruchi
npm install
```

### 2. Set up Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL editor
3. Copy your Project URL and anon key

### 3. Configure environment
Create a `.env` file:
```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run the app
```bash
npx expo start
```
Press `i` for iOS simulator, `a` for Android.

## App Store Deployment

### Prerequisites
- Apple Developer Account ($99/year)
- macOS with Xcode installed (or use EAS Build)

### Build with EAS (recommended)
```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform ios
eas submit --platform ios
```

## Project Structure

```
ruchi/
├── app/
│   ├── _layout.tsx          # Root layout + providers
│   ├── (tabs)/
│   │   ├── index.tsx        # Home – featured & live auctions
│   │   ├── auctions.tsx     # All auctions with filters
│   │   ├── my-bids.tsx      # Bidding history
│   │   └── profile.tsx      # User profile
│   ├── (auth)/
│   │   ├── login.tsx
│   │   └── register.tsx
│   └── auction/[id].tsx     # Auction detail + bidding
├── components/
│   ├── ArtworkCard.tsx      # Card for auction listing
│   ├── BidModal.tsx         # Bid placement bottom sheet
│   └── CountdownTimer.tsx   # Live countdown with urgency states
├── constants/theme.ts       # Colors, typography, spacing
├── data/mockData.ts         # Seed data (replace with Supabase)
├── services/
│   ├── supabase.ts          # Supabase client & API calls
│   └── AuctionContext.tsx   # Global state (auctions, auth, bidding)
├── supabase/schema.sql      # Database schema + RLS policies
├── types/index.ts           # TypeScript interfaces
└── utils/format.ts          # NPR formatter, time helpers
```

## Currency

All prices are displayed in **Nepalese Rupee (NPR)** using the standard Nepali number formatting system (e.g. NPR 12,50,000).
