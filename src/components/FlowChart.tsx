import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { ChainFlow } from "../data/mock";

interface Props { flows: ChainFlow[] }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const net = payload.find((p: any) => p.dataKey === "netflow_usd");
  return (
    <div className="bg-surface border border-border rounded-lg p-3 text-xs shadow-xl">
      <p className="font-semibold text-text mb-2 capitalize">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.fill || p.color }} className="mb-0.5">
          {p.name}: ${(Math.abs(p.value) / 1e6).toFixed(1)}M
        </p>
      ))}
    </div>
  );
};

export const FlowChart: React.FC<Props> = ({ flows }) => {
  const data = flows
    .sort((a, b) => Math.abs(b.netflow_usd) - Math.abs(a.netflow_usd))
    .map(f => ({ ...f, chain: f.chain.charAt(0).toUpperCase() + f.chain.slice(1) }));

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp className="w-4 h-4 text-cyan" />
        <h2 className="text-sm font-semibold text-text">Cross-Chain Capital Flows</h2>
        <span className="ml-auto text-[11px] text-muted bg-border/40 px-2 py-0.5 rounded">24h</span>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-4">
        {[["#00b4d8","Inflow"],["#e63946","Outflow"],["#06d6a0","Net"]].map(([c,l]) => (
          <div key={l} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: c }} />
            <span className="text-[11px] text-muted">{l}</span>
          </div>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barGap={2}>
          <XAxis
            dataKey="chain"
            tick={{ fill: "#8b949e", fontSize: 11 }}
            axisLine={{ stroke: "#30363d" }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={v => `$${(v / 1e6).toFixed(0)}M`}
            tick={{ fill: "#8b949e", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <ReferenceLine y={0} stroke="#30363d" />
          <Bar dataKey="inflow_usd"  name="Inflow"  fill="#00b4d8" opacity={0.7} radius={[3,3,0,0]} />
          <Bar dataKey="outflow_usd" name="Outflow" fill="#e63946" opacity={0.7} radius={[3,3,0,0]} />
          <Bar dataKey="netflow_usd" name="Net Flow" radius={[3,3,0,0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.netflow_usd >= 0 ? "#06d6a0" : "#e63946"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
