import { createHmac, timingSafeEqual } from "node:crypto";

const CONFIRM_TTL_MS = 48 * 60 * 60 * 1000;
const NEVER = 0;

export type Locale = "es" | "en";
type Purpose = "confirm" | "unsub";

function secret(): string {
  const s = process.env.SUBSCRIBE_SECRET;
  if (!s) throw new Error("SUBSCRIBE_SECRET is not set");
  return s;
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

// Tokens sin estado: no guardamos nada en nuestro lado.
function create(purpose: Purpose, email: string, locale: Locale, exp: number): string {
  const payload = Buffer.from(`${purpose}|${email}|${locale}|${exp}`).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function verify(purpose: Purpose, token: string): { email: string; locale: Locale } | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  const [p, email, locale, exp] = Buffer.from(payload, "base64url").toString().split("|");
  if (p !== purpose || !email) return null;
  if (Number(exp) !== NEVER && Number(exp) < Date.now()) return null;
  return { email, locale: locale === "en" ? "en" : "es" };
}

export const createToken = (email: string, locale: Locale) =>
  create("confirm", email, locale, Date.now() + CONFIRM_TTL_MS);
export const verifyToken = (token: string) => verify("confirm", token);

// El enlace de baja no caduca: debe funcionar en correos antiguos.
export const createUnsubToken = (email: string, locale: Locale) =>
  create("unsub", email, locale, NEVER);
export const verifyUnsubToken = (token: string) => verify("unsub", token);
