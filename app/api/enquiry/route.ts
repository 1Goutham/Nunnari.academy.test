import { NextResponse } from "next/server";
import { validate, normalisePhone, type Enquiry } from "@/lib/validate";

/**
 * Receives enquiry / "Schedule A Call" submissions.
 * Set ENQUIRY_WEBHOOK_URL (Netlify → Project configuration → Environment variables) to forward each
 * submission as JSON. In production it is Rocket's webhook,
 * https://rocket.nunnari.academy/api/proxy/api/v1/webhooks/website?token=<secret>, which turns
 * the enquiry into a lead a rep calls (Rocket feature 017). Any other receiver (a Google Sheet,
 * Zapier, Slack) works the same way.
 * Without it, submissions are written to the server log (Netlify → Logs → Functions) so nothing is lost silently.
 */
/*
 * Rate limit: at most 5 submissions per address in 10 minutes. The count is kept in memory, per server
 * instance, so it slows a script hammering the form without needing a database; it is not a hard guarantee
 * (a fresh instance starts from zero). The honeypot below catches the simple bots.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) { hits.set(ip, recent); return true; }
  recent.push(now);
  hits.set(ip, recent);
  // keep the map small: drop addresses with nothing recent
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return false;
}

const clientIp = (req: Request) =>
  req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

export async function POST(req: Request) {
  // a body far larger than the form can produce is not the form
  if (Number(req.headers.get("content-length") || 0) > 10_000) return NextResponse.json({ ok: false, error: "Request too large" }, { status: 413 });
  if (limited(clientIp(req))) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429, headers: { "Retry-After": "600" } });
  }

  let body: Partial<Enquiry> & { website?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // honeypot: real people never fill this hidden field
  if (body.website) return NextResponse.json({ ok: true });

  const errors = validate(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const enquiry = {
    name: String(body.name).trim(),
    email: String(body.email).trim(),
    phone: normalisePhone(String(body.phone)),
    message: String(body.message || "").trim(),
    topic: String(body.topic || "General enquiry").slice(0, 160),
    page: String(body.page || "").slice(0, 200),
    receivedAt: new Date().toISOString(),
    // Always true here: validate() refused the submission otherwise. Rocket requires it.
    consent: body.consent === true,
  };

  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(enquiry) });
      if (!r.ok) throw new Error(`webhook ${r.status}`);
    } catch (err) {
      console.error("[enquiry] forward failed", err, enquiry);
      return NextResponse.json({ ok: false, error: "Could not submit right now" }, { status: 502 });
    }
  } else {
    console.log("[enquiry]", JSON.stringify(enquiry));
  }
  return NextResponse.json({ ok: true });
}
