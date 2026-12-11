import { NextResponse } from "next/server";
import { validateContact } from "@/lib/validation";

// Always run per-request; this endpoint must never be statically cached.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "Portfolio Contact <onboarding@resend.dev>";

/** Best-effort, per-instance rate limiting: 3 submissions per 10 minutes per IP. */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const submissionLog = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (submissionLog.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    submissionLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  submissionLog.set(ip, recent);

  // Keep the map from growing without bound on a long-lived instance.
  if (submissionLog.size > 500) {
    for (const [key, stamps] of submissionLog) {
      if (stamps.every((timestamp) => now - timestamp >= RATE_LIMIT_WINDOW_MS)) {
        submissionLog.delete(key);
      }
    }
  }

  return false;
}

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

/** Escape user input before it is interpolated into the HTML email body. */
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Strip CR/LF so submitted text can never inject extra mail headers. */
function sanitizeHeaderValue(value) {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}

function buildEmailHtml({ name, email, subject, message }) {
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#0b0f1a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#111726;border:1px solid #1f2839;border-radius:14px;overflow:hidden;">
      <tr>
        <td style="padding:22px 26px;background:linear-gradient(120deg,#0f766e,#1d4ed8);">
          <p style="margin:0;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#c7f9ec;">Portfolio contact form</p>
          <h1 style="margin:6px 0 0;font-size:19px;color:#ffffff;font-weight:600;">New message received</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:26px;color:#d7dded;font-size:14px;line-height:1.65;">
          <p style="margin:0 0 4px;color:#8b97ad;font-size:12px;text-transform:uppercase;letter-spacing:.1em;">Name</p>
          <p style="margin:0 0 18px;color:#ffffff;font-size:15px;">${escapeHtml(name)}</p>

          <p style="margin:0 0 4px;color:#8b97ad;font-size:12px;text-transform:uppercase;letter-spacing:.1em;">Email</p>
          <p style="margin:0 0 18px;"><a href="mailto:${escapeHtml(email)}" style="color:#5eead4;text-decoration:none;font-size:15px;">${escapeHtml(email)}</a></p>

          <p style="margin:0 0 4px;color:#8b97ad;font-size:12px;text-transform:uppercase;letter-spacing:.1em;">Subject</p>
          <p style="margin:0 0 18px;color:#ffffff;font-size:15px;">${escapeHtml(subject)}</p>

          <p style="margin:0 0 4px;color:#8b97ad;font-size:12px;text-transform:uppercase;letter-spacing:.1em;">Message</p>
          <div style="margin:0;padding:14px 16px;background:#0b1020;border:1px solid #1f2839;border-radius:10px;color:#e6eaf2;">${safeMessage}</div>

          <p style="margin:22px 0 0;color:#6f7b91;font-size:12px;">Reply directly to this email to respond to ${escapeHtml(name)}.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildEmailText({ name, email, subject, message }) {
  return [
    "New portfolio contact form submission",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");
}

export async function POST(request) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request format." },
      { status: 400 },
    );
  }

  // --- Spam protection -----------------------------------------------------
  // 1. Honeypot: a hidden field only an automated bot would fill in.
  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    // Respond as success so bots get no signal about the trap.
    return NextResponse.json({ ok: true });
  }

  // 2. Timing: a human takes more than a couple of seconds to fill the form.
  const elapsedMs = Number(payload.elapsedMs);
  if (Number.isFinite(elapsedMs) && elapsedMs > 0 && elapsedMs < 2500) {
    return NextResponse.json({ ok: true });
  }

  // --- Validation ----------------------------------------------------------
  const values = {
    name: typeof payload.name === "string" ? payload.name.trim() : "",
    email: typeof payload.email === "string" ? payload.email.trim() : "",
    subject: typeof payload.subject === "string" ? payload.subject.trim() : "",
    message: typeof payload.message === "string" ? payload.message.trim() : "",
  };

  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please correct the highlighted fields.", errors },
      { status: 422 },
    );
  }

  // 3. Rate limit per IP — checked after validation so honest typos don't
  //    burn a visitor's quota.
  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent from this device. Please try again later.",
      },
      { status: 429 },
    );
  }

  // --- Delivery ------------------------------------------------------------
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;

  if (!apiKey || !to) {
    console.error(
      "Contact form is not configured: set RESEND_API_KEY and CONTACT_EMAIL.",
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "The contact form is not configured yet. Please email me directly in the meantime.",
      },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to: [to],
        reply_to: values.email,
        subject: `Portfolio — ${sanitizeHeaderValue(values.subject)}`,
        html: buildEmailHtml(values),
        text: buildEmailText(values),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Resend rejected the message:", response.status, detail);
      return NextResponse.json(
        {
          ok: false,
          error: "Your message could not be sent right now. Please try again shortly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form delivery failed:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Your message could not be sent right now. Please try again shortly.",
      },
      { status: 502 },
    );
  }
}
