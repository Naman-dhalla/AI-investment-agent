"use client";

import { useState } from "react";
import { Search, Loader2 } from "lucide-react";
import ReportDashboard from "./ReportDashboard";

export default function SearchSection() {
  const [company, setCompany] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const popular = [
    "Tesla",
    "Apple",
    "Microsoft",
    "NVIDIA",
    "Amazon",
    "Google",
  ];

  async function analyzeCompany() {
    if (!company.trim()) return;

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company,
        }),
      });

      const data = await res.json();

      console.log(data);

      if (data.error) {
        alert(data.error);
        setLoading(false);
        return;
      }

      setResult(data.result);
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }

    setLoading(false);
  }

  return (
    <>
      <div className="rounded-3xl border border-slate-700 bg-slate-900/70 backdrop-blur-xl p-8 shadow-2xl">

        <div className="flex flex-wrap gap-3 mb-6">
          {popular.map((item) => (
            <button
              key={item}
              onClick={() => setCompany(item)}
              className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm hover:border-cyan-400 transition"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-4">

          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Search a company..."
            className="flex-1 rounded-2xl bg-slate-950 border border-slate-700 p-5 outline-none focus:border-cyan-500"
          />

          <button
            onClick={analyzeCompany}
            disabled={loading}
            className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-bold hover:scale-105 transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Analyzing...
              </>
            ) : (
              <>
                <Search size={20} />
                Analyze
              </>
            )}
          </button>

        </div>
      </div>

      {loading && (
        <div className="mt-8 rounded-3xl border border-slate-700 bg-slate-900/70 p-10 text-center">

          <Loader2
            className="animate-spin mx-auto text-cyan-400"
            size={48}
          />

          <h2 className="mt-5 text-2xl font-bold">
            AI is analyzing {company}
          </h2>

          <p className="mt-2 text-slate-400">
            Gathering financial insights...
          </p>

        </div>
      )}

      {!loading && result && (
        <ReportDashboard result={result} />
      )}
    </>
  );
}