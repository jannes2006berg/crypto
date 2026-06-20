'use client';
import { AddAssetForm } from '@/components/AddAssetForm';
import { AssetTable } from '@/components/AssetTable';
import { useMarkets } from '@/hooks/useMarkets';
import { computeAssets } from '@/lib/portfolio';
import { usePortfolioStore } from '@/store/portfolio';
export default function PortfolioPage() { const assets = usePortfolioStore((s)=>s.assets); const { markets, error } = useMarkets(assets.map((a)=>a.coingeckoId)); const rows = computeAssets(assets, markets); return <div className="space-y-6"><div><p className="text-sm uppercase tracking-[.35em] text-cyan-200/60">Portfolio management</p><h1 className="mt-2 text-4xl font-semibold">Positions, cost basis and live P/L</h1>{error && <p className="mt-3 text-amber-200">Price feed warning: {error}</p>}</div><AddAssetForm/><AssetTable assets={rows} editable/></div> }
