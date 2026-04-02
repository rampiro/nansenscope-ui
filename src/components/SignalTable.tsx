import React, { useState } from "react";
import { Zap, ChevronDown, ChevronUp } from "lucide-react";
import { Signal } from "../data/mock";
import { SeverityBadge } from "./SeverityBadge";
import { clsx } from "clsx";

const TYPE_COLORS: Record<string, string> = {
  accumulation: "text-green",
  exit:         "text-red",
  screener:     "text-cyan",
  netflow:      "text-yellow",
  dex_trade:    "text-cyan",
  dca:          "text-yellow",
  convergence:  "text-green",
};

const fmt = (v: number | null) =>
  v == null ? "—" :
  Math.abs(v) >= 1e6 ? `${v < 0 ? "-" : "+"}$${(Math.abs(v)/1e6).toFixed(1)}M` :
  Math.abs(v) >= 1e3 ? `${v < 0 ? "-" : "+"}$${(Math.abs(v)/1e3).toFixed(0)}K` :
  `${v < 0 ? "-" : "+"}$${Math.abs(v).toFixed(0)}`;

interface Props { signals: Signal[] }

export const SignalTable: React.FC<Props> = ({ signals }) => {
  const [sort, setSort]   = useState<"score" | "chain" | "type">("score");
  const [asc,  setAsc]    = useState(false);
  const [filter, setFilter] = useState<string>("all");

  const types = ["all", ...Array.from(new Set(signals.map(s => s.type)))];

  const sorted = [...signals]
    .filter(s => filter === "all" || s.type === filter)
    .sort((a, b) => {
      const v = sort === "score" ? a.score - b.score
              : sort === "chain" ? a.chain.localeCompare(b.chain)
              : a.type.localeCompare(b.type);
      return asc ? v : -v;
    });

  const toggle = (col: typeof sort) => {
    if (sort === col) setAsc(!asc);
    else { setSort(col); setAsc(false); }
  };

  const Th: React.FC<{ col: typeof sort; children: React.ReactNode }> = ({ col, children }) => (
    <th
      onClick={() => toggle(col)}
      className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider cursor-pointer hover:text-text select-none"
    >
      <span className="inline-flex items-center gap-1">
        {children}
        {sort === col
          ? asc ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
          : <ChevronDown className="w-3 h-3 opacity-30" />}
      </span>
    </th>
  );

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow" />
          <h2 className="text-sm font-semibold text-text">Live Signals</h2>
          <span className="ml-1 bg-yellow/10 text-yellow text-xs font-bold px-2 py-0.5 rounded-full border border-yellow/20">
            {sorted.length}
          </span>
        </div>
        {/* Type filter pills */}
        <div className="flex gap-1.5">
          {types.map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={clsx(
                "px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors",
                filter === t
                  ? "bg-cyan/20 text-cyan border border-cyan/30"
                  : "text-muted hover:text-text border border-transparent"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-bg/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">Severity</th>
              <Th col="type">Type</Th>
              <Th col="chain">Chain</Th>
              <Th col="score">Score</Th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider">Value</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wider max-w-xs">Description</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((sig, i) => (
              <tr
                key={sig.key}
                className={clsx(
                  "border-b border-border/50 transition-colors hover:bg-white/[0.02]",
                  i % 2 === 0 ? "bg-transparent" : "bg-white/[0.01]"
                )}
              >
                <td className="px-4 py-3"><SeverityBadge severity={sig.severity} /></td>
                <td className="px-4 py-3">
                  <span className={clsx("text-xs font-mono font-medium", TYPE_COLORS[sig.type] || "text-muted")}>
                    {sig.type}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs bg-border/50 text-text px-2 py-0.5 rounded font-mono">
                    {sig.chain}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-border rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full bg-gradient-to-r from-cyan to-green"
                        style={{ width: `${sig.score}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-text font-mono">{sig.score}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={clsx(
                    "text-xs font-mono font-semibold",
                    sig.value_usd && sig.value_usd > 0 ? "text-green" : "text-red"
                  )}>
                    {fmt(sig.value_usd)}
                  </span>
                </td>
                <td className="px-4 py-3 max-w-xs">
                  <p className="text-xs text-muted truncate" title={sig.description}>
                    {sig.description}
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
