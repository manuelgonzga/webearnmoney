import { Resend } from "resend";

export const EMAIL_FROM = "Gami · ExtraEarnings <hola@send.extraearnings.co>";

let client: Resend | null = null;

export function getResend(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  client ??= new Resend(key);
  return client;
}
