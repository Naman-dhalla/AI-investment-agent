"use client";

import {
  ShieldCheck,
  AlertTriangle,
  Rocket,
  TriangleAlert,
} from "lucide-react";

interface Props {
  report: string;
}

function extractList(report: string, title: string) {
  const regex = new RegExp(
    `##?\\s*${title}[\\s\\S]*?(?=\\n##|\\n#|$)`,
    "i"
  );

  const section = report.match(regex)?.[0];

  if (!section) return [];

  return section
    .split("\n")
    .filter((line) => line.trim().startsWith("-"))
    .map((line) => line.replace("-", "").trim());
}

function Card({
  title,
  color,
  icon,
  items,
}: {
  title: string;
  color: string;
  icon: React.ReactNode;
  items: string[];
}) {
  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-900/70 p-6">

      <div className="flex items-center gap-3 mb-5">

        <div className={color}>
          {icon}
        </div>

        <h2 className="text-2xl font-bold text-white">
          {title}
        </h2>

      </div>

      <ul className="space-y-3">

        {items.length === 0 ? (
          <li className="text-slate-500">
            Not Available
          </li>
        ) : (
          items.map((item, index) => (
            <li
              key={index}
              className="text-slate-300"
            >
              • {item}
            </li>
          ))
        )}

      </ul>

    </div>
  );
}

export default function SWOTCards({
  report,
}: Props) {

  return (

    <div className="grid lg:grid-cols-2 gap-6">

      <Card
        title="Strengths"
        color="text-green-400"
        icon={<ShieldCheck />}
        items={extractList(report, "Strengths")}
      />

      <Card
        title="Weaknesses"
        color="text-red-400"
        icon={<AlertTriangle />}
        items={extractList(report, "Weaknesses")}
      />

      <Card
        title="Opportunities"
        color="text-cyan-400"
        icon={<Rocket />}
        items={extractList(report, "Opportunities")}
      />

      <Card
        title="Risks"
        color="text-yellow-400"
        icon={<TriangleAlert />}
        items={extractList(report, "Risks")}
      />

    </div>

  );
}