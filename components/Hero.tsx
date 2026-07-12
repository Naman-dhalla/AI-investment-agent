import { Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <div className="text-center mb-14">
      <div className="flex justify-center mb-5">
        <div className="bg-blue-600 p-4 rounded-2xl shadow-xl">
          <Sparkles size={34} className="text-white" />
        </div>
      </div>

      <h1 className="text-6xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
        AI Investment Research Agent
      </h1>

      <p className="text-gray-400 text-xl mt-5 max-w-3xl mx-auto">
        Analyze any public company using AI. Get financial insights,
        strengths, risks, valuation summary and investment
        recommendations within seconds.
      </p>
    </div>
  );
}