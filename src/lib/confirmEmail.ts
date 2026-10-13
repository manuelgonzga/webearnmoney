import { emailButton, emailLayout, emailP, emailPostalAddress, emailStrong } from "@/lib/emailLayout";
import type { Locale } from "@/lib/subscribeToken";

// Las palabras destacadas van entre {{llaves}} y se pintan en verde.
const copy = {
  es: {
    subject: "Confirma tu suscripción a Gami · ExtraEarnings",
    preheader: "Un clic más y estás dentro.",
    title: "¡Casi estás dentro! 📬",
    intro: "¡Hola! Soy Gami y me alegra que quieras unirte. Solo te falta un paso: {{confirma tu correo}} para que sepa que eres tú.",
    next: "Cuando lo hagas, te escribiré cada vez que publique {{algo que merezca tu tiempo}}: plataformas nuevas, guías y cambios importantes en las que ya recomiendo. Nada más. Y recuerda: es {{100% gratis}}, sin letra pequeña.",
    gift: "De regalo, acceso a la guía paso a paso de qué añadir a tu rutina diaria, sin cambiar nada, para empezar a conseguirte un extra cada mes.",
    button: "Confirmar mi suscripción",
    fallback: "¿El botón no funciona? Copia y pega este enlace en tu navegador (caduca en 48 horas):",
    bye: "Hasta ahora,",
    why: "Has recibido este correo porque alguien pidió suscribirse a ExtraEarnings.co con esta dirección. Si no has sido tú, ignóralo: no se guardará nada.",
  },
  en: {
    subject: "Confirm your subscription to Gami · ExtraEarnings",
    preheader: "One more click and you're in.",
    title: "You're almost in! 📬",
    intro: "Hi! I'm Gami and I'm glad you want to join. Just one step left: {{confirm your email}} so I know it's you.",
    next: "Once you do, I'll write to you whenever I publish {{something worth your time}}: new platforms, guides, and important changes to the ones I already recommend. Nothing else. And remember: it's {{100% free}}, no fine print.",
    gift: "As a gift, access to the step-by-step guide on what to add to your daily routine, without changing anything, to start earning yourself an extra every month.",
    button: "Confirm my subscription",
    fallback: "Button not working? Copy and paste this link into your browser (it expires in 48 hours):",
    bye: "See you soon,",
    why: "You received this email because someone asked to subscribe to ExtraEarnings.co with this address. If it wasn't you, just ignore it: nothing will be saved.",
  },
} as const;

const highlight = (s: string) => s.replace(/\{\{(.+?)\}\}/g, (_, w) => emailStrong(w));
const plain = (s: string) => s.replace(/\{\{(.+?)\}\}/g, "$1");

export function buildConfirmEmail(link: string, locale: Locale) {
  const t = copy[locale];

  const bodyHtml = `${emailP(highlight(t.intro))}
${emailP(highlight(t.next))}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 4px;"><tr>
<td class="box-gift" bgcolor="#eef8f3" style="background-color:#eef8f3;border-radius:12px;border-left:6px solid #12805a;padding:18px 22px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:26px;color:#26332e;">
<span class="text-body">${t.gift}</span>
</td></tr></table>
${emailButton(link, t.button)}
<p class="text-muted" style="margin:0 0 6px;font-size:13px;line-height:20px;color:#6b7c75;">${t.fallback}</p>
<p style="margin:0 0 22px;font-size:13px;line-height:20px;word-break:break-all;"><a href="${link}" style="color:#12805a;">${link}</a></p>
${emailP(`${t.bye}<br><strong class="text-accent" style="font-size:20px;color:#12805a;">Gami 💚</strong>`)}`;

  return {
    subject: t.subject,
    html: emailLayout({ lang: locale, preheader: t.preheader, title: t.title, bodyHtml, footerHtml: t.why }),
    text: `${t.title}\n\n${plain(t.intro)}\n\n${plain(t.next)}\n\n${t.gift}\n\n${t.button}: ${link}\n\n${t.bye} Gami 💚\n\n${t.why}${emailPostalAddress() ? `\n${emailPostalAddress()}` : ""}`,
  };
}
