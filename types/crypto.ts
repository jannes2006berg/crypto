export type AssetSymbol = 'BTC' | 'ETH' | 'SOL' | string;
export type PortfolioAsset = { id: string; coingeckoId: string; symbol: AssetSymbol; name: string; amount: number; purchasePrice: number; createdAt: number };
export type CoinMarket = { id: string; symbol: string; name: string; image: string; current_price: number; price_change_percentage_24h: number; price_change_24h: number; market_cap: number; total_volume: number; high_24h: number; low_24h: number; sparkline_in_7d?: { price: number[] } };
export type PortfolioComputedAsset = PortfolioAsset & { market?: CoinMarket; currentValue: number; investedValue: number; pnl: number; pnlPercent: number; dailyChange: number; dailyChangePercent: number };
export type PortfolioSummary = { totalBalance: number; invested: number; pnl: number; pnlPercent: number; dailyChange: number; dailyChangePercent: number };
export type ChartPoint = { name: string; value: number };
