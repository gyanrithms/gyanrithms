-- Ruchi Art Auction App – Supabase Schema

-- Artists
create table artists (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  nationality text not null,
  bio text,
  born int,
  died int,
  created_at timestamptz default now()
);

-- Artworks
create table artworks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  artist_id uuid references artists(id) on delete cascade,
  year int not null,
  medium text not null,
  dimensions text not null,
  description text,
  images text[] not null default '{}',
  provenance text,
  estimate_low numeric not null,
  estimate_high numeric not null,
  category text check (category in ('Photography','Painting','Sculpture','Print','Drawing','Mixed Media')),
  created_at timestamptz default now()
);

-- Auctions
create table auctions (
  id uuid primary key default gen_random_uuid(),
  artwork_id uuid references artworks(id) on delete cascade,
  status text check (status in ('upcoming','live','ended')) default 'upcoming',
  starting_bid numeric not null,
  current_bid numeric not null,
  bid_count int not null default 0,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  winner_id uuid references auth.users(id),
  featured boolean default false,
  created_at timestamptz default now()
);

-- Bids
create table bids (
  id uuid primary key default gen_random_uuid(),
  auction_id uuid references auctions(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  user_name text not null,
  amount numeric not null,
  placed_at timestamptz default now()
);

-- Profiles (extends auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  verified boolean default false,
  bids_placed int default 0,
  won_auctions int default 0,
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name)
  values (new.id, new.raw_user_meta_data->>'name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Increment bid count helper
create or replace function increment_bid_count(auction_id uuid)
returns int as $$
  update auctions set bid_count = bid_count + 1 where id = auction_id returning bid_count;
$$ language sql;

-- Row Level Security
alter table auctions enable row level security;
alter table bids enable row level security;
alter table profiles enable row level security;
alter table artworks enable row level security;
alter table artists enable row level security;

-- Public can read all auctions, artworks, artists
create policy "Public read auctions" on auctions for select using (true);
create policy "Public read artworks" on artworks for select using (true);
create policy "Public read artists" on artists for select using (true);
create policy "Public read bids" on bids for select using (true);

-- Authenticated users can insert bids
create policy "Auth insert bids" on bids for insert
  with check (auth.uid() = user_id);

-- Users can read/update their own profile
create policy "Own profile read" on profiles for select
  using (auth.uid() = id);
create policy "Own profile update" on profiles for update
  using (auth.uid() = id);
