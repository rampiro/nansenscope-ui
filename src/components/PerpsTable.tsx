import React from "react";
import { Activity } from "lucide-react";
import { PerpMarket } from "../data/mock";
import { clsx } from "clsx";

interface Props { markets: PerpMarket[] }

const fmt = (v: number) =>
  v >= 1e9 ? `$${(v/1e9).toFixed(1)}B` :
  v >= 1e6 ? `$${(v/1e6).toFixed(0)}M` :
  `$${(v/1e3).toFixed(0)}K`;

export const PerpsTable: React.FC<Props> = ({ markets }) => (
  <div className="rounded-xl border border-border bg-surface overflow-hidden">
    <div className="flex items-center gap-2 px-5 py-4 border-b border-border">
      <Activity className="w-4 h-4 text-green" />
      <h2 className="text-sm font-semibold text-text">Hyperliquid Perps</h2>
    </div>
    <table className="w-full">
      <thead className="border-b border-border bg-bg/50">
        <tr>
          {["Asset","Long OI","Short OI","L/S Ratio","Funding (ann.)","Total OI"].map(h => (
            <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {markets.map((m, i) => {
          const annFunding = (m.funding_rate * 3 * 365 * 100).toFixed(1);
          const bullish = m.long_short_ratio > 1;
          return (
            <tr key={m.asset} className={clsx(
              "border-b border-border/50 hover:bg-white/[0.02] transition-colors",
              i % 2 === 0 ? "" : "bg-white/[0.01]"
            )}>
              <td className="px-4 py-3">
                <span className="font-mono font-bold text-sm text-text">{m.asset}</span>
              </td>
              <td className="px-4 py-3 text-xs text-green font-mono">{fmt(m.long_usd)}</td>
              <td className="px-4 py-3 text-xs text-red font-mono">{fmt(m.short_usd)}</td>
              <td className="px-4 py-3">
                <span className={clsx("text-xs font-bold font-mono", bullish ? "text-green" : "text-red")}>
                  {m.long_short_ratio.toFixed(2)}x
                </span>
                <div className="mt-1 w-20 h-1 bg-border rounded-full overflow-hidden">
                  <div
                    className={clsx("h-full rounded-full", bullish ? "bg-green" : "bg-red")}
                    style={{ width: `${Math.min(100, (m.long_short_ratio / 3) * 100)}%` }}
                  />
                </div>
              </td>
              <td className="px-4 py-3">
                <span className={clsx("text-xs font-mono", m.funding_rate >= 0 ? "text-green" : "text-red")}>
                  {m.funding_rate >= 0 ? "+" : ""}{annFunding}%
                </span>
              </td>
              <td className="px-4 py-3 text-xs text-muted font-mono">{fmt(m.total_oi_usd)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);
