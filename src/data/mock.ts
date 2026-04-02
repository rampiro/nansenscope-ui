// Mock data matching real Nansen API response format

export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
export type SignalType = "accumulation" | "exit" | "screener" | "netflow" | "dex_trade" | "dca" | "convergence";

export interface Signal {
  key: string;
  type: SignalType;
  severity: Severity;
  score: number;
  chain: string;
  token: string | null;
  description: string;
  value_usd: number | null;
  detected_at: string;
}

export interface ChainFlow {
  chain: string;
  inflow_usd: number;
  outflow_usd: number;
  netflow_usd: number;
}

export interface Alert {
  id: string;
  rule_name: string;
  severity: Severity;
  title: string;
  triggered_at: string;
}

export interface PerpMarket {
  asset: string;
  long_usd: number;
  short_usd: number;
  long_short_ratio: number;
  funding_rate: number;
  total_oi_usd: number;
}

export interface TopToken {
  chain: string;
  token_symbol: string;
  token_address: string;
  volume: number;
  buy_volume: number;
  sell_volume: number;
  netflow: number;
  nof_traders: number;
  price_change: number;
  market_cap_usd: number;
}

// ── Live mock data (mirrors real Nansen API fields) ───────────────────────────

export const SIGNALS: Signal[] = [
  { key: "a1", type: "accumulation", severity: "CRITICAL", score: 97, chain: "solana",   token: "PUMP",        description: "Accumulation 183x buy/sell on PUMP (solana) — buy=$0.02M vs sell=$0.00M",                 value_usd:  18500,   detected_at: "2026-04-02T09:41:00Z" },
  { key: "a2", type: "exit",         severity: "CRITICAL", score: 95, chain: "base",     token: "KELLYCLAUDE", description: "Exit signal 9.6x sell/buy on KELLYCLAUDE (base) — sell=$0.02M vs buy=$0.00M",            value_usd: -22000,   detected_at: "2026-04-02T09:38:00Z" },
  { key: "a3", type: "screener",     severity: "HIGH",     score: 82, chain: "ethereum", token: "WETH",        description: "Smart money screener: WETH on ethereum — 14 traders, vol=$409M",                         value_usd:  409e6,   detected_at: "2026-04-02T09:35:00Z" },
  { key: "a4", type: "netflow",      severity: "HIGH",     score: 78, chain: "ethereum", token: "USDC",        description: "$85.16M net outflow on USDC (ethereum)",                                                 value_usd: -85.16e6, detected_at: "2026-04-02T09:30:00Z" },
  { key: "a5", type: "accumulation", severity: "HIGH",     score: 74, chain: "base",     token: "USDC",        description: "Accumulation 3.2x buy/sell on USDC (base) — buy=$34M vs sell=$10.6M",                   value_usd:  33.9e6,  detected_at: "2026-04-02T09:25:00Z" },
  { key: "a6", type: "screener",     severity: "HIGH",     score: 71, chain: "solana",   token: "SOL",         description: "Smart money screener: SOL on solana — 9 traders, vol=$212M",                             value_usd:  212e6,   detected_at: "2026-04-02T09:20:00Z" },
  { key: "a7", type: "dex_trade",    severity: "MEDIUM",   score: 65, chain: "arbitrum", token: "ARB",         description: "Smart money DEX trade $1.2M on ARB (arbitrum)",                                          value_usd:  1.2e6,   detected_at: "2026-04-02T09:15:00Z" },
  { key: "a8", type: "netflow",      severity: "MEDIUM",   score: 62, chain: "base",     token: "USDC",        description: "$33.96M net inflow on USDC (base)",                                                      value_usd:  33.96e6, detected_at: "2026-04-02T09:10:00Z" },
];

export const CHAIN_FLOWS: ChainFlow[] = [
  { chain: "ethereum", inflow_usd: 448.6e6,  outflow_usd: 533.8e6,  netflow_usd: -85.2e6  },
  { chain: "base",     inflow_usd: 651.2e6,  outflow_usd: 617.2e6,  netflow_usd:  33.9e6  },
  { chain: "solana",   inflow_usd: 520.0e6,  outflow_usd: 502.0e6,  netflow_usd:  18.0e6  },
  { chain: "arbitrum", inflow_usd: 198.3e6,  outflow_usd: 210.1e6,  netflow_usd: -11.8e6  },
  { chain: "bnb",      inflow_usd: 312.5e6,  outflow_usd: 287.4e6,  netflow_usd:  25.1e6  },
  { chain: "polygon",  inflow_usd:  89.2e6,  outflow_usd:  94.7e6,  netflow_usd:  -5.5e6  },
  { chain: "optimism", inflow_usd:  67.1e6,  outflow_usd:  71.3e6,  netflow_usd:  -4.2e6  },
  { chain: "avalanche",inflow_usd:  45.8e6,  outflow_usd:  42.1e6,  netflow_usd:   3.7e6  },
];

export const ALERTS: Alert[] = [
  { id: "al1", rule_name: "Whale Accumulation",            severity: "CRITICAL", title: "CRITICAL: Smart money accumulating PUMP on Solana",  triggered_at: "2026-04-02T09:41:00Z" },
  { id: "al2", rule_name: "Smart Money Divergence",        severity: "HIGH",     title: "HIGH: Divergence detected on WETH — 14 smart wallets", triggered_at: "2026-04-02T09:35:00Z" },
  { id: "al3", rule_name: "Cross-Chain Flow",              severity: "HIGH",     title: "HIGH: Cross-chain movement across 4 networks",         triggered_at: "2026-04-02T09:30:00Z" },
  { id: "al4", rule_name: "New Token Smart Money Attention",severity: "MEDIUM",  title: "MEDIUM: New token KELLYCLAUDE spotted on Base",        triggered_at: "2026-04-02T09:22:00Z" },
];

export const PERP_MARKETS: PerpMarket[] = [
  { asset: "BTC",  long_usd: 1200e6, short_usd: 480e6,  long_short_ratio: 2.50, funding_rate: 0.0001,  total_oi_usd: 1680e6 },
  { asset: "ETH",  long_usd:  620e6, short_usd: 340e6,  long_short_ratio: 1.82, funding_rate: 0.00008, total_oi_usd:  960e6 },
  { asset: "SOL",  long_usd:  180e6, short_usd: 210e6,  long_short_ratio: 0.86, funding_rate: -0.00005,total_oi_usd:  390e6 },
  { asset: "ARB",  long_usd:   45e6, short_usd:  38e6,  long_short_ratio: 1.18, funding_rate: 0.00003, total_oi_usd:   83e6 },
  { asset: "DOGE", long_usd:   92e6, short_usd:  55e6,  long_short_ratio: 1.67, funding_rate: 0.00012, total_oi_usd:  147e6 },
];

export const TOP_TOKENS: TopToken[] = [
  { chain: "ethereum", token_symbol: "USDC", token_address: "0xa0b8...", volume: 983e6,  buy_volume: 449e6, sell_volume: 534e6, netflow: -85e6,  nof_traders: 1, price_change: -0.00002, market_cap_usd: 77.3e9 },
  { chain: "base",     token_symbol: "USDC", token_address: "0x833d...", volume: 619e6,  buy_volume: 432e6, sell_volume: 186e6, netflow:  34e6,  nof_traders: 3, price_change:  0.00001, market_cap_usd: 77.3e9 },
  { chain: "ethereum", token_symbol: "WETH", token_address: "0xc02a...", volume: 409e6,  buy_volume: 181e6, sell_volume: 228e6, netflow: -47e6,  nof_traders: 14,price_change: -0.02100, market_cap_usd: 28.1e9 },
  { chain: "solana",   token_symbol: "SOL",  token_address: "So11...",   volume: 212e6,  buy_volume: 119e6, sell_volume:  93e6, netflow:  26e6,  nof_traders: 9, price_change:  0.01800, market_cap_usd: 82.1e9 },
  { chain: "solana",   token_symbol: "PUMP", token_address: "pump...",   volume:  0.02e6,buy_volume: 0.02e6,sell_volume:  0.0,  netflow:  0.02e6,nof_traders: 1, price_change: -0.05900, market_cap_usd: 941e6  },
];
