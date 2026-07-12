import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { company } = await req.json();

    const prompt = `
You are a Senior Investment Analyst at Goldman Sachs.

Analyze the company "${company}".

Return ONLY markdown.

Use exactly this format.

# Company Overview

Brief introduction.

# Company Details

- Sector
- Industry
- Headquarters
- CEO
- Founded
- Stock Symbol
- Market Capitalization

# Business Model

Explain how the company earns money.

# Financial Highlights

- Revenue
- Profitability
- Cash Flow
- Debt
- Growth

# Strengths

- Point 1
- Point 2
- Point 3

# Weaknesses

- Point 1
- Point 2
- Point 3

# Opportunities

- Point 1
- Point 2
- Point 3

# Risks

- Point 1
- Point 2
- Point 3

# Investment Score

Example:

8.9 / 10

# Recommendation

Choose ONLY ONE:

🟢 BUY

🟡 HOLD

🔴 SELL

Explain in around 80 words.
`;

    const completion = await client.chat.completions.create({
      model: "deepseek/deepseek-chat-v3-0324",

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.3,
      max_tokens: 1500,
    });

    return NextResponse.json({
      result: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to analyze company.",
      },
      {
        status: 500,
      }
    );
  }
}