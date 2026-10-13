const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://extraearnings.co";

// Dirección postal del remitente (la exige la ley CAN-SPAM para lectores de EE. UU.).
// Va en una variable de entorno para no publicarla en el repositorio; si no está, se omite.
export function emailPostalAddress(): string {
  return (process.env.MAIL_POSTAL_ADDRESS ?? "").trim();
}

// Plantilla común de los correos: tablas y estilos en línea (lo que aceptan los
// clientes de correo). El bloque <style> solo añade móvil y modo oscuro donde se soporta.
export function emailLayout({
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
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${title}</title>
<style>
@media only screen and (max-width:620px) {
  .px { padding-left: 20px !important; padding-right: 20px !important; }
  .h1 { font-size: 24px !important; line-height: 30px !important; }
}
@media (prefers-color-scheme: dark) {
  .bg-page { background-color: #0b0f14 !important; }
  .bg-card { background-color: #111827 !important; }
  .text-title { color: #ffffff !important; }
  .text-body { color: #d1d5db !important; }
  .text-accent { color: #34d399 !important; }
  .text-muted { color: #9ca3af !important; }
  .box-gift { background-color: #0b2a20 !important; border-left-color: #34d399 !important; }
  .line { border-top-color: #1f2937 !important; }
}
</style>
</head>
<body class="bg-page" style="margin:0;padding:0;background-color:#e8efeb;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-page" style="background-color:#e8efeb;">
<tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" width="700" cellpadding="0" cellspacing="0" border="0" class="bg-card" style="width:100%;max-width:700px;background-color:#ffffff;border-radius:16px;overflow:hidden;">
    <tr>
      <td align="center" class="px" bgcolor="#0b3d2a" style="background-color:#0b3d2a;background-image:linear-gradient(135deg,#0b3d2a 0%,#12805a 100%);padding:26px 32px;">
        <img src="${SITE_URL}/avatarmarca.png" width="64" height="64" alt="Gami" style="display:block;width:64px;height:64px;border-radius:50%;border:3px solid #ffc83d;background:#ffffff;margin:0 auto 12px;">
        <div class="h1" style="font-family:Arial,Helvetica,sans-serif;font-size:26px;line-height:32px;font-weight:bold;color:#ffffff;">Gami · ExtraEarnings</div>
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:30px 32px 6px;font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:28px;color:#26332e;">
        <p class="text-title" style="margin:0 0 18px;font-size:24px;line-height:32px;font-weight:bold;color:#0b3d2a;">${title}</p>
        ${bodyHtml}
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:6px 32px 30px;font-family:Arial,Helvetica,sans-serif;">
        <div class="line text-muted" style="margin-top:8px;padding-top:18px;border-top:1px solid #e1ece6;font-size:13px;line-height:21px;color:#6b7c75;">${footerHtml}${postal ? `<p style="margin:8px 0 0;">${postal}</p>` : ""}</div>
      </td>
    </tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

// Párrafo de cuerpo con el estilo común.
export function emailP(html: string): string {
  return `<p class="text-body" style="margin:0 0 18px;">${html}</p>`;
}

// Texto destacado dentro de un párrafo.
export function emailStrong(text: string): string {
  return `<strong class="text-accent" style="color:#12805a;">${text}</strong>`;
}

// Botón principal: píldora amarilla con texto verde oscuro.
export function emailButton(href: string, label: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:26px auto;">
<tr><td align="center" bgcolor="#ffc83d" style="background-color:#ffc83d;border-radius:30px;">
<a href="${href}" target="_blank" style="display:inline-block;padding:16px 36px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#0b3d2a;text-decoration:none;border-radius:30px;">${label}</a>
</td></tr></table>`;
}
