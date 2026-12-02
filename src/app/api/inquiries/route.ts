import { NextResponse } from "next/server";
import { Resend } from "resend";
import { generateTacticalReferenceId } from "@/lib/reference-id";
import { INQUIRY_TRACKS, inquirySchema } from "@/schemas/inquiry.schema";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Validates multi-track Technical Dossier requests using shared Zod schemas.
 * Uses Resend when credentials exist; otherwise returns a clean preview receipt.
 */
export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON request payload." },
      { status: 400 },
    );
  }

  const parsed = inquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed for one or more inquiry fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;
  if (data.companyWebsiteTrap && data.companyWebsiteTrap.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 },
    );
  }

  const now = new Date();
  const referenceId = generateTacticalReferenceId(data.track, now);
  const trackMeta = INQUIRY_TRACKS.find((item) => item.id === data.track);
  const trackLabel = trackMeta?.label ?? data.track;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail = process.env.DOSSIER_RECIPIENT_EMAIL?.trim();
  const fromEmail =
    process.env.DOSSIER_FROM_EMAIL?.trim() ??
    "Stratos Thermal <onboarding@resend.dev>";

  let deliveryMode: "dispatched" | "preview-receipt" = "preview-receipt";

  if (resendApiKey && recipientEmail) {
    try {
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: fromEmail,
        to: recipientEmail,
        replyTo: data.email,
        subject: `[${referenceId}] Technical Dossier Request | ${trackLabel}`,
        html: `
          <h2>Stratos Thermal Technical Dossier Request</h2>
          <p><strong>Reference ID:</strong> ${escapeHtml(referenceId)}</p>
          <p><strong>Track:</strong> ${escapeHtml(trackLabel)}</p>
          <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
          <p><strong>Organization:</strong> ${escapeHtml(data.organization)}</p>
          <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p><strong>Thermal Envelope / Notes:</strong></p>
          <pre>${escapeHtml(data.targetTempEnvelope)}</pre>
        `,
      });
      deliveryMode = "dispatched";
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email relay failed temporarily. Please retry or review form entries.",
        },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    submittedAtIso: now.toISOString(),
    trackLabel,
    deliveryMode,
  });
}
