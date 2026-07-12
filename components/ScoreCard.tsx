
"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

interface ScoreCardProps {
  score: string;
  recommendation: "BUY" | "HOLD" | "SELL";
}

export default function ScoreCard({
  score,
  recommendation,
}: ScoreCardProps) {
  const percentage = Math.min(
    100,
    Math.max(0, Number(score) * 10)
  );

  const color =
    recommendation === "BUY"
      ? "#22c55e"
      : recommendation === "SELL"
      ? "#ef4444"
      : "#eab308";

  const badge =
    recommendation === "BUY"
      ? "bg-green-500"
      : recommendation === "SELL"
      ? "bg-red-500"
      : "bg-yellow-500 text-black";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.03,
      }}
      className="rounded-3xl border border-slate-700 bg-slate-900/70 backdrop-blur-xl p-8 shadow-xl"
    >
      <div className="flex items-center justify-between">

        <div>

          <p className="text-slate-400">
            Investment Score
          </p>

          <h2 className="mt-3 text-5xl font-black text-white">
            {score}
            <span className="text-2xl text-slate-400">
              /10
            </span>
          </h2>

          <div
            className={`mt-5 inline-flex rounded-full px-5 py-2 font-bold ${badge}`}
          >
            {recommendation}
          </div>

        </div>

        <div className="relative">

          <svg
            width="150"
            height="150"
            viewBox="0 0 120 120"
          >
            <circle
              cx="60"
              cy="60"
              r="50"
              stroke="#1e293b"
              strokeWidth="10"
              fill="none"
            />

            <motion.circle
              cx="60"
              cy="60"
              r="50"
              stroke={color}
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={314}
              strokeDashoffset={
                314 - (314 * percentage) / 100
              }
              initial={{
                strokeDashoffset: 314,
              }}
              animate={{
                strokeDashoffset:
                  314 - (314 * percentage) / 100,
              }}
              transition={{
                duration: 1.5,
              }}
              transform="rotate(-90 60 60)"
            />

            <text
              x="60"
              y="66"
              textAnchor="middle"
              fill="white"
              fontWeight="bold"
            >
              {percentage}%
            </text>

          </svg>

          <TrendingUp
            className="absolute right-0 top-0 text-cyan-400"
            size={26}
          />

        </div>

      </div>
    </motion.div>
  );
}