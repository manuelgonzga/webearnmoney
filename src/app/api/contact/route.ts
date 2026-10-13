import { NextResponse } from "next/server";
import { EMAIL_FROM, getResend } from "@/lib/resend";
import { clientIp, rateLimited } from "@/lib/rateLimit";

const CONTACT_TO = process.env.CONTACT_TO_EMAIL ?? "contactomglezg@gmail.com";

const MAX_NAME = 100;
const MAX_EMAIL = 200;
const MAX_MESSAGE = 5000;
const MIN_FILL_MS = 3000;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: los bots rellenan el campo oculto. Respondemos "ok" sin enviar nada.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }
  // Los humanos tardan más de unos segundos en rellenar el formulario.
  const elapsed = Date.now() - Number(body.startedAt);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const locale = body.locale === "en" ? "en" : "es";

  if (
    !name ||
    name.length > MAX_NAME ||
    email.length > MAX_EMAIL ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length < 10 ||
    message.length > MAX_MESSAGE
  ) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  if (rateLimited(`contact:${clientIp(req)}`, MAX_PER_WINDOW, WINDOW_MS)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  try {
    const { error } = await getResend().emails.send({
      from: EMAIL_FROM,
      to: CONTACT_TO,
      replyTo: email,
      subject: `[Contacto ${locale.toUpperCase()}] ${name.replace(/[\r\n]+/g, " ")}`,
      html: `<p><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
      text: `${name} <${email}>\n\n${message}`,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("contact form send failed", err);
    return NextResponse.json({ error: "send_failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
