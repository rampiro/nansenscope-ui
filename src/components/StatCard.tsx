import React from "react";
import { LucideIcon } from "lucide-react";
import { clsx } from "clsx";

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  color?: "cyan" | "green" | "red" | "yellow";
}

const colorMap = {
  cyan:   { icon: "text-cyan",   border: "border-cyan/20",   bg: "bg-cyan/5"   },
  green:  { icon: "text-green",  border: "border-green/20",  bg: "bg-green/5"  },
  red:    { icon: "text-red",    border: "border-red/20",    bg: "bg-red/5"    },
  yellow: { icon: "text-yellow", border: "border-yellow/20", bg: "bg-yellow/5" },
};

export const StatCard: React.FC<StatCardProps> = ({
  label, value, sub, icon: Icon, trend = "neutral", color = "cyan",
}) => {
  const c = colorMap[color];
  return (
    <div className={clsx(
      "rounded-xl border p-5 flex items-start gap-4 animate-slide-up",
      "bg-surface", c.border
    )}>
      <div className={clsx("rounded-lg p-2.5", c.bg)}>
        <Icon className={clsx("w-5 h-5", c.icon)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-muted text-xs font-semibold uppercase tracking-wider mb-1">{label}</p>
        <p className="text-text text-2xl font-bold leading-none">{value}</p>
        {sub && (
          <p className={clsx("text-xs mt-1.5 font-medium",
            trend === "up"   ? "text-green" :
            trend === "down" ? "text-red"   : "text-muted"
          )}>{sub}</p>
        )}
      </div>
    </div>
  );
};
