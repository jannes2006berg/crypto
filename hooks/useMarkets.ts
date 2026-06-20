'use client';
import { useEffect, useMemo, useState } from 'react';
import { fetchMarkets } from '@/lib/api/coingecko';
import type { CoinMarket } from '@/types/crypto';
export function useMarkets(ids: string[], intervalMs = 45000) { const key = useMemo(() => Array.from(new Set(ids)).sort().join(','), [ids]); const [markets, setMarkets] = useState<CoinMarket[]>([]); const [isLoading, setLoading] = useState(true); const [error, setError] = useState<string | null>(null); useEffect(() => { let alive = true; async function load() { setError(null); try { const data = await fetchMarkets(key.split(',').filter(Boolean)); if (alive) setMarkets(data); } catch (e) { if (alive) setError(e instanceof Error ? e.message : 'Unable to load prices'); } finally { if (alive) setLoading(false); } } load(); const timer = setInterval(load, intervalMs); return () => { alive = false; clearInterval(timer); }; }, [key, intervalMs]); return { markets, isLoading, error }; }
