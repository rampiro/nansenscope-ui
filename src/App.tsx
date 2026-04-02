import React, { useState } from "react";
import {
  Telescope, Activity, Bell, BarChart2, Zap, RefreshCw,
  TrendingUp, TrendingDown, DollarSign, Shield,
} from "lucide-react";
import { StatCard }    from "./components/StatCard";
import { SignalTable } from "./components/SignalTable";
import { FlowChart }   from "./components/FlowChart";
import { PerpsTable }  from "./components/PerpsTable";
import { AlertFeed }   from "./components/AlertFeed";
import { TokenTable }  from "./components/TokenTable";
import { SIGNALS, CHAIN_FLOWS, ALERTS, PERP_MARKETS, TOP_TOKENS } from "./data/mock";

type Tab = "overview" | "signals" | "flows" | "perps" | "tokens";

const NAV: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview",  icon: <BarChart2 className="w-4 h-4" /> },
  { id: "signals",  label: "Signals",   icon: <Zap className="w-4 h-4" /> },
  { id: "flows",    label: "Flows",     icon: <TrendingUp className="w-4 h-4" /> },
  { id: "perps",    label: "Perps",     icon: <Activity className="w-4 h-4" /> },
  { id: "tokens",   label: "Tokens",    icon: <DollarSign className="w-4 h-4" /> },
];

const totalInflow  = CHAIN_FLOWS.reduce((s, c) => s + c.inflow_usd,  0);
const totalOutflow = CHAIN_FLOWS.reduce((s, c) => s + c.outflow_usd, 0);
const netFlow      = totalInflow - totalOutflow;
const criticalSigs = SIGNALS.filter(s => s.severity === "CRITICAL").length;

export default function App() {
  const [tab, setTab]       = useState<Tab>("overview");
  const [spinning, setSpin] = useState(false);

  const refresh = () => {
    setSpin(true);
    setTimeout(() => setSpin(false), 800);
  };

  return (
    <div className="min-h-screen bg-bg font-sans">

      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <header className="border-b border-border bg-surface/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mr-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan to-green flex items-center justify-center">
              <Telescope className="w-4 h-4 text-bg" />
            </div>
            <span className="font-bold text-text text-sm tracking-tight">
              NansenScope <span className="text-cyan">Pro</span>
            </span>
          </div>

          {/* Nav */}
          <nav className="flex items-center gap-1 flex-1">
            {NAV.map(n => (
              <button
                key={n.id}
                onClick={() => setTab(n.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  tab === n.id
                    ? "bg-cyan/10 text-cyan border border-cyan/20"
                    : "text-muted hover:text-text hover:bg-white/5"
                }`}
              >
                {n.icon}
                {n.label}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {ALERTS.length > 0 && (
              <div className="flex items-center gap-1.5 bg-red/10 border border-red/20 text-red rounded-lg px-2.5 py-1">
                <Bell className="w-3.5 h-3.5" />
                <span className="text-xs font-bold">{ALERTS.length}</span>
              </div>
            )}
            <button
              onClick={refresh}
              className="flex items-center gap-1.5 text-muted hover:text-text transition-colors text-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${spinning ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green animate-pulse-slow" />
              <span className="text-[11px] text-muted">Live</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main content ────────────────────────────────────────────────── */}
      <main className="max-w-screen-xl mx-auto px-6 py-6 space-y-6">

        {/* ── Overview ─────────────────────────────────────────────────── */}
        {tab === "overview" && (
          <>
            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard
                label="Total Inflow (24h)"
                value={`$${(totalInflow/1e9).toFixed(2)}B`}
                sub="↑ across 8 chains"
                icon={TrendingUp}
                trend="up"
                color="green"
              />
              <StatCard
                label="Total Outflow (24h)"
                value={`$${(totalOutflow/1e9).toFixed(2)}B`}
                sub="↓ capital leaving"
                icon={TrendingDown}
                trend="down"
                color="red"
              />
              <StatCard
                label="Net Flow"
                value={`${netFlow >= 0 ? "+" : ""}$${(Math.abs(netFlow)/1e6).toFixed(0)}M`}
                sub={netFlow >= 0 ? "Net bullish" : "Net bearish"}
                icon={Activity}
                trend={netFlow >= 0 ? "up" : "down"}
                color={netFlow >= 0 ? "green" : "red"}
              />
              <StatCard
                label="Critical Signals"
                value={`${criticalSigs}`}
                sub={`${SIGNALS.length} total active`}
                icon={Shield}
                trend="neutral"
                color="yellow"
              />
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2">
                <FlowChart flows={CHAIN_FLOWS} />
              </div>
              <AlertFeed alerts={ALERTS} />
            </div>

            {/* Signals preview */}
            <SignalTable signals={SIGNALS.slice(0, 5)} />
          </>
        )}

        {tab === "signals" && <SignalTable signals={SIGNALS} />}
        {tab === "flows"   && <FlowChart   flows={CHAIN_FLOWS} />}
        {tab === "perps"   && <PerpsTable  markets={PERP_MARKETS} />}
        {tab === "tokens"  && <TokenTable  tokens={TOP_TOKENS} />}

      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="border-t border-border mt-12 py-4">
        <p className="text-center text-[11px] text-muted">
          NansenScope Pro v1.0 · Nansen API · Plan: Pro · 49,573 credits
        </p>
      </footer>
    </div>
  );
}
