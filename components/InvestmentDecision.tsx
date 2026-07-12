"use client";

import {
  BadgeCheck,
  ShieldCheck,
  Clock3,
  Sparkles,
} from "lucide-react";

interface Props {
  recommendation: "BUY" | "HOLD" | "SELL";
  report: string;
}

function getConfidence(report: string) {
  const score = report.match(/(\d+(\.\d+)?)\s*\/\s*10/i);

  if (!score) return 80;

  return Math.round((Number(score[1]) / 10) * 100);
}

function getRisk(report: string) {
  const upper = report.toUpperCase();

  if (upper.includes("HIGH RISK")) return "HIGH";
  if (upper.includes("LOW RISK")) return "LOW";

  return "MEDIUM";
}

function getHorizon(report: string) {
  const upper = report.toUpperCase();

  if (upper.includes("SHORT")) return "Short Term";
  if (upper.includes("LONG")) return "Long Term";

  return "Medium Term";
}

export default function InvestmentDecision({
  recommendation,
  report,
}: Props) {
  const confidence = getConfidence(report);
  const risk = getRisk(report);
  const horizon = getHorizon(report);

  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-900/70 p-8">

      <div className="flex items-center gap-3 mb-6">

        <Sparkles className="text-cyan-400"/>

        <h2 className="text-3xl font-bold text-white">
          AI Investment Verdict
        </h2>

      </div>

      <div className="grid md:grid-cols-4 gap-5">

        <div className="rounded-xl bg-slate-800 p-5">
          <BadgeCheck className="text-green-400 mb-3"/>

          <p className="text-slate-400">Recommendation</p>

          <h2 className="text-3xl font-bold text-green-400">
            {recommendation}
          </h2>
        </div>

        <div className="rounded-xl bg-slate-800 p-5">
          <Sparkles className="text-cyan-400 mb-3"/>

          <p className="text-slate-400">Confidence</p>

          <h2 className="text-3xl font-bold text-white">
            {confidence}%
          </h2>
        </div>

        <div className="rounded-xl bg-slate-800 p-5">
          <ShieldCheck className="text-yellow-400 mb-3"/>

          <p className="text-slate-400">Risk</p>

          <h2 className="text-3xl font-bold text-white">
            {risk}
          </h2>
        </div>

        <div className="rounded-xl bg-slate-800 p-5">
          <Clock3 className="text-purple-400 mb-3"/>

          <p className="text-slate-400">Time Horizon</p>

          <h2 className="text-2xl font-bold text-white">
            {horizon}
          </h2>
        </div>

      </div>
    </div>
  );
}