"use client";

import ReactMarkdown from "react-markdown";

interface Props {
  report: string;
}

export default function MarkdownReport({
  report,
}: Props) {

  const formatted = report

    .replace(/^#{1,2}\s*Company Overview/gm, "📈 Company Overview")

    .replace(/^#{1,2}\s*Company Details/gm, "🏢 Company Details")

    .replace(/^#{1,2}\s*Business Model/gm, "💼 Business Model")

    .replace(/^#{1,2}\s*Financial Highlights/gm, "💰 Financial Highlights")

    .replace(/^#{1,2}\s*Strengths/gm, "✅ Strengths")

    .replace(/^#{1,2}\s*Weaknesses/gm, "⚠️ Weaknesses")

    .replace(/^#{1,2}\s*Opportunities/gm, "🚀 Opportunities")

    .replace(/^#{1,2}\s*Risks/gm, "🛡️ Risks")

    .replace(/^#{1,2}\s*Investment Score/gm, "⭐ Investment Score")

    .replace(
      /^#{1,2}\s*Recommendation/gm,
      "📊 Recommendation"
    )

    .replace(/^#\s+/gm, "")

    .replace(/^##\s+/gm, "");

  return (

    <div className="rounded-3xl overflow-hidden border border-slate-700 bg-slate-900/70 backdrop-blur-xl shadow-2xl">

      <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border-b border-slate-700 px-8 py-6">

        <h2 className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">

          AI Investment Report

        </h2>

        <p className="mt-2 text-slate-400">

          Professional AI Powered Equity Research

        </p>

      </div>

      <div className="p-10">

        <div
          className="
          prose
          prose-invert
          max-w-none

          prose-headings:mt-10
          prose-headings:mb-5

          prose-headings:text-cyan-400
          prose-headings:font-black

          prose-h1:text-4xl
          prose-h2:text-3xl
          prose-h3:text-2xl

          prose-p:text-slate-300
          prose-p:leading-8

          prose-strong:text-yellow-300
          prose-strong:font-bold

          prose-li:text-slate-300
          prose-li:marker:text-cyan-400

          prose-ul:space-y-2

          prose-code:text-green-400

          prose-blockquote:border-cyan-500

          break-words
        "
        >

          <ReactMarkdown>

            {formatted}

          </ReactMarkdown>

        </div>

      </div>

    </div>

  );

}