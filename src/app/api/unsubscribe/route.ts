import { NextResponse } from "next/server";
import { getResend } from "@/lib/resend";
import { verifyUnsubToken } from "@/lib/subscribeToken";

async function unsubscribe(token: string) {
  const parsed = verifyUnsubToken(token);
  if (!parsed) return null;
  const { error } = await getResend().contacts.update({ email: parsed.email, unsubscribed: true });
  // Si el contacto ya no existe, el resultado es el que quería: no recibir correos.
  if (error && !/not found/i.test(error.message)) throw new Error(error.message);
  return parsed;
}

// Clic en el enlace del correo.
export async function GET(req: Request) {
  const url = new URL(req.url);
  let parsed = null;
  try {
    parsed = await unsubscribe(url.searchParams.get("token") ?? "");
  } catch (err) {
    console.error("unsubscribe failed", err);
  }
  const locale = parsed?.locale ?? "es";
  return NextResponse.redirect(
    new URL(`/${locale}/unsubscribed?status=${parsed ? "ok" : "invalid"}`, url.origin),
  );
}

// Baja con un clic desde el cliente de correo (RFC 8058, cabecera List-Unsubscribe-Post).
export async function POST(req: Request) {
  const token = new URL(req.url).searchParams.get("token") ?? "";
  try {
    const parsed = await unsubscribe(token);
    return NextResponse.json({ ok: !!parsed }, { status: parsed ? 200 : 400 });
  } catch (err) {
    console.error("unsubscribe failed", err);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
