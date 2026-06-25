import type { ChatMessage } from "@/types";
import {
  topProductsSeries,
  salesByMonthSeries,
  supplierHeatmap,
  regionSeries,
} from "@/services/mock-data";

/**
 * Simulated conversational analytics engine.
 *
 * In production this module is the seam where InsightOS calls a real LLM
 * (OpenAI / Claude / Gemini / Azure) with retrieved document context. For this
 * preview it pattern-matches the question and returns a rich, on-brand answer
 * with markdown plus an optional chart or table payload.
 */
export function generateAnswer(
  prompt: string
): Omit<ChatMessage, "id" | "createdAt" | "role"> {
  const q = prompt.toLowerCase();

  if (q.includes("top") && (q.includes("product") || q.includes("selling"))) {
    return {
      content:
        "Here are your **top 5 products by units sold** this quarter, from `Q3-Sales-Performance.xlsx`. The **Aurora Headset** leads, making up **27%** of total unit volume.",
      chart: {
        type: "bar",
        title: "Top products by units sold",
        categoryKey: "product",
        dataKeys: ["units"],
        data: topProductsSeries,
      },
      sources: ["Q3-Sales-Performance.xlsx"],
    };
  }

  if (q.includes("supplier") || q.includes("deliver") || q.includes("delay")) {
    return {
      content:
        "I analysed `Supplier-Delivery-Log.csv`. **Umbrella** has the highest delay rate at **32%**, followed by Hooli (26%). Globex and Soylent are your most reliable partners.",
      table: {
        columns: ["Supplier", "On-time %", "Delayed %", "Risk"],
        rows: supplierHeatmap.map((s) => [
          s.supplier,
          `${s.onTime}%`,
          `${s.delayed}%`,
          s.risk.toUpperCase(),
        ]),
      },
      sources: ["Supplier-Delivery-Log.csv"],
    };
  }

  if (q.includes("compare") || q.includes("month") || q.includes("trend")) {
    return {
      content:
        "Revenue is trending **strongly upward**. August reached **$79.5K**, up **16.6%** month over month and **22%** above target. Here's the monthly comparison vs target:",
      chart: {
        type: "line",
        title: "Revenue vs target by month",
        categoryKey: "month",
        dataKeys: ["revenue", "target"],
        data: salesByMonthSeries,
      },
      sources: ["Q3-Sales-Performance.xlsx"],
    };
  }

  if (q.includes("invoice") || q.includes("overdue")) {
    return {
      content:
        "There are **42 overdue invoices** totalling **$128,400** in `Overdue-Invoices-June.xlsx`. The largest single overdue balance is **$24,800** from *Initech*, now **38 days** past due.\n\n```text\nTotal overdue:      $128,400\nInvoices > 30 days:  18\nLargest balance:    $24,800 (Initech)\n```\nI recommend prioritising the 18 invoices over 30 days for collection this week.",
      sources: ["Overdue-Invoices-June.xlsx"],
    };
  }

  if (q.includes("region") || q.includes("where")) {
    return {
      content:
        "**North America** is your largest region at **38%** of revenue and the fastest growing at **+38% QoQ**. Here's the full regional split:",
      chart: {
        type: "pie",
        title: "Revenue by region",
        categoryKey: "name",
        dataKeys: ["value"],
        data: regionSeries,
      },
      sources: ["Q3-Sales-Performance.xlsx"],
    };
  }

  if (q.includes("anomal") || q.includes("risk") || q.includes("unusual")) {
    return {
      content:
        "I detected **2 anomalies** worth your attention:\n\n1. **LATAM revenue** dropped **18%** week over week — outside the normal variance band.\n2. **Umbrella supplier** delays spiked to **32%**, a 3× increase versus last month.\n\nWould you like me to generate a **Risk Report** with the full breakdown?",
      sources: ["Q3-Sales-Performance.xlsx", "Supplier-Delivery-Log.csv"],
    };
  }

  if (q.includes("summary") || q.includes("executive") || q.includes("kpi")) {
    return {
      content:
        "### Executive summary\n\n- **Revenue:** $501K YTD, **+16.6%** MoM and **22%** above target.\n- **Top product:** Aurora Headset (1,240 units).\n- **Operations:** 1 supplier (Umbrella) flagged high-risk for delivery delays.\n- **Finance:** $128.4K across 42 overdue invoices — 18 over 30 days.\n\nOverall momentum is **positive**, with supplier reliability the key risk to manage.",
      sources: ["Q3-Sales-Performance.xlsx", "Overdue-Invoices-June.xlsx"],
    };
  }

  return {
    content:
      "I can analyse your uploaded documents and answer questions about sales, suppliers, invoices, inventory and more. Try asking about **top selling products**, **overdue invoices**, or to **compare sales by month**.",
  };
}

/** Rough token-by-token streaming simulation for the typing effect. */
export function chunkText(text: string, size = 3): string[] {
  const words = text.split(" ");
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += size) {
    chunks.push(words.slice(i, i + size).join(" "));
  }
  return chunks;
}
