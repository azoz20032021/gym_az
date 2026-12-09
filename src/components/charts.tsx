"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useI18n } from "@/lib/i18n/client";
import { formatCurrency, formatDate } from "@/lib/utils";

const tooltipStyle = {
  background: "#19191c",
  border: "1px solid #303036",
  borderRadius: 12,
  color: "#f5f5f4",
  fontSize: 12,
};

export function WeightChart({
  data,
  target,
  height = 280,
  compact = false,
}: {
  data: { date: string; weight: number }[];
  target?: number | null;
  height?: number;
  compact?: boolean;
}) {
  const { t, locale } = useI18n();
  const weights = data.map((d) => d.weight).concat(target ? [target] : []);
  const min = Math.floor(Math.min(...weights) - 2);
  const max = Math.ceil(Math.max(...weights) + 2);
  const rtl = locale === "ar";

  return (
    <div style={{ height }} dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: compact ? 0 : 12, left: compact ? 0 : -12, bottom: 0 }}>
          <defs>
            <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4ff3f" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#d4ff3f" stopOpacity={0} />
            </linearGradient>
          </defs>
          {!compact && <CartesianGrid stroke="#242428" strokeDasharray="3 3" vertical={false} />}
          <XAxis
            dataKey="date"
            hide={compact}
            reversed={rtl}
            tickFormatter={(d) => formatDate(d, locale, { month: "short", day: "numeric" })}
            stroke="#71717a"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            minTickGap={24}
          />
          <YAxis hide={compact} orientation={rtl ? "right" : "left"} domain={[min, max]} stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} width={40} />
          <Tooltip
            contentStyle={tooltipStyle}
            labelFormatter={(d) => formatDate(String(d), locale)}
            formatter={(v) => [`${v} ${t.common.kg}`, t.member.weight]}
          />
          {target && (
            <ReferenceLine
              y={target}
              stroke="#60a5fa"
              strokeDasharray="6 4"
              label={compact ? undefined : { value: `${t.member.target} ${target}`, fill: "#60a5fa", fontSize: 11, position: "insideTopRight" }}
            />
          )}
          <Area type="monotone" dataKey="weight" stroke="#d4ff3f" strokeWidth={2.5} fill="url(#wg)" dot={compact ? false : { r: 3, fill: "#d4ff3f" }} activeDot={{ r: 5 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RevenueChart({ data, currency = "USD" }: { data: { month: string; revenue: number }[]; currency?: string }) {
  const { locale } = useI18n();
  const rtl = locale === "ar";
  return (
    <div style={{ height: 280 }} dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#242428" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            reversed={rtl}
            tickFormatter={(m) => formatDate(`${m}-01`, locale, { month: "short" })}
            stroke="#71717a"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            orientation={rtl ? "right" : "left"}
            stroke="#71717a"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            width={56}
            tickFormatter={(v) => formatCurrency(Number(v), locale, currency)}
          />
          <Tooltip
            cursor={{ fill: "#ffffff08" }}
            contentStyle={tooltipStyle}
            labelFormatter={(m) => formatDate(`${m}-01`, locale, { month: "long", year: "numeric" })}
            formatter={(v) => [formatCurrency(Number(v), locale, currency), ""]}
            separator=""
          />
          <Bar dataKey="revenue" fill="#d4ff3f" radius={[8, 8, 0, 0]} maxBarSize={44} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
