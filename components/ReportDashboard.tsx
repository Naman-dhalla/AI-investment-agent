"use client";

import CompanyHeader from "./CompanyHeader";
import ScoreCard from "./ScoreCard";
import InvestmentDecision from "./InvestmentDecision";
import KeyMetrics from "./KeyMetrics";
import StatsCards from "./StatsCards";
import FinancialChart from "./FinancialChart";
import SWOTCards from "./SWOTCards";
import MarkdownReport from "./MarkdownReport";
import PDFButton from "./PDFButton";

interface Props {
  result: string;
}

function extractScore(text: string) {
  const match = text.match(/(\d+(\.\d+)?)\s*\/\s*10/i);
  return match ? match[1] : "8.5";
}

function extractRecommendation(text: string) {
  const upper = text.toUpperCase();

  if (upper.includes("BUY")) return "BUY";
  if (upper.includes("SELL")) return "SELL";

  return "HOLD";
}

function extractField(text: string, field: string) {
  const patterns = [
    new RegExp(`\\*\\*${field}\\*\\*\\s*:?\\s*(.+)`, "i"),
    new RegExp(`${field}\\s*:?\\s*(.+)`, "i"),
    new RegExp(`-\\s*${field}\\s*:?\\s*(.+)`, "i"),
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);

    if (match?.[1]) {
      return match[1]
        .replace(/\*\*/g, "")
        .replace(/#/g, "")
        .trim();
    }
  }

  return "Not Available";
}

function extractFinancialValue(text: string, label: string) {
  const patterns = [
    new RegExp(`\\*\\*${label}\\*\\*\\s*[:\\-=]?\\s*(.+)`, "i"),
    new RegExp(`${label}\\s*[:\\-=]\\s*(.+)`, "i"),
    new RegExp(`-\\s*${label}\\s*[:\\-=]\\s*(.+)`, "i"),
    new RegExp(
      `${label}.*?\\$([\\d.,]+\\s*(?:billion|million|trillion|B|M|T)?)`,
      "i"
    ),
    new RegExp(
      `${label}.*?(Strong.*|Weak.*|Moderate.*|High.*|Low.*)`,
      "i"
    ),
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);

    if (match?.[1]) {
      return match[1]
        .replace(/\*\*/g, "")
        .replace(/#/g, "")
        .trim();
    }
  }

  return "N/A";
}

export default function ReportDashboard({ result }: Props) {
  const score = extractScore(result);

  const recommendation = extractRecommendation(result) as
    | "BUY"
    | "HOLD"
    | "SELL";

  const company = extractField(result, "Company");
  const sector = extractField(result, "Sector");
  const industry = extractField(result, "Industry");
  const ceo = extractField(result, "CEO");
  const founded = extractField(result, "Founded");
  const headquarters = extractField(result, "Headquarters");

  const revenue = extractFinancialValue(result, "Revenue");
  const profit = extractFinancialValue(result, "Profitability");
  const cashFlow = extractFinancialValue(result, "Cash Flow");
  const debt = extractFinancialValue(result, "Debt");

  return (
    <div
      id="investment-report"
      className="space-y-8 mt-10"
    >
      <div className="flex justify-end">
        <PDFButton targetId="investment-report" />
      </div>

      <CompanyHeader
        company={company}
        sector={sector}
        industry={industry}
        ceo={ceo}
        founded={founded}
        headquarters={headquarters}
      />

      <ScoreCard
        score={score}
        recommendation={recommendation}
      />

      <InvestmentDecision
        recommendation={recommendation}
        report={result}
      />

      <KeyMetrics
        revenue={revenue}
        profit={profit}
        cashFlow={cashFlow}
        debt={debt}
      />

      <StatsCards
        revenue={revenue}
        profit={profit}
        cashFlow={cashFlow}
        debt={debt}
      />

      <FinancialChart
        revenue={revenue}
        profit={profit}
      />

      <SWOTCards
        report={result}
      />

      <MarkdownReport
        report={result}
      />
    </div>
  );
}