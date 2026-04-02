import React from "react";
import { Bell, AlertTriangle, Info, AlertCircle } from "lucide-react";
import { Alert } from "../data/mock";
import { clsx } from "clsx";

const ICON = {
  CRITICAL: <AlertTriangle className="w-4 h-4 text-red flex-shrink-0" />,
  HIGH:     <AlertCircle   className="w-4 h-4 text-yellow flex-shrink-0" />,
  MEDIUM:   <Info          className="w-4 h-4 text-cyan flex-shrink-0" />,
  LOW:      <Info          className="w-4 h-4 text-muted flex-shrink-0" />,
};
const BG = {
  CRITICAL: "border-red/20 bg-red/5",
  HIGH:     "border-yellow/20 bg-yellow/5",
  MEDIUM:   "border-cyan/20 bg-cyan/5",
  LOW:      "border-border bg-transparent",
};

const timeAgo = (iso: string) => {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60)   return `${Math.floor(diff)}s ago`;
  if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
  return `${Math.floor(diff/3600)}h ago`;
};

interface Props { alerts: Alert[] }

export const AlertFeed: React.FC<Props> = ({ alerts }) => (
  <div className="rounded-xl border border-border bg-surface overflow-hidden">
    <div className="flex items-center gap-2 px-5 py-4 border-b border-border">
      <Bell className="w-4 h-4 text-yellow" />
      <h2 className="text-sm font-semibold text-text">Active Alerts</h2>
      {alerts.length > 0 && (
        <span className="ml-1 bg-red/10 text-red text-xs font-bold px-2 py-0.5 rounded-full border border-red/20 animate-pulse-slow">
          {alerts.length} NEW
        </span>
      )}
    </div>
    <div className="divide-y divide-border/50">
      {alerts.map(a => (
        <div key={a.id} className={clsx("flex items-start gap-3 px-5 py-3.5 border-l-2", BG[a.severity],
          a.severity === "CRITICAL" ? "border-l-red" :
          a.severity === "HIGH"     ? "border-l-yellow" : "border-l-cyan"
        )}>
          {ICON[a.severity]}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-text truncate">{a.title}</p>
            <p className="text-[11px] text-muted mt-0.5">{a.rule_name} · {timeAgo(a.triggered_at)}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);
