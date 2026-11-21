import { emailPostalAddress } from '@/lib/emailLayout';
import type { ReviewLocale } from '@/lib/reviews';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// {{palabra}} se pinta en verde, como los titulares de la web.
const highlight = (s: string) =>
  s.replace(/\{\{(.+?)\}\}/g, (_, w) => `<strong style="color:#34d399;">${escapeHtml(w)}</strong>`);
const plain = (s: string) => s.replace(/\{\{(.+?)\}\}/g, '$1');

const copy = {
  es: {
    subject: (app: string) => `Confirma tu opinión sobre ${app}`,
    preheader: 'Un clic y tu opinión queda enviada.',
    title: 'Confirma tu opinión',
    intro: (app: string) =>
      `¡Hola! Gracias por dejar tu opinión sobre {{${app}}}. Solo falta un paso: {{confirma tu correo}} para que sepa que eres una persona real.`,
    summary: 'Esto es lo que has escrito',
    rating: 'Puntuación',
    name: 'Nombre',
    since: 'La usas desde',
    comment: 'Tu opinión',
    noComment: 'Sin comentario, solo la puntuación.',
    next: 'Después la reviso y, si cumple las normas, la publico en la web. No te pediré nada más ni te suscribo a ninguna lista.',
    button: 'Confirmar mi opinión',
    edit: 'Más adelante podrás cambiar o borrar tu opinión desde este enlace personal. Guárdalo y no lo compartas:',
    fallback: '¿El botón no funciona? Copia y pega este enlace en tu navegador (caduca en 48 horas):',
    bye: 'Gracias por ayudar a otros,',
    why: 'Has recibido este correo porque alguien envió una opinión en ExtraEarnings.co con esta dirección. Si no has sido tú, ignóralo: no se publicará nada.',
  },
  en: {
    subject: (app: string) => `Confirm your review of ${app}`,
    preheader: 'One click and your review is submitted.',
    title: 'Confirm your review',
    intro: (app: string) =>
      `Hi! Thanks for sharing your review of {{${app}}}. Just one step left: {{confirm your email}} so I know you're a real person.`,
    summary: 'This is what you wrote',
    rating: 'Rating',
    name: 'Name',
    since: 'Using it since',
    comment: 'Your review',
    noComment: 'No comment, just the rating.',
    next: "After that I'll review it and, if it follows the rules, publish it on the site. I won't ask for anything else or add you to any list.",
    button: 'Confirm my review',
    edit: 'Later you can change or delete your review from this personal link. Keep it and do not share it:',
    fallback: 'Button not working? Copy and paste this link into your browser (it expires in 48 hours):',
    bye: 'Thanks for helping others,',
    why: "You received this email because someone submitted a review on ExtraEarnings.co with this address. If it wasn't you, just ignore it: nothing will be published.",
  },
} as const;

// Colores de la web (modo oscuro): gray-950, gray-900, gray-800, emerald y amber.
const C = {
  page: '#030712',
  card: '#111827',
  panel: '#0b1220',
  line: '#1f2937',
  title: '#ffffff',
  body: '#d1d5db',
  muted: '#9ca3af',
  accent: '#34d399',
  button: '#10b981',
  star: '#fbbf24',
} as const;

/** Plantilla con el diseño de la web: fondo oscuro, esquinas cuadradas, verde esmeralda. Sin imágenes. */
function siteEmailLayout({
  lang,
  preheader,
  title,
  bodyHtml,
  footerHtml,
}: {
  lang: string;
  preheader: string;
  title: string;
  bodyHtml: string;
  footerHtml: string;
}): string {
  const postal = emailPostalAddress();
  const font = 'font-family:Arial,Helvetica,sans-serif;';
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${escapeHtml(title)}</title>
<style>
@media only screen and (max-width:620px) {
  .px { padding-left: 20px !important; padding-right: 20px !important; }
  .h1 { font-size: 24px !important; line-height: 30px !important; }
}
</style>
</head>
<body bgcolor="${C.page}" style="margin:0;padding:0;background-color:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="background-color:${C.page};">
<tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.card}" style="width:100%;max-width:640px;background-color:${C.card};border:1px solid ${C.line};">
    <tr>
      <td class="px" style="padding:22px 32px;border-bottom:3px solid ${C.button};${font}">
        <a href="${SITE_URL}" target="_blank" style="text-decoration:none;">
          <span style="display:inline-block;background-color:${C.button};color:#ffffff;font-size:10px;line-height:14px;font-weight:bold;letter-spacing:2px;padding:2px 6px;vertical-align:middle;">GAMI</span>
          <span style="font-size:24px;line-height:30px;font-weight:bold;color:${C.title};vertical-align:middle;padding-left:8px;">Extra<span style="color:${C.accent};">Earnings</span></span>
        </a>
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:30px 32px 6px;${font}font-size:16px;line-height:26px;color:${C.body};">
        <p class="h1" style="margin:0 0 18px;font-size:26px;line-height:32px;font-weight:bold;color:${C.title};">${escapeHtml(title)}</p>
        ${bodyHtml}
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:6px 32px 30px;${font}">
        <div style="margin-top:8px;padding-top:18px;border-top:1px solid ${C.line};font-size:12px;line-height:19px;color:${C.muted};">${footerHtml}${postal ? `<p style="margin:8px 0 0;">${escapeHtml(postal)}</p>` : ''}</div>
      </td>
    </tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

const p = (html: string) => `<p style="margin:0 0 18px;color:${C.body};">${html}</p>`;

export interface ReviewSummaryInput {
  rating: number;
  name: string;
  comment: string | null;
  usedSince: string | null;
}

/** Resumen de lo que escribió la persona, para que lo revise antes de confirmar. */
function summaryHtml(t: (typeof copy)[ReviewLocale], r: ReviewSummaryInput): string {
  const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
  const label = (text: string) =>
    `<div style="font-size:11px;line-height:16px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:${C.muted};margin-bottom:3px;">${text}</div>`;
  const row = (labelText: string, valueHtml: string) =>
    `<div style="margin-bottom:14px;">${label(labelText)}${valueHtml}</div>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 22px;">
<tr><td bgcolor="${C.panel}" style="background-color:${C.panel};border:1px solid ${C.line};border-left:4px solid ${C.button};padding:18px 20px 6px;">
<div style="font-size:14px;line-height:20px;font-weight:bold;color:${C.title};margin-bottom:14px;">${t.summary}</div>
${row(t.rating, `<span style="font-size:22px;line-height:26px;color:${C.star};letter-spacing:2px;">${stars}</span>`)}
${row(t.name, `<span style="color:${C.title};">${escapeHtml(r.name)}</span>`)}
${r.usedSince ? row(t.since, `<span style="color:${C.body};">${escapeHtml(r.usedSince)}</span>`) : ''}
${row(
  t.comment,
  r.comment
    ? `<div style="color:${C.body};white-space:pre-wrap;">${escapeHtml(r.comment)}</div>`
    : `<span style="color:${C.muted};font-style:italic;">${t.noComment}</span>`,
)}
</td></tr></table>`;
}

/** Botón principal: cuadrado, verde esmeralda, como los de la web. */
function siteButton(href: string, label: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 24px;">
<tr><td bgcolor="${C.button}" style="background-color:${C.button};border:1px solid ${C.button};">
<a href="${href}" target="_blank" style="display:inline-block;padding:14px 32px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;">${label}</a>
</td></tr></table>`;
}

export function buildReviewConfirmEmail(
  link: string,
  locale: ReviewLocale,
  appName: string,
  editLink: string,
  review: ReviewSummaryInput,
) {
  const t = copy[locale];
  const intro = t.intro(appName);
  const small = `margin:0 0 6px;font-size:13px;line-height:20px;color:${C.muted};`;
  const url = 'margin:0 0 22px;font-size:13px;line-height:20px;word-break:break-all;';

  const bodyHtml = `${p(highlight(intro))}
${summaryHtml(t, review)}
${siteButton(link, t.button)}
${p(t.next)}
<p style="${small}">${t.edit}</p>
<p style="${url}"><a href="${editLink}" style="color:${C.accent};">${editLink}</a></p>
<p style="${small}">${t.fallback}</p>
<p style="${url}"><a href="${link}" style="color:${C.accent};">${link}</a></p>
${p(`${t.bye}<br><strong style="font-size:18px;color:${C.accent};">Gami</strong>`)}`;

  const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
  const summaryText = [
    t.summary,
    `${t.rating}: ${stars}`,
    `${t.name}: ${review.name}`,
    review.usedSince ? `${t.since}: ${review.usedSince}` : null,
    `${t.comment}: ${review.comment ?? t.noComment}`,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    subject: t.subject(appName),
    html: siteEmailLayout({ lang: locale, preheader: t.preheader, title: t.title, bodyHtml, footerHtml: escapeHtml(t.why) }),
    text: `${t.title}\n\n${plain(intro)}\n\n${summaryText}\n\n${t.button}: ${link}\n\n${t.next}\n\n${t.edit} ${editLink}\n\n${t.bye} Gami\n\n${t.why}${emailPostalAddress() ? `\n${emailPostalAddress()}` : ''}`,
  };
}

/** Aviso para el dueño de la web cuando una opinión confirma su correo y espera aprobación. */
export function buildReviewOwnerEmail(r: {
  appName: string;
  rating: number;
  name: string;
  comment: string | null;
  usedSince: string | null;
  dashboardUrl: string | null;
  edited?: boolean;
}) {
  const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
  const subject = `${r.edited ? 'Opinión editada, vuelve a aprobar' : 'Nueva opinión para aprobar'}: ${r.appName} ${stars}`;
  const how = r.dashboardUrl
    ? `Para publicarla: abre ${r.dashboardUrl}, busca la fila y cambia "status" de "confirmed" a "approved". Para descartarla, pon "rejected".`
    : 'Para publicarla: en Supabase → Table Editor → reviews, cambia "status" de "confirmed" a "approved". Para descartarla, pon "rejected".';
  const text = `${r.appName} · ${stars}\nDe: ${r.name}${r.usedSince ? ` (usa la app desde: ${r.usedSince})` : ''}\n\n${r.comment ?? ''}\n\n${how}`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:24px;color:#222;max-width:560px">
<p><strong>${escapeHtml(r.appName)}</strong> · <span style="color:#e8a820">${stars}</span></p>
<p>De: <strong>${escapeHtml(r.name)}</strong>${r.usedSince ? ` · usa la app desde: ${escapeHtml(r.usedSince)}` : ''}</p>
${r.comment ? `<blockquote style="margin:12px 0;padding:10px 14px;border-left:4px solid #12805a;background:#f3f8f5;white-space:pre-wrap">${escapeHtml(r.comment)}</blockquote>` : ''}
<p style="color:#555">${escapeHtml(how)}</p></div>`;
  return { subject, text, html };
}
