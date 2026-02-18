import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { MOCK_AUCTIONS, MOCK_USER } from '../data/mockData';
import { Auction, Bid, User } from '../types';

interface State {
  auctions: Auction[];
  currentUser: User | null;
  isLoggedIn: boolean;
  loading: boolean;
}

type Action =
  | { type: 'SET_AUCTIONS'; auctions: Auction[] }
  | { type: 'PLACE_BID'; auctionId: string; bid: Bid }
  | { type: 'LOGIN'; user: User }
  | { type: 'LOGOUT' }
  | { type: 'SET_LOADING'; loading: boolean };

const initialState: State = {
  auctions: MOCK_AUCTIONS,
  currentUser: null,
  isLoggedIn: false,
  loading: false,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_AUCTIONS':
      return { ...state, auctions: action.auctions };
    case 'PLACE_BID': {
      const auctions = state.auctions.map((a) => {
        if (a.id !== action.auctionId) return a;
        return {
          ...a,
          current_bid: action.bid.amount,
          bid_count: a.bid_count + 1,
          bids: [action.bid, ...(a.bids ?? [])],
        };
      });
      return { ...state, auctions };
    }
    case 'LOGIN':
      return { ...state, currentUser: action.user, isLoggedIn: true };
    case 'LOGOUT':
      return { ...state, currentUser: null, isLoggedIn: false };
    case 'SET_LOADING':
      return { ...state, loading: action.loading };
    default:
      return state;
  }
}

interface ContextValue extends State {
  placeBid: (auctionId: string, amount: number) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  getAuction: (id: string) => Auction | undefined;
}

const AuctionContext = createContext<ContextValue | null>(null);

export function AuctionProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const getAuction = (id: string) => state.auctions.find((a) => a.id === id);

  const login = async (email: string, _password: string) => {
    // In production: await signIn(email, password)
    dispatch({ type: 'LOGIN', user: { ...MOCK_USER, email } });
  };

  const register = async (name: string, email: string, _password: string) => {
    // In production: await signUp(email, password, name)
    dispatch({
      type: 'LOGIN',
      user: { ...MOCK_USER, name, email, bidsPlaced: 0, wonAuctions: 0 },
    });
  };

  const logout = () => dispatch({ type: 'LOGOUT' });

  const placeBid = async (auctionId: string, amount: number) => {
    if (!state.currentUser) throw new Error('You must be logged in to bid.');
    const auction = getAuction(auctionId);
    if (!auction) throw new Error('Auction not found.');
    if (amount <= auction.current_bid)
      throw new Error(`Bid must exceed current bid of NPR ${auction.current_bid.toLocaleString()}.`);

    const bid: Bid = {
      id: `bid-${Date.now()}`,
      auction_id: auctionId,
      user_id: state.currentUser.id,
      user_name: state.currentUser.name,
      amount,
      placed_at: new Date().toISOString(),
    };

    dispatch({ type: 'PLACE_BID', auctionId, bid });
  };

  return (
    <AuctionContext.Provider value={{ ...state, placeBid, login, register, logout, getAuction }}>
      {children}
    </AuctionContext.Provider>
  );
}

export function useAuction() {
  const ctx = useContext(AuctionContext);
  if (!ctx) throw new Error('useAuction must be used within AuctionProvider');
  return ctx;
}
