"use client";

import {
  DollarSign,
  TrendingUp,
  Shield,
  BarChart3,
} from "lucide-react";

interface Props {
  revenue: string;
  profit: string;
  cashFlow: string;
  debt: string;
}

function Metric({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="rounded-2xl bg-slate-900/70 border border-slate-700 p-6 hover:border-cyan-500 transition">
      <div className={`${color} mb-4`}>
        {icon}
      </div>

      <p className="text-slate-400 text-sm uppercase">
        {title}
      </p>

      <h2 className="text-white text-2xl font-bold mt-2 break-words">
        {value}
      </h2>
    </div>
  );
}

export default function KeyMetrics({
  revenue,
  profit,
  cashFlow,
  debt,
}: Props) {
  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">
        Key Financial Metrics
      </h2>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <Metric
          title="Revenue"
          value={revenue}
          icon={<DollarSign />}
          color="text-green-400"
        />

        <Metric
          title="Profitability"
          value={profit}
          icon={<TrendingUp />}
          color="text-cyan-400"
        />

        <Metric
          title="Cash Flow"
          value={cashFlow}
          icon={<BarChart3 />}
          color="text-yellow-400"
        />

        <Metric
          title="Debt"
          value={debt}
          icon={<Shield />}
          color="text-red-400"
        />

      </div>
    </div>
  );
}