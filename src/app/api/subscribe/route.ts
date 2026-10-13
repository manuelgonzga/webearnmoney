import { NextResponse } from "next/server";
import { EMAIL_FROM, getResend } from "@/lib/resend";
import { clientIp, rateLimited } from "@/lib/rateLimit";
import { createToken } from "@/lib/subscribeToken";
import { buildConfirmEmail } from "@/lib/confirmEmail";

const MAX_EMAIL = 200;
const MIN_FILL_MS = 2000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const REPLY_TO = process.env.CONTACT_TO_EMAIL ?? "contactomglezg@gmail.com";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://extraearnings.co";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot y tiempo mínimo: a los bots les respondemos "ok" sin hacer nada.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }
  const elapsed = Date.now() - Number(body.startedAt);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const locale = body.locale === "en" ? "en" : "es";
  if (email.length > MAX_EMAIL || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  if (rateLimited(`subscribe:${clientIp(req)}`, MAX_PER_WINDOW, WINDOW_MS)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }
  // Evita usar la web para llenar de correos a un tercero.
  if (rateLimited(`subscribe-email:${email}`, 1, WINDOW_MS)) {
    return NextResponse.json({ ok: true });
  }

  // En desarrollo el enlace apunta al servidor local para poder probarlo.
  const origin = process.env.NODE_ENV === "production" ? SITE_URL : new URL(req.url).origin;
  const link = `${origin}/api/confirm?token=${encodeURIComponent(createToken(email, locale))}`;
  const mail = buildConfirmEmail(link, locale);

  try {
    const { error } = await getResend().emails.send({
      from: EMAIL_FROM,
      to: email,
      replyTo: REPLY_TO,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("subscribe failed", err);
    return NextResponse.json({ error: "send_failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
