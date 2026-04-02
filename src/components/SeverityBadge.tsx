import React from "react";
import { clsx } from "clsx";
import { Severity } from "../data/mock";

const MAP: Record<Severity, { label: string; cls: string }> = {
  CRITICAL: { label: "CRITICAL", cls: "bg-red/10 text-red border border-red/30" },
  HIGH:     { label: "HIGH",     cls: "bg-yellow/10 text-yellow border border-yellow/30" },
  MEDIUM:   { label: "MEDIUM",   cls: "bg-cyan/10 text-cyan border border-cyan/30" },
  LOW:      { label: "LOW",      cls: "bg-muted/10 text-muted border border-muted/30" },
};

export const SeverityBadge: React.FC<{ severity: Severity }> = ({ severity }) => {
  const { label, cls } = MAP[severity];
  return (
    <span className={clsx("inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold tracking-wider", cls)}>
      {label}
    </span>
  );
};
