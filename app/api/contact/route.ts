import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;
const RATE_LIMIT_WINDOW_SEC = 10 * 60;
const RATE_LIMIT_WINDOW_MS = RATE_LIMIT_WINDOW_SEC * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

// In-memory fallback for local development when Upstash Redis isn't configured.
const requestLog = new Map<string, number[]>();

function isMemoryRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (requestLog.get(clientKey) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(clientKey, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(clientKey, recent);

  if (requestLog.size > 500) {
    for (const [key, timestamps] of requestLog.entries()) {
      const fresh = timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) requestLog.delete(key);
      else requestLog.set(key, fresh);
    }
  }

  return false;
}

async function isRateLimited(clientKey: string): Promise<boolean> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/+$/, "");
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!upstashUrl || !upstashToken) {
    return isMemoryRateLimited(clientKey);
  }

  try {
    const key = `contact_rl:${clientKey}`;
    const res = await fetch(`${upstashUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${upstashToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, RATE_LIMIT_WINDOW_SEC, "NX"],
      ]),
    });

    if (!res.ok) return isMemoryRateLimited(clientKey);
    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data?.[0]?.result ?? 0);
    return count > RATE_LIMIT_MAX_REQUESTS;
  } catch {
    return isMemoryRateLimited(clientKey);
  }
}

async function verifyTurnstile(token: unknown, remoteIp: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token.trim()) return false;

  try {
    const formData = new URLSearchParams();
    formData.set("secret", secret);
    formData.set("response", token);
    if (remoteIp && remoteIp !== "unknown") formData.set("remoteip", remoteIp);

    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });
    if (!verifyRes.ok) return false;
    const payload = (await verifyRes.json()) as { success?: boolean };
    return Boolean(payload.success);
  } catch {
    return false;
  }
}

function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

function escapeHtml(text: string): string {
  const htmlEntities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return text.replace(/[&<>"']/g, (char) => htmlEntities[char]);
}

function sanitizeHeaderValue(text: string): string {
  return text.replace(/[\r\n\u0000-\u001F\u007F]+/g, " ").trim();
}

export async function POST(request: NextRequest) {
  try {
    const clientKey = getClientKey(request);
    if (await isRateLimited(clientKey)) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const { from_name, reply_to, message, website, turnstile_token } = body as Record<string, unknown>;

    // Honeypot: silently accept automated bot submissions without sending mail
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
    }

    const turnstileOk = await verifyTurnstile(turnstile_token, clientKey);
    if (!turnstileOk) {
      return NextResponse.json(
        { error: "Bot verification failed. Please refresh and try again." },
        { status: 403 }
      );
    }

    if (
      typeof from_name !== "string" ||
      typeof reply_to !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const name = from_name.trim();
    const email = reply_to.trim();
    const text = message.trim();

    if (!name || !email || !text) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (name.length > MAX_NAME_LENGTH) {
      return NextResponse.json(
        { error: `Name must be ${MAX_NAME_LENGTH} characters or fewer.` },
        { status: 400 }
      );
    }

    if (email.length > MAX_EMAIL_LENGTH) {
      return NextResponse.json(
        { error: `Email must be ${MAX_EMAIL_LENGTH} characters or fewer.` },
        { status: 400 }
      );
    }

    if (text.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service is not configured yet." },
        { status: 503 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(text).replace(/\n/g, "<br>");
    const subjectName = sanitizeHeaderValue(name);

    const fromAddress =
      process.env.RESEND_FROM_EMAIL?.trim() || "David Robert <contact@devdavidrobert.com>";
    const toAddress = process.env.RESEND_TO_EMAIL?.trim() || "devdavidrobert@gmail.com";

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      subject: `Portfolio inquiry from ${subjectName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #172b2e;">New Portfolio Message</h2>
          <div style="background-color: #f6f3eb; padding: 20px; border: 1px solid #c9d1c7; margin: 20px 0;">
            <p><strong>From:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Message:</strong></p>
            <div style="background-color: #fffdf7; padding: 15px; border: 1px solid #c9d1c7;">
              ${safeMessage}
            </div>
          </div>
          <p style="color: #4e6464; font-size: 13px;">Sent via devdavidrobert.com contact form.</p>
        </div>
      `,
      replyTo: sanitizeHeaderValue(email),
    });

    if (error) {
      console.error("Resend error:", error.name);
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}