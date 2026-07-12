"use client";

import { Building2 } from "lucide-react";

interface Props {
  company: string;
}

export default function CompanyLogo({ company }: Props) {
  const first = company.charAt(0).toUpperCase();

  const bg =
    company.toLowerCase().includes("apple")
      ? "from-slate-500 to-slate-800"
      : company.toLowerCase().includes("tesla")
      ? "from-red-500 to-red-700"
      : company.toLowerCase().includes("google")
      ? "from-blue-500 to-cyan-500"
      : company.toLowerCase().includes("microsoft")
      ? "from-cyan-500 to-blue-600"
      : company.toLowerCase().includes("nvidia")
      ? "from-green-500 to-emerald-600"
      : "from-cyan-500 to-blue-600";

  return (
    <div
      className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${bg} flex items-center justify-center shadow-lg`}
    >
      {company.length <= 2 ? (
        <Building2 className="text-white" size={34} />
      ) : (
        <span className="text-3xl font-black text-white">
          {first}
        </span>
      )}
    </div>
  );
}