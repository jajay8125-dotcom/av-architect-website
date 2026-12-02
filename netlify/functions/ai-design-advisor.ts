import type { Handler } from "@netlify/functions";
import { GoogleGenAI } from "@google/genai";

function fallbackConcept(input: Record<string, any>) {
  const dimensions = String(input.plotDimensions || "30x50");
  const parts = dimensions.toLowerCase().split(/[x×*]/).map((v) => Number(v.trim()));
  const width = Number.isFinite(parts[0]) && parts[0] > 0 ? parts[0] : 30;
  const depth = Number.isFinite(parts[1]) && parts[1] > 0 ? parts[1] : 50;
  const area = Math.round(width * depth);
  const style = String(input.architecturalStyle || "Modern Luxury");
  const facing = String(input.facingDirection || "East");
  const budget = String(input.budgetLevel || "Standard");

  return {
    title: `${style} House Layout Concept (${area} Sq. Ft.)`,
    plotDimensions: dimensions,
    calculatedSqFt: area,
    summary: `A practical ${style.toLowerCase()} concept for a ${dimensions} plot facing ${facing}.`,
    groundFloor: [
      "Entrance foyer",
      "Living room",
      "Dining area with open kitchen",
      "One guest bedroom",
      "Common bathroom",
      "Car parking"
    ],
    firstFloor: [
      "Master bedroom with attached bathroom",
      "Two secondary bedrooms",
      "Family lounge",
      "Study corner",
      "Balcony"
    ],
    terrace: ["Seating area", "Solar panel provision", "Rainwater harvesting provision"],
    estimatedCost: budget.toLowerCase().includes("ultra")
      ? "₹1.5 Cr – ₹3 Cr+"
      : "₹60 Lakh – ₹1.2 Cr",
    estimatedTimeline: "8–12 months, plus 1–2 weeks for planning",
    vastuSuggestions: [
      `Consider the ${facing} facing entrance and natural ventilation.`,
      "Keep kitchen, bedrooms and staircase placement practical for the site."
    ],
    suggestedMaterials: ["RCC frame structure", "AAC or clay brick masonry", "Weather-resistant exterior finish"],
    isAiGenerated: false
  };
}

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: { Allow: "POST" }, body: JSON.stringify({ message: "Method not allowed" }) };
  }

  try {
    const input = JSON.parse(event.body || "{}") as Record<string, any>;
    const fallback = fallbackConcept(input);
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify(fallback) };
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `
You are a professional Indian residential architect. Return ONLY valid JSON, with no markdown.
Create a practical house design concept using:
Plot dimensions: ${String(input.plotDimensions || "not specified")}
Facing: ${String(input.facingDirection || "not specified")}
Budget: ${String(input.budgetLevel || "not specified")}
Desired rooms: ${JSON.stringify(input.desiredRooms || [])}
Architectural style: ${String(input.architecturalStyle || "Modern")}
Special requirements: ${String(input.specialRequirements || "")}

Return JSON with keys: title, plotDimensions, calculatedSqFt, summary, groundFloor (array),
firstFloor (array), terrace (array), estimatedCost, estimatedTimeline, vastuSuggestions (array),
suggestedMaterials (array), isAiGenerated. Set isAiGenerated true. Be realistic and state that this is a concept, not a construction drawing.
`;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    const raw = response.text || "";
    const parsed = JSON.parse(raw);
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fallback, ...parsed, isAiGenerated: true })
    };
  } catch (error) {
    console.error("AI design advisor error:", error);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "AI design advisor could not process the request. Please try again." })
    };
  }
};
