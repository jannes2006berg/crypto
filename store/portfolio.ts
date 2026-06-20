'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PortfolioAsset } from '@/types/crypto';
import { resolveCoinId } from '@/lib/api/coingecko';
const seed: PortfolioAsset[] = [
 { id:'seed-btc', coingeckoId:'bitcoin', symbol:'BTC', name:'Bitcoin', amount:0.42, purchasePrice:61800, createdAt:1717200000000 },
 { id:'seed-eth', coingeckoId:'ethereum', symbol:'ETH', name:'Ethereum', amount:6.8, purchasePrice:3120, createdAt:1717286400000 },
 { id:'seed-sol', coingeckoId:'solana', symbol:'SOL', name:'Solana', amount:82, purchasePrice:142, createdAt:1717372800000 }
];
type State = { assets: PortfolioAsset[]; addAsset: (asset: Omit<PortfolioAsset,'id'|'coingeckoId'|'createdAt'> & { coingeckoId?: string }) => void; removeAsset: (id: string) => void; updateAsset: (id: string, patch: Partial<Pick<PortfolioAsset,'amount'|'purchasePrice'>>) => void };
export const usePortfolioStore = create<State>()(persist((set) => ({ assets: seed, addAsset: (asset) => set((s) => ({ assets: [{ ...asset, id: crypto.randomUUID(), symbol: asset.symbol.toUpperCase(), coingeckoId: asset.coingeckoId || resolveCoinId(asset.symbol), createdAt: Date.now() }, ...s.assets] })), removeAsset: (id) => set((s) => ({ assets: s.assets.filter((a) => a.id !== id) })), updateAsset: (id, patch) => set((s) => ({ assets: s.assets.map((a) => a.id === id ? { ...a, ...patch } : a) })) }), { name:'neonvault-portfolio', version:1 }));
