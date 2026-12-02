import type { Handler } from "@netlify/functions";
import { parseMultipart } from "./lib/multipart";

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".pdf", ".dwg", ".skp"]);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char] || char));
}

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: { Allow: "POST" }, body: JSON.stringify({ message: "Method not allowed" }) };
  }

  let inquiryId = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;

  try {
    const { fields, file } = await parseMultipart(event);
    const fullName = String(fields.fullName || "").trim();
    const email = String(fields.email || "").trim();
    const phone = String(fields.phone || "").trim();

    if (!fullName || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { statusCode: 400, body: JSON.stringify({ success: false, message: "Please enter your name and a valid email address." }) };
    }

    if (file) {
      const ext = file.filename.toLowerCase().match(/\.[a-z0-9]+$/)?.[0] || "";
      if (!ALLOWED_EXTENSIONS.has(ext)) {
        return { statusCode: 400, body: JSON.stringify({ success: false, message: "Unsupported attachment type." }) };
      }
    }

    const recipient = process.env.CONTACT_EMAIL || "jajay8125@gmail.com";
    const gmailUser = process.env.GMAIL_USER;
    const gmailPassword = process.env.GMAIL_APP_PASSWORD;
    let emailSent = false;

    if (gmailUser && gmailPassword) {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.default.createTransport({
        service: "gmail",
        auth: { user: gmailUser, pass: gmailPassword }
      });

      const labels: Record<string, string> = {
        fullName: "Name",
        email: "Email",
        phone: "Phone",
        serviceType: "Service",
        plotSizeSqFt: "Plot size",
        budgetRange: "Budget",
        timeline: "Timeline",
        preferredContact: "Preferred contact",
        message: "Message"
      };

      const rows = Object.entries(labels)
        .map(([key, label]) => `<tr><th align="left">${label}</th><td>${escapeHtml(String(fields[key] || "Not provided"))}</td></tr>`)
        .join("");

      const attachments = file ? [{
        filename: file.filename.replace(/[^\w.\-() ]/g, "_").slice(0, 120),
        content: file.buffer,
        contentType: file.mimeType
      }] : [];

      await transporter.sendMail({
        from: gmailUser,
        to: recipient,
        replyTo: email,
        subject: `New AV Architect enquiry - ${fullName}`,
        html: `<h2>New website enquiry</h2><p>Reference: ${inquiryId}</p><table cellpadding="8" cellspacing="0" border="1">${rows}</table>`,
        attachments
      });
      emailSent = true;
    } else {
      console.warn("GMAIL_USER or GMAIL_APP_PASSWORD is not configured; enquiry email was not sent.");
    }

    console.log("Website enquiry received:", {
      inquiryId, fullName, email, phone, serviceType: fields.serviceType || "",
      hasAttachment: Boolean(file), emailSent
    });

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        success: true,
        emailSent,
        message: emailSent
          ? "Thank you! Your enquiry has been sent successfully. We will contact you soon."
          : "Your enquiry has been received. Email notification is not configured yet; we will contact you soon.",
        inquiryId,
        uploadedFile: file ? { name: file.filename, filename: file.filename } : null
      })
    };
  } catch (error) {
    console.error("Contact API error:", error);
    const message = error instanceof Error ? error.message : "Unable to submit enquiry.";
    return { statusCode: 400, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ success: false, message }) };
  }
};
