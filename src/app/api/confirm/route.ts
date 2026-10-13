import { NextResponse } from "next/server";
import { getResend } from "@/lib/resend";
import { verifyToken } from "@/lib/subscribeToken";
import { sendWelcomeEmail } from "@/lib/welcomeEmail";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const parsed = verifyToken(url.searchParams.get("token") ?? "");
  const locale = parsed?.locale ?? "es";
  const done = (status: "ok" | "invalid") =>
    NextResponse.redirect(new URL(`/${locale}/subscribed?status=${status}`, url.origin));

  if (!parsed) return done("invalid");

  try {
    const resend = getResend();
    const { error } = await resend.contacts.create({ email: parsed.email, unsubscribed: false });
    if (error) {
      // Ya existía (quizá dado de baja antes): lo reactivamos, sin repetir la bienvenida.
      if (!/already exists/i.test(error.message)) throw new Error(error.message);
      const upd = await resend.contacts.update({ email: parsed.email, unsubscribed: false });
      if (upd.error) throw new Error(upd.error.message);
    }

    // Si hay segmentos de idioma configurados en Resend, el contacto entra en el de su idioma
    // para poder enviar cada campaña solo a quien la entiende.
    const segmentId = parsed.locale === "en" ? process.env.RESEND_SEGMENT_EN : process.env.RESEND_SEGMENT_ES;
    if (segmentId) {
      const seg = await resend.contacts.segments.add({ email: parsed.email, segmentId });
      if (seg.error) console.error("segment add failed", seg.error.message);
    }

    if (!error) {
      // Un fallo al enviar la bienvenida no debe estropear la confirmación.
      await sendWelcomeEmail(parsed.email, parsed.locale).catch((err) =>
        console.error("welcome email failed", err),
      );
    }
  } catch (err) {
    console.error("confirm failed", err);
    return done("invalid");
  }

  return done("ok");
}
