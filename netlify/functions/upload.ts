import type { Handler } from "@netlify/functions";
import { getSupabaseAdmin } from "./lib/supabase";
import { parseMultipart } from "./lib/multipart";

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".pdf", ".dwg", ".skp"]);
const BUCKET = "uploads";

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: { Allow: "POST" }, body: JSON.stringify({ message: "Method not allowed" }) };
  }

  try {
    const { file } = await parseMultipart(event);
    if (!file) return { statusCode: 400, body: JSON.stringify({ success: false, message: "No file was uploaded." }) };

    const extension = file.filename.toLowerCase().match(/\.[a-z0-9]+$/)?.[0] || "";
    if (!ALLOWED_EXTENSIONS.has(extension)) {
      return { statusCode: 400, body: JSON.stringify({ success: false, message: "Unsupported file type." }) };
    }

    const supabase = getSupabaseAdmin();
    const safeBase = file.filename
      .replace(/\.[^.]+$/, "")
      .replace(/[^\w-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "upload";
    const storedName = `${Date.now()}-${safeBase}${extension}`;

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(storedName, file.buffer, {
        contentType: file.mimeType,
        upsert: false
      });

    if (error) {
      if (/bucket not found/i.test(error.message)) {
        return { statusCode: 500, body: JSON.stringify({ success: false, message: "Supabase Storage bucket 'uploads' is missing. Create a public bucket named uploads in Supabase Storage." }) };
      }
      throw error;
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(storedName);
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        success: true,
        filename: storedName,
        originalName: file.filename,
        url: data.publicUrl,
        size: file.buffer.length,
        mimetype: file.mimeType
      })
    };
  } catch (error) {
    console.error("Upload API error:", error);
    return { statusCode: 400, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ success: false, message: error instanceof Error ? error.message : "Upload failed." }) };
  }
};
