import React from "react";
import { BarChart2 } from "lucide-react";
import { TopToken } from "../data/mock";
import { clsx } from "clsx";

interface Props { tokens: TopToken[] }

const fmtVol = (v: number) =>
  v >= 1e9 ? `$${(v/1e9).toFixed(1)}B` :
  v >= 1e6 ? `$${(v/1e6).toFixed(0)}M` :
  `$${(v/1e3).toFixed(0)}K`;

export const TokenTable: React.FC<Props> = ({ tokens }) => (
  <div className="rounded-xl border border-border bg-surface overflow-hidden">
    <div className="flex items-center gap-2 px-5 py-4 border-b border-border">
      <BarChart2 className="w-4 h-4 text-cyan" />
      <h2 className="text-sm font-semibold text-text">Top Tokens by Smart Money</h2>
    </div>
    <table className="w-full">
      <thead className="border-b border-border bg-bg/50">
        <tr>
          {["Token","Chain","Volume","Buy","Sell","Netflow","Traders","Δ Price"].map(h => (
            <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tokens.map((t, i) => (
          <tr key={t.token_address} className={clsx(
            "border-b border-border/50 hover:bg-white/[0.02] transition-colors",
            i % 2 === 0 ? "" : "bg-white/[0.01]"
          )}>
            <td className="px-4 py-3">
              <span className="font-mono font-bold text-sm text-text">{t.token_symbol}</span>
            </td>
            <td className="px-4 py-3">
              <span className="text-[11px] bg-border/50 text-muted px-2 py-0.5 rounded font-mono">{t.chain}</span>
            </td>
            <td className="px-4 py-3 text-xs text-text font-mono">{fmtVol(t.volume)}</td>
            <td className="px-4 py-3 text-xs text-green font-mono">{fmtVol(t.buy_volume)}</td>
            <td className="px-4 py-3 text-xs text-red font-mono">{fmtVol(t.sell_volume)}</td>
            <td className="px-4 py-3">
              <span className={clsx("text-xs font-mono font-semibold", t.netflow >= 0 ? "text-green" : "text-red")}>
                {t.netflow >= 0 ? "+" : ""}{fmtVol(Math.abs(t.netflow))}
              </span>
            </td>
            <td className="px-4 py-3 text-xs text-muted font-mono">{t.nof_traders}</td>
            <td className="px-4 py-3">
              <span className={clsx("text-xs font-mono font-semibold", t.price_change >= 0 ? "text-green" : "text-red")}>
                {t.price_change >= 0 ? "+" : ""}{(t.price_change * 100).toFixed(2)}%
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
