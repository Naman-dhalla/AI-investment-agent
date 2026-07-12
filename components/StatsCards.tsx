"use client";

import { motion } from "framer-motion";
import {
  DollarSign,
  TrendingUp,
  Wallet,
  Landmark,
} from "lucide-react";

interface Props {
  revenue?: string;
  profit?: string;
  cashFlow?: string;
  debt?: string;
}

function StatCard({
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
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.03,
      }}
      className="rounded-2xl border border-slate-700 bg-slate-900/70 backdrop-blur-xl p-6 shadow-xl"
    >
      <div className={`mb-4 ${color}`}>
        {icon}
      </div>

      <p className="text-slate-400 text-sm">
        {title}
      </p>

      <h2 className="mt-3 text-2xl font-bold text-white break-words">
        {value}
      </h2>
    </motion.div>
  );
}

export default function StatsCards({
  revenue = "N/A",
  profit = "N/A",
  cashFlow = "N/A",
  debt = "N/A",
}: Props) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="Revenue"
        value={revenue}
        color="text-green-400"
        icon={<DollarSign size={30} />}
      />

      <StatCard
        title="Profitability"
        value={profit}
        color="text-cyan-400"
        icon={<TrendingUp size={30} />}
      />

      <StatCard
        title="Cash Flow"
        value={cashFlow}
        color="text-purple-400"
        icon={<Wallet size={30} />}
      />

      <StatCard
        title="Debt"
        value={debt}
        color="text-red-400"
        icon={<Landmark size={30} />}
      />

    </div>
  );
}