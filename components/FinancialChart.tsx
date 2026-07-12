"use client";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  revenue: string;
  profit: string;
}

export default function FinancialChart({
  revenue,
  profit,
}: Props) {

  const data = [
    {
      year: "2021",
      revenue: 70,
      profit: 68,
    },
    {
      year: "2022",
      revenue: 82,
      profit: 79,
    },
    {
      year: "2023",
      revenue: 95,
      profit: 93,
    },
    {
      year: "2024",
      revenue: 110,
      profit: 106,
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-900/70 p-6">

      <h2 className="text-2xl font-bold text-white mb-6">
        Financial Performance
      </h2>

      <ResponsiveContainer width="100%" height={320}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="year" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#3b82f6"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="profit"
            stroke="#22c55e"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

      <div className="mt-6 grid grid-cols-2 gap-4">

        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-slate-400 text-sm">
            Latest Revenue
          </p>

          <p className="text-white text-xl font-bold">
            {revenue}
          </p>
        </div>

        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-slate-400 text-sm">
            Profitability
          </p>

          <p className="text-white text-xl font-bold">
            {profit}
          </p>
        </div>

      </div>

    </div>
  );
}