import type { Handler } from "@netlify/functions";
import { getSupabaseAdmin } from "./lib/supabase";

const json = (statusCode: number, data: unknown) => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  body: JSON.stringify(data)
});

export const handler: Handler = async (event) => {
  const supabase = getSupabaseAdmin();

  try {
    if (event.httpMethod === "GET") {
      const { data, error } = await supabase
        .from("feedback")
        .select("id,name,rating,message,status,createdAt")
        .eq("status", "approved")
        .order("createdAt", { ascending: false });

      if (error) throw error;
      return json(200, { feedback: data || [] });
    }

    if (event.httpMethod === "POST") {
      const input = JSON.parse(event.body || "{}");
      const name = String(input.name || "").trim().slice(0, 80);
      const message = String(input.message || "").trim().slice(0, 1500);
      const rating = Number(input.rating);

      if (!name || !message || !Number.isInteger(rating) || rating < 1 || rating > 5) {
        return json(400, { success: false, message: "Please provide your name, message and a rating from 1 to 5." });
      }

      const row = {
        id: `FB-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        rating,
        message,
        status: "pending",
        createdAt: new Date().toISOString()
      };

      const { error } = await supabase.from("feedback").insert(row);
      if (error) throw error;

      return json(201, { success: true, message: "Thank you! Your feedback has been submitted for review." });
    }

    return json(405, { message: "Method not allowed" });
  } catch (error) {
    console.error("Feedback API error:", error);
    return json(500, { success: false, message: "Feedback service is temporarily unavailable." });
  }
};
