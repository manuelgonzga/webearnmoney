import { EMAIL_FROM, getResend } from "@/lib/resend";
import { emailButton, emailLayout, emailP, emailPostalAddress, emailStrong } from "@/lib/emailLayout";
import { createUnsubToken, type Locale } from "@/lib/subscribeToken";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://extraearnings.co";
const YOUTUBE_URL = "https://www.youtube.com/@extraearningsco";
const REPLY_TO = process.env.CONTACT_TO_EMAIL ?? "contactomglezg@gmail.com";

// Las palabras destacadas van entre {{llaves}} y se pintan en verde.
const copy = {
  es: {
    subject: "¡Bienvenido a Gami · ExtraEarnings!",
    preheader: "Tu suscripción está confirmada. Aquí tienes tu regalo.",
    title: "¡Ya estás dentro! 🎉",
    intro: "¡Hola! Soy Gami y me alegra tenerte aquí. Pruebo plataformas para ganar un extra y te cuento, sin rodeos, cómo sacarles el máximo partido.",
    giftTitle: "Tu regalo",
    gift: "Acceso a la guía paso a paso de qué añadir a tu rutina diaria, sin cambiar nada, para empezar a conseguirte un extra cada mes.",
    giftButton: "Ir a la guía paso a paso →",
    getTitle: "Qué vas a recibir",
    gets: [
      "{{Plataformas nuevas}} que haya probado yo, con lo bueno y lo malo.",
      "{{Guías paso a paso}} para sacarles partido sin complicarte.",
      "{{Avisos}} cuando algo cambie o deje de funcionar.",
    ],
    stepsTitle: "Cómo empezar hoy mismo",
    steps: [
      "Lee la guía de tu regalo, con calma. Son solo unos minutos.",
      "Ve eligiendo y apuntándote a las plataformas {{poco a poco}}, no todas de golpe.",
      "Ten un ojo en tu correo: te iré avisando de {{nuevas plataformas y guías}}.",
    ],
    trustTitle: "Cómo trabajo",
    trust: "Solo recomiendo plataformas que he probado y que me parecen {{honestas}}. Algunos enlaces de la web son de afiliado: si te registras con ellos, me llevo una pequeña comisión y a ti no te cuesta nada. Eso no cambia lo que recomiendo.",
    ytTitle: "Y en YouTube",
    ytText: "¿Quieres ver cómo lo hago por dentro? En mi canal te lo enseño paso a paso.",
    ytButton: "Ver mi canal →",
    reply: "¿Tienes alguna duda? Responde a este correo y te leo.",
    bye: "Un abrazo,",
    unsub: "Cancelar suscripción",
    why: "Recibes este correo porque confirmaste tu suscripción en ExtraEarnings.co.",
  },
  en: {
    subject: "Welcome to Gami · ExtraEarnings!",
    preheader: "Your subscription is confirmed. Here's your gift.",
    title: "You're in! 🎉",
    intro: "Hi! I'm Gami and I'm glad to have you here. I test platforms for earning an extra and tell you, no fluff, how to get the most out of them.",
    giftTitle: "Your gift",
    gift: "Access to the step-by-step guide on what to add to your daily routine, without changing anything, to start earning yourself an extra every month.",
    giftButton: "Go to the step-by-step guide →",
    getTitle: "What you'll get",
    gets: [
      "{{New platforms}} I've tested myself, the good and the bad.",
      "{{Step-by-step guides}} to get the most out of them without the hassle.",
      "{{Heads-ups}} when something changes or stops working.",
    ],
    stepsTitle: "How to start today",
    steps: [
      "Read your gift guide, at your own pace. It only takes a few minutes.",
      "Choose and sign up for platforms {{little by little}}, not all at once.",
      "Keep an eye on your inbox: I'll let you know about {{new platforms and guides}}.",
    ],
    trustTitle: "How I work",
    trust: "I only recommend platforms I've tested and that I find {{honest}}. Some links on the site are affiliate links: if you sign up through them I earn a small commission at no cost to you. That doesn't change what I recommend.",
    ytTitle: "And on YouTube",
    ytText: "Want to see how I do it behind the scenes? On my channel I show you step by step.",
    ytButton: "Watch my channel →",
    reply: "Any questions? Just reply to this email and I'll read it.",
    bye: "Cheers,",
    unsub: "Unsubscribe",
    why: "You're receiving this email because you confirmed your subscription at ExtraEarnings.co.",
  },
} as const;

const highlight = (s: string) => s.replace(/\{\{(.+?)\}\}/g, (_, w) => emailStrong(w));
const plain = (s: string) => s.replace(/\{\{(.+?)\}\}/g, "$1");

const heading = (txt: string) =>
  `<p class="text-title" style="margin:26px 0 12px;font-size:20px;line-height:28px;font-weight:bold;color:#0b3d2a;">${txt}</p>`;

// Fila con un marcador (✓ o número) a la izquierda y el texto a la derecha.
const row = (marker: string, html: string) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 10px;"><tr>
<td width="34" valign="top" class="text-accent" style="font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:28px;font-weight:bold;color:#12805a;">${marker}</td>
<td valign="top" class="text-body" style="font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:28px;color:#26332e;">${html}</td>
</tr></table>`;

export function buildWelcomeEmail(email: string, locale: Locale) {
  const t = copy[locale];
  const guideUrl = `${SITE_URL}/${locale}/empezar`;
  const unsubUrl = `${SITE_URL}/api/unsubscribe?token=${encodeURIComponent(createUnsubToken(email, locale))}`;

  const bodyHtml = `${emailP(t.intro)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 0;"><tr>
<td class="box-gift" bgcolor="#eef8f3" style="background-color:#eef8f3;border-radius:12px;border-left:6px solid #12805a;padding:18px 22px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:26px;color:#26332e;">
<div class="text-title" style="font-size:20px;line-height:28px;font-weight:bold;color:#0b3d2a;padding-bottom:6px;">${t.giftTitle}</div>
<span class="text-body">${t.gift}</span>
</td></tr></table>
${emailButton(guideUrl, t.giftButton)}
${heading(t.getTitle)}
${t.gets.map((g) => row("✓", highlight(g))).join("\n")}
${heading(t.stepsTitle)}
${t.steps.map((s, i) => row(`${i + 1}.`, highlight(s))).join("\n")}
${heading(t.trustTitle)}
${emailP(highlight(t.trust))}
${heading(t.ytTitle)}
${emailP(t.ytText)}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 26px;"><tr>
<td align="center" bgcolor="#ffc83d" style="background-color:#ffc83d;border-radius:30px;">
<a href="${YOUTUBE_URL}" target="_blank" style="display:inline-block;padding:14px 30px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#0b3d2a;text-decoration:none;border-radius:30px;">${t.ytButton}</a>
</td></tr></table>
<p class="text-body" style="margin:0 0 18px;">${t.reply}</p>
${emailP(`${t.bye}<br><strong class="text-accent" style="font-size:20px;color:#12805a;">Gami 💚</strong>`)}`;

  const footerHtml = `<p style="margin:0 0 8px;">${t.why}</p><p style="margin:0;"><a href="${unsubUrl}" class="text-muted" style="color:#6b7c75;text-decoration:underline;">${t.unsub}</a></p>`;

  return {
    subject: t.subject,
    html: emailLayout({ lang: locale, preheader: t.preheader, title: t.title, bodyHtml, footerHtml }),
    text: [
      t.title,
      "",
      t.intro,
      "",
      `${t.giftTitle}: ${t.gift}`,
      guideUrl,
      "",
      `${t.getTitle}:`,
      ...t.gets.map((g) => `✓ ${plain(g)}`),
      "",
      `${t.stepsTitle}:`,
      ...t.steps.map((s, i) => `${i + 1}. ${plain(s)}`),
      "",
      `${t.trustTitle}: ${plain(t.trust)}`,
      "",
      `${t.ytTitle}: ${t.ytText}`,
      YOUTUBE_URL,
      "",
      t.reply,
      "",
      `${t.bye} Gami 💚`,
      "",
      `${t.unsub}: ${unsubUrl}`,
      ...(emailPostalAddress() ? ["", emailPostalAddress()] : []),
    ].join("\n"),
    unsubUrl,
  };
}

export async function sendWelcomeEmail(email: string, locale: Locale): Promise<void> {
  const mail = buildWelcomeEmail(email, locale);
  const { error } = await getResend().emails.send({
    from: EMAIL_FROM,
    to: email,
    replyTo: REPLY_TO,
    subject: mail.subject,
    headers: {
      "List-Unsubscribe": `<${mail.unsubUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
    html: mail.html,
    text: mail.text,
  });
  if (error) throw new Error(error.message);
}
