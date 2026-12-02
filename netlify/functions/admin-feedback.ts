import type { Handler } from "@netlify/functions";
import { verifyAdminRequest } from "./lib/firebaseAdmin";
import { getSupabaseAdmin } from "./lib/supabase";

const json = (statusCode: number, data: unknown) => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  body: JSON.stringify(data)
});

export const handler: Handler = async (event) => {
  try {
    const authHeader = event.headers.authorization || event.headers.Authorization;
    const admin = await verifyAdminRequest(authHeader);
    if (!admin) return json(401, { success: false, message: "Unauthorized" });

    const supabase = getSupabaseAdmin();

    if (event.httpMethod === "GET") {
      const { data, error } = await supabase
        .from("feedback")
        .select("*")
        .order("createdAt", { ascending: false });

      if (error) throw error;
      return json(200, data || []);
    }

    if (event.httpMethod === "PATCH") {
      const pathParts = event.path.split("/").filter(Boolean);
      const id = decodeURIComponent(pathParts[pathParts.length - 1] || "");
      const input = JSON.parse(event.body || "{}");
      const status = String(input.status || "");

      if (!id || id === "admin-feedback" || !["pending", "approved", "rejected"].includes(status)) {
        return json(400, { success: false, message: "Invalid feedback ID or status." });
      }

      const { data, error } = await supabase
        .from("feedback")
        .update({ status, updatedAt: new Date().toISOString() })
        .eq("id", id)
        .select()
        .single();

      if (error || !data) return json(404, { success: false, message: "Feedback record not found." });
      return json(200, { success: true, feedback: data });
    }

    return json(405, { message: "Method not allowed" });
  } catch (error) {
    console.error("Admin feedback API error:", error);
    return json(500, { success: false, message: "Admin feedback service is temporarily unavailable." });
  }
};
