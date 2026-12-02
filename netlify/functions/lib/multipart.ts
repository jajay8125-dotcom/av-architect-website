import Busboy from "busboy";
import type { HandlerEvent } from "@netlify/functions";

export type UploadedPart = {
  filename: string;
  mimeType: string;
  buffer: Buffer;
};

export type MultipartResult = {
  fields: Record<string, string>;
  file: UploadedPart | null;
};

export async function parseMultipart(event: HandlerEvent): Promise<MultipartResult> {
  const contentType =
    event.headers["content-type"] ||
    event.headers["Content-Type"] ||
    "";

  if (!contentType.toLowerCase().includes("multipart/form-data")) {
    throw new Error("Expected multipart/form-data");
  }

  if (!event.body) {
    throw new Error("Request body is empty");
  }

  const body = event.isBase64Encoded
    ? Buffer.from(event.body, "base64")
    : Buffer.from(event.body, "utf8");

  if (body.length > 11 * 1024 * 1024) {
    throw new Error("Request is larger than the allowed 10 MB file limit");
  }

  return await new Promise<MultipartResult>((resolve, reject) => {
    const fields: Record<string, string> = {};
    let uploadedFile: UploadedPart | null = null;
    let rejected = false;

    let parser: ReturnType<typeof Busboy>;
    try {
      parser = Busboy({
        headers: { "content-type": contentType },
        limits: { files: 1, fileSize: 10 * 1024 * 1024, fields: 30 }
      });
    } catch {
      reject(new Error("Invalid multipart form data"));
      return;
    }

    parser.on("field", (name, value) => {
      fields[name] = value;
    });

    parser.on("file", (_name, stream, info) => {
      const chunks: Buffer[] = [];
      let fileTooLarge = false;

      stream.on("data", (chunk: Buffer) => chunks.push(Buffer.from(chunk)));
      stream.on("limit", () => {
        fileTooLarge = true;
        rejected = true;
      });
      stream.on("end", () => {
        if (fileTooLarge) return;
        uploadedFile = {
          filename: info.filename || "attachment",
          mimeType: info.mimeType || "application/octet-stream",
          buffer: Buffer.concat(chunks)
        };
      });
    });

    parser.on("filesLimit", () => {
      rejected = true;
    });

    parser.on("error", () => reject(new Error("Could not read the uploaded form")));
    parser.on("finish", () => {
      if (rejected) {
        reject(new Error("Only one file up to 10 MB is allowed"));
        return;
      }
      resolve({ fields, file: uploadedFile });
    });

    parser.end(body);
  });
}
