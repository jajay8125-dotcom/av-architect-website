import express from 'express';
import path from 'path';
import fs from 'fs/promises';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

// ============================================================
// BASIC EXPRESS CONFIGURATION
// ============================================================

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ============================================================
// FILE UPLOAD CONFIGURATION
// ============================================================

const uploadDir = path.join(
  process.cwd(),
  'public',
  'uploads'
);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },

  filename: (_req, file, cb) => {
    const extension = path.extname(file.originalname);

    const baseName = path
      .basename(file.originalname, extension)
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .toLowerCase();

    cb(
      null,
      `${baseName}-${Date.now()}${extension}`
    );
  },
});

const allowedExtensions = [
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.pdf',
  '.dwg',
  '.skp',
];

const upload = multer({
  storage,

  limits: {
    fileSize: 10 * 1024 * 1024,
  },

  fileFilter: (_req, file, cb) => {
    const extension = path
      .extname(file.originalname)
      .toLowerCase();

    if (allowedExtensions.includes(extension)) {
      cb(null, true);
    } else {
      cb(
        new Error(
          'Unsupported file type. Please upload JPG, PNG, WEBP, PDF, DWG or SKP.'
        )
      );
    }
  },
});

// ============================================================
// GEMINI CLIENT
// ============================================================

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;

  if (
    !apiKey ||
    apiKey === 'MY_GEMINI_API_KEY'
  ) {
    return null;
  }

  return new GoogleGenAI({
    apiKey,
  });
}

// ============================================================
// HEALTH CHECK
// ============================================================

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'AV Architect API Server',
    timestamp: new Date().toISOString(),
  });
});

// ============================================================
// GEMINI AI ARCHITECTURAL DESIGN ADVISOR
// ============================================================

app.post(
  '/api/ai-design-advisor',
  async (req, res) => {
    try {
      const {
        plotDimensions,
        facingDirection,
        budgetLevel,
        desiredRooms,
        architecturalStyle,
        specialRequirements,
      } = req.body;

      const ai = getGeminiClient();

      if (!ai) {
        const dimensions = String(
          plotDimensions || '30x50'
        );

        const parts = dimensions
          .toLowerCase()
          .split('x')
          .map((value: string) =>
            parseFloat(value)
          );

        const width = parts[0] || 30;
        const height = parts[1] || 50;

        const calculatedSqFt =
          width * height > 500
            ? width * height
            : 2400;

        return res.json({
          recommendationTitle:
            `${architecturalStyle || 'Modern Luxury'} House Layout Concept (${calculatedSqFt} Sq. Ft.)`,

          idealLayoutSummary:
            `Optimal ${
              facingDirection || 'East'
            }-facing ${
              architecturalStyle ||
              'Contemporary Modern'
            } residence designed for approximately ${calculatedSqFt} sq ft. The concept focuses on daylight, cross ventilation, privacy and efficient circulation.`,

          zoningBreakdown: {
            groundFloor: [
              'Entrance Foyer',
              'Living Room',
              'Dining Area',
              'Open Kitchen',
              'Guest Bedroom',
              'Common Bathroom',
              'Car Parking',
            ],

            firstFloor: [
              'Master Bedroom with Attached Bathroom',
              'Two Secondary Bedrooms',
              'Family Lounge',
              'Study / Home Office',
              'Balcony / Terrace',
            ],

            terraceOrBasement: [
              'Rooftop Seating Area',
              'Solar Panel Area',
              'Rainwater Harvesting Area',
            ],
          },

          estimatedCostRange:
            budgetLevel === 'ultra-luxury'
              ? '₹1.5 Cr - ₹3 Cr+'
              : '₹60 Lakh - ₹1.2 Cr',

          estimatedTimeline:
            '8 - 12 Months Construction | 1 - 2 Weeks Architectural Planning',

          vastuOrientationTips: [
            'Main entrance can be considered in the North-East or East zone.',
            'Master bedroom can be positioned toward the South-West.',
            'Kitchen can be positioned toward the South-East.',
          ],

          suggested3DLightingMaterials: [
            'Natural stone facade',
            'Wood-finish wall panels',
            'Large energy-efficient glazing',
            'Warm 3000K LED lighting',
          ],

          isAiGenerated: false,
        });
      }

      const prompt = `
You are a senior luxury residential architect and architectural design consultant.

Create a detailed house layout concept based on the following requirements.

Plot Dimensions:
${plotDimensions}

Facing Direction:
${facingDirection}

Budget Level:
${budgetLevel}

Desired Rooms:
${desiredRooms}

Architectural Style:
${architecturalStyle}

Special Requirements:
${specialRequirements || 'None'}

Return ONLY valid JSON.

The JSON must follow exactly this structure:

{
  "recommendationTitle": "Short luxury project title",
  "idealLayoutSummary": "2-3 sentence architectural concept",
  "zoningBreakdown": {
    "groundFloor": [
      "Item 1",
      "Item 2",
      "Item 3",
      "Item 4"
    ],
    "firstFloor": [
      "Item 1",
      "Item 2",
      "Item 3"
    ],
    "terraceOrBasement": [
      "Item 1",
      "Item 2"
    ]
  },
  "estimatedCostRange": "Estimated construction budget",
  "estimatedTimeline": "Estimated design and construction timeline",
  "vastuOrientationTips": [
    "Tip 1",
    "Tip 2",
    "Tip 3"
  ],
  "suggested3DLightingMaterials": [
    "Material 1",
    "Material 2",
    "Material 3"
  ]
}
`;

      const response =
        await ai.models.generateContent({
          model: 'gemini-2.5-flash',

          contents: prompt,

          config: {
            responseMimeType: 'application/json',
          },
        });

      const responseText =
        response.text || '{}';

      const parsedData =
        JSON.parse(responseText);

      return res.json({
        ...parsedData,
        isAiGenerated: true,
      });
    } catch (error) {
      console.error(
        'AI Design Advisor Error:',
        error
      );

      return res.status(500).json({
        error:
          'Failed to generate architectural advice.',
        details:
          error instanceof Error
            ? error.message
            : String(error),
      });
    }
  }
);

// ============================================================
// IMAGE / FILE UPLOAD API
// ============================================================

app.post(
  '/api/upload',
  upload.single('file'),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          error: 'No file uploaded.',
        });
      }

      const fileUrl =
        `/uploads/${req.file.filename}`;

      return res.json({
        success: true,
        filename: req.file.filename,
        originalName: req.file.originalname,
        url: fileUrl,
        size: req.file.size,
        mimetype: req.file.mimetype,
      });
    } catch (error) {
      console.error(
        'File upload error:',
        error
      );

      return res.status(500).json({
        error: 'File upload failed.',
      });
    }
  }
);

// ============================================================
// HTML ESCAPE HELPER
// ============================================================

function escapeHtml(
  value: unknown
): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ============================================================
// GMAIL SMTP CONFIGURATION
// ============================================================

function getMailTransporter() {
  const gmailUser =
    process.env.GMAIL_USER;

  const gmailAppPassword =
    process.env.GMAIL_APP_PASSWORD;

  if (
    !gmailUser ||
    !gmailAppPassword
  ) {
    throw new Error(
      'GMAIL_USER or GMAIL_APP_PASSWORD is missing from .env'
    );
  }

  return nodemailer.createTransport({
    service: 'gmail',

    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });
}

// ============================================================
// SEND CLIENT ENQUIRY EMAIL
// ============================================================

async function sendGmailEnquiry(
  inquiryData: any,
  uploadedFile?: Express.Multer.File
) {
  const {
    fullName,
    email,
    phone,
    serviceType,
    plotSizeSqFt,
    budgetRange,
    timeline,
    message,
    preferredContact,
  } = inquiryData;

  const recipientEmail =
    process.env.CONTACT_EMAIL ||
    'jajay8125@gmail.com';

  const gmailUser =
    process.env.GMAIL_USER ||
    recipientEmail;

  const fileInformation =
    uploadedFile
      ? `
        <div
          style="
            background:#f8fafc;
            padding:16px;
            border:1px solid #e2e8f0;
            border-radius:8px;
            margin-top:20px;
          "
        >
          <strong>Uploaded File:</strong><br/>
          ${escapeHtml(
            uploadedFile.originalname
          )}<br/>

          <span style="color:#64748b;">
            Size:
            ${(
              uploadedFile.size /
              1024 /
              1024
            ).toFixed(2)} MB
          </span>
        </div>
      `
      : `
        <div
          style="
            background:#f8fafc;
            padding:16px;
            border:1px solid #e2e8f0;
            border-radius:8px;
            margin-top:20px;
            color:#64748b;
          "
        >
          No reference file attached.
        </div>
      `;

  const htmlBody = `
<div
  style="
    font-family:Arial,sans-serif;
    padding:24px;
    max-width:700px;
    background:#ffffff;
    border:1px solid #e2e8f0;
    border-radius:12px;
    color:#1e293b;
  "
>

  <div
    style="
      border-bottom:2px solid #C5A059;
      padding-bottom:12px;
      margin-bottom:20px;
    "
  >
    <h2
      style="
        margin:0;
        color:#0f172a;
        font-size:22px;
      "
    >
      🏛️ New Client Project Enquiry
    </h2>

    <span
      style="
        font-size:12px;
        color:#C5A059;
        font-weight:bold;
        text-transform:uppercase;
        letter-spacing:1px;
      "
    >
      AV Architect Studio Website
    </span>
  </div>

  <p
    style="
      font-size:14px;
      color:#475569;
      margin-bottom:20px;
    "
  >
    You have received a new project consultation request from your website.
  </p>

  <table
    style="
      width:100%;
      border-collapse:collapse;
      margin-bottom:20px;
      font-size:14px;
    "
  >

    <tr style="background:#f8fafc;">
      <td
        style="
          padding:10px 14px;
          font-weight:bold;
          width:190px;
          border:1px solid #e2e8f0;
        "
      >
        Client Name
      </td>

      <td
        style="
          padding:10px 14px;
          border:1px solid #e2e8f0;
          font-weight:600;
        "
      >
        ${escapeHtml(fullName)}
      </td>
    </tr>

    <tr>
      <td
        style="
          padding:10px 14px;
          font-weight:bold;
          border:1px solid #e2e8f0;
        "
      >
        Client Email
      </td>

      <td
        style="
          padding:10px 14px;
          border:1px solid #e2e8f0;
        "
      >
        <a
          href="mailto:${escapeHtml(email)}"
          style="
            color:#2563eb;
            text-decoration:none;
          "
        >
          ${escapeHtml(email)}
        </a>
      </td>
    </tr>

    <tr style="background:#f8fafc;">
      <td
        style="
          padding:10px 14px;
          font-weight:bold;
          border:1px solid #e2e8f0;
        "
      >
        Phone / WhatsApp
      </td>

      <td
        style="
          padding:10px 14px;
          border:1px solid #e2e8f0;
        "
      >
        ${escapeHtml(
          phone || 'Not provided'
        )}
      </td>
    </tr>

    <tr>
      <td
        style="
          padding:10px 14px;
          font-weight:bold;
          border:1px solid #e2e8f0;
        "
      >
        Requested Service
      </td>

      <td
        style="
          padding:10px 14px;
          border:1px solid #e2e8f0;
          color:#b45309;
          font-weight:bold;
        "
      >
        ${escapeHtml(
          serviceType ||
            'General Consultation'
        )}
      </td>
    </tr>

    <tr style="background:#f8fafc;">
      <td
        style="
          padding:10px 14px;
          font-weight:bold;
          border:1px solid #e2e8f0;
        "
      >
        Plot / Built-up Area
      </td>

      <td
        style="
          padding:10px 14px;
          border:1px solid #e2e8f0;
        "
      >
        ${escapeHtml(
          plotSizeSqFt ||
            'Not specified'
        )}
      </td>
    </tr>

    <tr>
      <td
        style="
          padding:10px 14px;
          font-weight:bold;
          border:1px solid #e2e8f0;
        "
      >
        Approx. Budget
      </td>

      <td
        style="
          padding:10px 14px;
          border:1px solid #e2e8f0;
        "
      >
        ${escapeHtml(
          budgetRange ||
            'Not specified'
        )}
      </td>
    </tr>

    <tr style="background:#f8fafc;">
      <td
        style="
          padding:10px 14px;
          font-weight:bold;
          border:1px solid #e2e8f0;
        "
      >
        Required Timeline
      </td>

      <td
        style="
          padding:10px 14px;
          border:1px solid #e2e8f0;
        "
      >
        ${escapeHtml(
          timeline ||
            'Flexible'
        )}
      </td>
    </tr>

    <tr>
      <td
        style="
          padding:10px 14px;
          font-weight:bold;
          border:1px solid #e2e8f0;
        "
      >
        Preferred Contact
      </td>

      <td
        style="
          padding:10px 14px;
          border:1px solid #e2e8f0;
          font-weight:600;
        "
      >
        ${escapeHtml(
          (
            preferredContact ||
            'whatsapp'
          ).toUpperCase()
        )}
      </td>
    </tr>

  </table>

  <div
    style="
      background:#f1f5f9;
      padding:16px;
      border-left:4px solid #C5A059;
      border-radius:6px;
      margin-bottom:20px;
    "
  >

    <h4
      style="
        margin:0 0 8px 0;
        color:#0f172a;
        font-size:14px;
      "
    >
      Project Details / Client Note
    </h4>

    <p
      style="
        margin:0;
        font-size:14px;
        color:#334155;
        line-height:1.6;
        white-space:pre-wrap;
      "
    >
      ${escapeHtml(
        message ||
          'No additional note.'
      ).replace(
        /\n/g,
        '<br/>'
      )}
    </p>

  </div>

  ${fileInformation}

  <div
    style="
      text-align:center;
      border-top:1px solid #e2e8f0;
      padding-top:16px;
      margin-top:24px;
      font-size:12px;
      color:#94a3b8;
    "
  >
    Sent via AV Architect Website
    &bull;
    ${new Date().toLocaleString(
      'en-IN',
      {
        timeZone: 'Asia/Kolkata',
      }
    )}
  </div>

</div>
`;

  const transporter =
    getMailTransporter();

  const attachments =
    uploadedFile
      ? [
          {
            filename:
              uploadedFile.originalname,

            path:
              uploadedFile.path,

            contentType:
              uploadedFile.mimetype,
          },
        ]
      : [];

  await transporter.sendMail({
    from: `"AV Architect Website" <${gmailUser}>`,

    to: recipientEmail,

    replyTo: email,

    subject:
      `🔔 New Project Enquiry: ${fullName} - ${
        serviceType ||
        'Architectural Design'
      }`,

    html: htmlBody,

    attachments,
  });
}

// ============================================================
// FEEDBACK STORAGE
// ============================================================

const feedbackDir =
  path.join(
    process.cwd(),
    'data'
  );

const feedbackFile =
  path.join(
    feedbackDir,
    'feedback.json'
  );

async function ensureFeedbackStore() {
  await fs.mkdir(
    feedbackDir,
    {
      recursive: true,
    }
  );

  try {
    await fs.access(
      feedbackFile
    );
  } catch {
    await fs.writeFile(
      feedbackFile,
      '[]',
      'utf8'
    );
  }
}

async function readFeedback() {
  await ensureFeedbackStore();

  const raw =
    await fs.readFile(
      feedbackFile,
      'utf8'
    );

  try {
    return JSON.parse(
      raw
    );
  } catch {
    return [];
  }
}

async function writeFeedback(
  items: any[]
) {
  await ensureFeedbackStore();

  await fs.writeFile(
    feedbackFile,
    JSON.stringify(
      items,
      null,
      2
    ),
    'utf8'
  );
}

// ============================================================
// PUBLIC FEEDBACK SUBMISSION
// ============================================================

app.post(
  '/api/feedback',
  async (req, res) => {
    try {
      const {
        name,
        rating,
        message,
      } = req.body;

      if (
        !name?.trim() ||
        !message?.trim()
      ) {
        return res.status(400).json({
          error:
            'Name and feedback are required.',
        });
      }

      const safeRating =
        Math.min(
          5,
          Math.max(
            1,
            Number(rating) || 5
          )
        );

      const feedback = {
        id:
          'FB-' +
          Date.now(),

        name:
          String(name)
            .trim()
            .slice(0, 100),

        rating:
          safeRating,

        message:
          String(message)
            .trim()
            .slice(0, 2000),

        status:
          'pending',

        createdAt:
          new Date().toISOString(),
      };

      const items =
        await readFeedback();

      items.unshift(
        feedback
      );

      await writeFeedback(
        items
      );

      return res.status(201).json({
        success: true,

        message:
          'Thank you! Your feedback has been submitted for review.',
      });
    } catch (error) {
      console.error(
        'Feedback submission error:',
        error
      );

      return res.status(500).json({
        error:
          'Could not save feedback.',
      });
    }
  }
);

// ============================================================
// PUBLIC APPROVED FEEDBACK
// ============================================================

app.get(
  '/api/feedback',
  async (_req, res) => {
    try {
      const items =
        await readFeedback();

      return res.json(
        items.filter(
          (item: any) =>
            item.status ===
            'approved'
        )
      );
    } catch (error) {
      console.error(
        'Feedback read error:',
        error
      );

      return res.status(500).json({
        error:
          'Could not load feedback.',
      });
    }
  }
);

// ============================================================
// ADMIN FEEDBACK
// ============================================================

app.get(
  '/api/admin/feedback',
  async (_req, res) => {
    try {
      return res.json(
        await readFeedback()
      );
    } catch (error) {
      return res.status(500).json({
        error:
          'Could not load feedback.',
      });
    }
  }
);

// ============================================================
// ADMIN FEEDBACK STATUS UPDATE
// ============================================================

app.patch(
  '/api/admin/feedback/:id',
  async (req, res) => {
    try {
      const { status } =
        req.body;

      if (
        ![
          'approved',
          'rejected',
          'pending',
        ].includes(status)
      ) {
        return res.status(400).json({
          error:
            'Invalid feedback status.',
        });
      }

      const items =
        await readFeedback();

      const index =
        items.findIndex(
          (item: any) =>
            item.id ===
            req.params.id
        );

      if (index === -1) {
        return res.status(404).json({
          error:
            'Feedback not found.',
        });
      }

      items[index].status =
        status;

      items[index].updatedAt =
        new Date().toISOString();

      await writeFeedback(
        items
      );

      return res.json({
        success: true,
        feedback:
          items[index],
      });
    } catch (error) {
      console.error(
        'Feedback moderation error:',
        error
      );

      return res.status(500).json({
        error:
          'Could not update feedback.',
      });
    }
  }
);

// ============================================================
// CONTACT FORM
// ============================================================

app.post(
  '/api/contact',
  upload.single('file'),
  async (req, res) => {
    try {
      const {
        fullName,
        email,
        phone,
        serviceType,
        plotSizeSqFt,
        budgetRange,
        timeline,
        message,
        preferredContact,
      } = req.body;

      // ------------------------------------------------------
      // VALIDATION
      // ------------------------------------------------------

      if (
        !fullName?.trim() ||
        !email?.trim()
      ) {
        if (req.file) {
          try {
            await fs.unlink(
              req.file.path
            );
          } catch {
            // Ignore cleanup error.
          }
        }

        return res.status(400).json({
          error:
            'Name and email are required.',
        });
      }

      // ------------------------------------------------------
      // LOG ENQUIRY
      // ------------------------------------------------------

      console.log(
        '\n========================================'
      );

      console.log(
        '🔔 NEW AV ARCHITECT PROJECT ENQUIRY'
      );

      console.log(
        '========================================'
      );

      console.log({
        fullName,
        email,
        phone,
        serviceType,
        plotSizeSqFt,
        budgetRange,
        timeline,
        message,
        preferredContact,

        uploadedFile:
          req.file
            ? {
                originalName:
                  req.file.originalname,

                filename:
                  req.file.filename,

                size:
                  req.file.size,

                mimetype:
                  req.file.mimetype,
              }
            : null,

        recipientEmail:
          process.env.CONTACT_EMAIL ||
          'jajay8125@gmail.com',

        timestamp:
          new Date().toISOString(),
      });

      console.log(
        '========================================\n'
      );

      // ------------------------------------------------------
      // SEND GMAIL
      // ------------------------------------------------------

      let emailSent =
        false;

      try {
        await sendGmailEnquiry(
          {
            fullName:
              String(
                fullName
              ).trim(),

            email:
              String(
                email
              ).trim(),

            phone:
              String(
                phone || ''
              ).trim(),

            serviceType:
              String(
                serviceType || ''
              ).trim(),

            plotSizeSqFt:
              String(
                plotSizeSqFt || ''
              ).trim(),

            budgetRange:
              String(
                budgetRange || ''
              ).trim(),

            timeline:
              String(
                timeline || ''
              ).trim(),

            message:
              String(
                message || ''
              ).trim(),

            preferredContact:
              String(
                preferredContact ||
                  'whatsapp'
              ).trim(),
          },

          req.file
        );

        emailSent =
          true;

        console.log(
          `[Gmail] New enquiry email successfully sent to ${
            process.env.CONTACT_EMAIL ||
            'jajay8125@gmail.com'
          }`
        );
      } catch (error: any) {
        console.error(
          '[Gmail Error]',
          error?.message ||
            error
        );
      }

      // ------------------------------------------------------
      // RESPONSE
      // ------------------------------------------------------

      return res.json({
        success: true,

        emailSent,

        message: emailSent
          ? 'Thank you! Your project enquiry has been sent successfully. We will contact you within 4 business hours.'
          : 'Your enquiry has been received. We will contact you within 4 business hours.',

        inquiryId:
          'INQ-' +
          Math.floor(
            100000 +
              Math.random() *
                900000
          ),

        uploadedFile:
          req.file
            ? {
                name:
                  req.file.originalname,

                filename:
                  req.file.filename,
              }
            : null,
      });
    } catch (error: any) {
      console.error(
        'Contact form error:',
        error
      );

      if (req.file) {
        try {
          await fs.unlink(
            req.file.path
          );
        } catch {
          // Ignore cleanup error.
        }
      }

      return res.status(500).json({
        error:
          error?.message ||
          'Unable to process your enquiry.',
      });
    }
  }
);

// ============================================================
// MULTER ERROR HANDLER
// ============================================================

app.use(
  (
    error: any,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    if (
      error instanceof
      multer.MulterError
    ) {
      if (
        error.code ===
        'LIMIT_FILE_SIZE'
      ) {
        return res.status(400).json({
          error:
            'File is too large. Maximum file size is 10 MB.',
        });
      }

      return res.status(400).json({
        error:
          error.message ||
          'File upload error.',
      });
    }

    if (
      error?.message?.includes(
        'Unsupported file type'
      )
    ) {
      return res.status(400).json({
        error:
          error.message,
      });
    }

    return res.status(500).json({
      error:
        error?.message ||
        'Server error.',
    });
  }
);

// ============================================================
// START SERVER
// ============================================================

async function startServer() {
  // Create the upload directory during server startup, not at module top level.
  // This avoids top-level-await build errors when bundling the server.
  await fs.mkdir(uploadDir, {
    recursive: true,
  });

  if (
    process.env.NODE_ENV !==
    'production'
  ) {
    const vite =
      await createViteServer({
        server: {
          middlewareMode: true,
        },

        appType: 'spa',
      });

    app.use(
      vite.middlewares
    );
  } else {
    const distPath =
      path.join(
        process.cwd(),
        'dist'
      );

    app.use(
      express.static(
        distPath
      )
    );

    app.get(
      '*',
      (_req, res) => {
        res.sendFile(
          path.join(
            distPath,
            'index.html'
          )
        );
      }
    );
  }

  app.listen(
    PORT,
    '0.0.0.0',
    () => {
      console.log(
        `AV Architect Server running on http://localhost:${PORT}`
      );

      console.log(
        `Contact email: ${
          process.env.CONTACT_EMAIL ||
          'jajay8125@gmail.com'
        }`
      );

      console.log(
        `Gmail notifications: ${
          process.env.GMAIL_USER
            ? 'CONFIGURED'
            : 'NOT CONFIGURED'
        }`
      );
    }
  );
}

startServer();