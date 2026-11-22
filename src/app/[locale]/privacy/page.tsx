import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';
import { socialMeta } from '@/lib/seo';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  const title = isEs ? 'Política de Privacidad · ExtraEarnings' : 'Privacy Policy · ExtraEarnings';
  const description = isEs
    ? 'Política de privacidad y cookies de ExtraEarnings.co'
    : 'Privacy policy and cookies for ExtraEarnings.co';
  return {
    title,
    description,
    ...socialMeta({ title, description, url: `${SITE_URL}/${locale}/privacy`, locale }),
    alternates: {
      canonical: `${SITE_URL}/${locale}/privacy`,
      languages: {
        'x-default': `${SITE_URL}/en/privacy`,
        es: `${SITE_URL}/es/privacy`,
        en: `${SITE_URL}/en/privacy`,
      },
    },
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEs = locale === 'es';

  return (
    <>
      <main className="max-w-3xl mx-auto px-4 py-16">
        {isEs ? <PrivacyEs /> : <PrivacyEn />}
      </main>
      <Footer />
    </>
  );
}

function PrivacyEs() {
  return (
    <div className="prose prose-gray dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Política de Privacidad</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Última actualización: noviembre 2026</p>

      <Section title="1. Responsable del sitio">
        <p>Este sitio web, <strong>ExtraEarnings.co</strong>, es operado de forma independiente por <strong>Gami</strong>, persona física, que es el responsable del tratamiento de tus datos. Para cualquier consulta de privacidad, corrección de datos o ejercicio de derechos puedes escribir a <a href="mailto:contactomglezg@gmail.com" className="text-emerald-600 dark:text-emerald-400">contactomglezg@gmail.com</a> o usar el formulario de contacto del sitio.</p>
      </Section>

      <Section title="2. Datos que recopilamos">
        <p>Solo recopilamos datos personales cuando tú nos los das voluntariamente (boletín, formulario de contacto y opiniones de visitantes, ver apartados 3 y 7); los comentarios públicos de YouTube que mostramos se explican en el apartado 8. Además, los terceros mencionados a continuación pueden recopilar datos automáticamente cuando visitas el sitio:</p>
        <ul>
          <li><strong>Google Analytics:</strong> recopila datos de uso anónimos como páginas visitadas, tiempo de sesión y dispositivo.</li>
          <li><strong>CookieYes:</strong> gestiona el aviso de consentimiento y guarda tu elección sobre las cookies.</li>
        </ul>
      </Section>

      <Section title="3. Boletín y formulario de contacto">
        <p><strong>Boletín por email.</strong> Si te suscribes, guardamos tu dirección de correo electrónico para enviarte novedades del sitio (plataformas nuevas, guías y avisos). La base legal es tu consentimiento: usamos doble confirmación, es decir, tu email solo se guarda cuando pulsas el enlace del correo de confirmación. Conservamos tu email hasta que te des de baja.</p>
        <p><strong>Baja.</strong> Cada correo incluye un enlace para darte de baja con un clic. También puedes pedirlo a través del formulario de contacto.</p>
        <p><strong>Formulario de contacto.</strong> Si nos escribes, usamos tu nombre, tu email y tu mensaje únicamente para responderte.</p>
        <p><strong>Proveedor.</strong> Enviamos y almacenamos estos correos con <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Resend</a>, que actúa como encargado del tratamiento. Usamos su región de la Unión Europea (Irlanda). No vendemos ni cedemos tus datos a terceros.</p>
      </Section>

      <Section title="4. Uso de cookies">
        <p>Utilizamos cookies propias y de terceros para:</p>
        <ul>
          <li>Recordar tus preferencias (idioma, tema claro/oscuro).</li>
          <li>Analizar el tráfico de manera anónima.</li>
        </ul>
        <p>Puedes gestionar o rechazar las cookies desde la configuración de tu navegador. Los usuarios del Espacio Económico Europeo verán un aviso de consentimiento al entrar al sitio.</p>
      </Section>

      <Section title="5. Publicidad">
        <p>Este sitio <strong>no muestra publicidad</strong> ni utiliza redes de anuncios, y no ejecuta scripts de terceros con fines publicitarios. Se sostiene únicamente con los enlaces de afiliado descritos en el apartado siguiente.</p>
        <p>Para más información sobre cómo Google usa los datos de analítica, consulta la <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Política de Privacidad de Google</a>.</p>
      </Section>

      <Section title="6. Links de afiliados">
        <p>Algunos enlaces de este sitio son links de referido o afiliados. Si te registras o realizas una compra a través de ellos, podemos recibir una comisión sin coste adicional para ti. Esto no influye en nuestra valoración de los servicios.</p>
      </Section>

      <Section id="opiniones" title="7. Opiniones de visitantes">
        <p>En las páginas de cada app (<em>/opiniones</em>) puedes dejar una valoración con estrellas y, si quieres, un comentario. Al enviarla tratamos:</p>
        <ul>
          <li><strong>Datos que publicamos:</strong> el nombre o alias que elijas, las estrellas, el comentario, el avatar elegido y la fecha. Son visibles para cualquiera. No escribas datos personales que no quieras hacer públicos.</li>
          <li><strong>Datos que no se publican:</strong> tu correo electrónico, que usamos para enviarte el enlace de confirmación y, después, el enlace personal para editar o borrar tu opinión, y tu dirección IP, que solo se usa para limitar el número de envíos por conexión y frenar el spam. No guardamos el correo ni la IP en claro: conservamos únicamente una huella irreversible (hash con clave secreta) de cada uno, para impedir más de una opinión por correo y app y para aplicar límites.</li>
        </ul>
        <p><strong>Base legal.</strong> Tu consentimiento al enviar la opinión (art. 6.1.a RGPD) y nuestro interés legítimo en evitar fraude y spam (art. 6.1.f). Puedes retirar el consentimiento en cualquier momento borrando tu opinión desde el enlace personal que recibes por correo.</p>
        <p><strong>Moderación.</strong> Revisamos cada opinión antes de publicarla. Solo se descartan el spam y los insultos; las críticas no se eliminan. Ninguna empresa puede pagar para modificar, ocultar o quitar una opinión.</p>
        <p><strong>Proveedores.</strong> Las opiniones se almacenan en <strong>Supabase</strong> (base de datos), el correo de confirmación se envía con <strong>Resend</strong> (ver apartado 3) y, en la versión en inglés, los comentarios escritos en español se traducen automáticamente con <strong>Google Cloud Translation</strong>, que recibe el texto del comentario (no tu nombre ni tu correo). Estos proveedores actúan como encargados del tratamiento y pueden tratar datos fuera del Espacio Económico Europeo con las garantías previstas en el RGPD, como las cláusulas contractuales tipo.</p>
        <p><strong>Conservación.</strong> Mantenemos la opinión mientras esté publicada o hasta que la borres tú o nos pidas retirarla. Las denuncias de opiniones se guardan solo para poder revisarlas.</p>
        <p><strong>Edad.</strong> Las opiniones están pensadas para mayores de 16 años.</p>
        <p><strong>Corregir o retirar.</strong> Puedes editar o borrar tu opinión con el enlace personal del correo, o escribirnos a <a href="mailto:contactomglezg@gmail.com" className="text-emerald-600 dark:text-emerald-400">contactomglezg@gmail.com</a> y la retiraremos en un plazo máximo de 7 días. Si crees que una opinión publicada sobre una empresa es falsa o ilegal, también puedes avisarnos por ahí.</p>
      </Section>

      <Section id="youtube-comments" title="8. Comentarios de YouTube">
        <p>En algunos artículos mostramos comentarios públicos del vídeo de YouTube correspondiente. Los obtenemos a través de los <a href="https://developers.google.com/youtube/terms/api-services-terms-of-service" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Servicios de API de YouTube</a>, y al usarlos aceptas también los <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Términos de Servicio de YouTube</a>. Más información sobre cómo Google trata los datos en su <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Política de Privacidad</a>.</p>
        <p><strong>Qué mostramos.</strong> El nombre visible, la foto de perfil, el texto, la fecha y los &quot;me gusta&quot; del comentario, tal y como aparecen públicamente en YouTube. Los datos se obtienen de YouTube y se actualizan periódicamente (cada pocas horas); no los guardamos por otra vía ni los usamos con otro fin. En la versión en inglés, los comentarios escritos en otro idioma se traducen automáticamente con Google Cloud Translation; la traducción se indica claramente y el texto original está siempre disponible. Además, algunos comentarios seleccionados se muestran en la portada del sitio.</p>
        <p><strong>Base legal.</strong> Nuestro interés legítimo en mostrar la opinión real de la audiencia sobre el contenido (art. 6.1.f RGPD).</p>
        <p><strong>Retirar un comentario.</strong> Si has comentado en un vídeo y quieres que tu comentario deje de aparecer en este sitio, escríbenos desde el formulario de contacto indicando el artículo y tu nombre de usuario, y lo retiraremos en un plazo máximo de 7 días. Si lo borras directamente en YouTube, desaparece también de aquí en pocas horas. También puedes oponerte a este tratamiento o ejercer tus demás derechos (apartado 9).</p>
        <p><strong>Revocar el acceso.</strong> Este sitio solo lee datos públicos y no accede a datos privados de tu cuenta de Google. Aun así, puedes revisar los permisos concedidos a aplicaciones en la <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">configuración de seguridad de Google</a>.</p>
      </Section>

      <Section title="9. Tus derechos (RGPD)">
        <p>Si resides en la Unión Europea, tienes derecho a acceder, rectificar, suprimir, oponerte y portar tus datos personales. Para ejercer estos derechos, escríbenos a <a href="mailto:contactomglezg@gmail.com" className="text-emerald-600 dark:text-emerald-400">contactomglezg@gmail.com</a> o usa el formulario de contacto; respondemos en un plazo máximo de un mes. También puedes reclamar ante la autoridad de protección de datos de tu país.</p>
      </Section>

      <Section title="10. Cambios en esta política">
        <p>Podemos actualizar esta política ocasionalmente. La fecha de última actualización aparece al inicio de esta página.</p>
      </Section>
    </div>
  );
}

function PrivacyEn() {
  return (
    <div className="prose prose-gray dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Last updated: November 2026</p>

      <Section title="1. Site operator">
        <p>This website, <strong>ExtraEarnings.co</strong>, is independently operated by <strong>Gami</strong>, an individual, who is the controller of your data. For any privacy inquiry, data correction or exercise of rights you can write to <a href="mailto:contactomglezg@gmail.com" className="text-emerald-600 dark:text-emerald-400">contactomglezg@gmail.com</a> or use the contact form on the site.</p>
      </Section>

      <Section title="2. Data we collect">
        <p>We only collect personal data that you voluntarily give us (newsletter, contact form and visitor reviews, see sections 3 and 7); the public YouTube comments we display are explained in section 8. In addition, the third parties listed below may automatically collect data when you visit the site:</p>
        <ul>
          <li><strong>Google Analytics:</strong> collects anonymous usage data such as pages visited, session duration, and device type.</li>
          <li><strong>CookieYes:</strong> powers the consent notice and stores your cookie choice.</li>
        </ul>
      </Section>

      <Section title="3. Newsletter and contact form">
        <p><strong>Email newsletter.</strong> If you subscribe, we store your email address to send you site updates (new platforms, guides, and alerts). The legal basis is your consent: we use double opt-in, meaning your email is only stored when you click the link in the confirmation email. We keep your email until you unsubscribe.</p>
        <p><strong>Unsubscribing.</strong> Every email includes a one-click unsubscribe link. You can also ask us through the contact form.</p>
        <p><strong>Contact form.</strong> If you write to us, we use your name, email, and message only to reply to you.</p>
        <p><strong>Provider.</strong> We send and store these emails with <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Resend</a>, which acts as a data processor. We use its European Union region (Ireland). We do not sell or share your data with third parties.</p>
      </Section>

      <Section title="4. Use of cookies">
        <p>We use first-party and third-party cookies to:</p>
        <ul>
          <li>Remember your preferences (language, light/dark theme).</li>
          <li>Analyze traffic anonymously.</li>
        </ul>
        <p>You can manage or reject cookies through your browser settings. Users in the European Economic Area will see a consent notice upon entering the site.</p>
      </Section>

      <Section title="5. Advertising">
        <p>This site <strong>does not display advertising</strong>, does not use ad networks, and runs no third-party scripts for advertising purposes. It is supported solely by the affiliate links described in the next section.</p>
        <p>For more information on how Google uses analytics data, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Google Privacy Policy</a>.</p>
      </Section>

      <Section title="6. Affiliate links">
        <p>Some links on this site are referral or affiliate links. If you sign up or make a purchase through them, we may earn a commission at no additional cost to you. This does not influence our evaluation of the services.</p>
      </Section>

      <Section id="reviews" title="7. Visitor reviews">
        <p>On each app&apos;s page (<em>/opiniones</em>) you can leave a star rating and, if you wish, a comment. When you submit it we process:</p>
        <ul>
          <li><strong>Data we publish:</strong> the name or alias you choose, the stars, the comment, the avatar you pick and the date. They are visible to anyone. Do not write personal data you do not want to make public.</li>
          <li><strong>Data that is not published:</strong> your email address, which we use to send the confirmation link and, afterwards, the personal link to edit or delete your review, and your IP address, which is only used to limit the number of submissions per connection and curb spam. We do not store the email or the IP in clear: we keep only an irreversible fingerprint (hash with a secret key) of each, to prevent more than one review per email and app and to apply limits.</li>
        </ul>
        <p><strong>Legal basis.</strong> Your consent when submitting the review (Art. 6(1)(a) GDPR) and our legitimate interest in preventing fraud and spam (Art. 6(1)(f)). You can withdraw consent at any time by deleting your review from the personal link you receive by email.</p>
        <p><strong>Moderation.</strong> We read every review before publishing it. Only spam and insults are discarded; criticism is not removed. No company can pay to edit, hide or remove a review.</p>
        <p><strong>Providers.</strong> Reviews are stored in <strong>Supabase</strong> (database), the confirmation email is sent with <strong>Resend</strong> (see section 3) and, on the English version, comments written in Spanish are machine-translated with <strong>Google Cloud Translation</strong>, which receives the comment text (not your name or email). These providers act as data processors and may process data outside the European Economic Area with the safeguards provided by the GDPR, such as standard contractual clauses.</p>
        <p><strong>Retention.</strong> We keep the review while it is published or until you delete it or ask us to remove it. Reports of reviews are kept only so they can be reviewed.</p>
        <p><strong>Age.</strong> Reviews are intended for people over 16.</p>
        <p><strong>Correcting or removing.</strong> You can edit or delete your review with the personal link in the email, or write to <a href="mailto:contactomglezg@gmail.com" className="text-emerald-600 dark:text-emerald-400">contactomglezg@gmail.com</a> and we will remove it within 7 days at most. If you believe a published review about a company is false or unlawful, you can also tell us there.</p>
      </Section>

      <Section id="youtube-comments" title="8. YouTube comments">
        <p>On some articles we display public comments from the matching YouTube video. We retrieve them through the <a href="https://developers.google.com/youtube/terms/api-services-terms-of-service" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">YouTube API Services</a>, and by using them you also agree to the <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">YouTube Terms of Service</a>. For more on how Google handles data, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Google Privacy Policy</a>.</p>
        <p><strong>What we show.</strong> The display name, profile picture, text, date, and likes of the comment, exactly as they appear publicly on YouTube. The data comes from YouTube and is refreshed periodically (every few hours); we do not store it elsewhere or use it for any other purpose. On the English version, comments written in another language are machine-translated with Google Cloud Translation; the translation is clearly labeled and the original text is always available. In addition, a few selected comments are shown on the home page of this site.</p>
        <p><strong>Legal basis.</strong> Our legitimate interest in showing the audience&apos;s real opinion of the content (Art. 6(1)(f) GDPR).</p>
        <p><strong>Removing a comment.</strong> If you commented on a video and want your comment to stop appearing on this site, write to us through the contact form with the article and your username, and we will remove it within 7 days at most. If you delete it directly on YouTube, it also disappears from here within a few hours. You can also object to this processing or exercise your other rights (section 9).</p>
        <p><strong>Revoking access.</strong> This site only reads public data and does not access private data from your Google account. You can still review the permissions granted to apps in the <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Google security settings</a>.</p>
      </Section>

      <Section title="9. Your rights (GDPR)">
        <p>If you reside in the European Union, you have the right to access, rectify, erase, object to, and port your personal data. To exercise these rights, write to <a href="mailto:contactomglezg@gmail.com" className="text-emerald-600 dark:text-emerald-400">contactomglezg@gmail.com</a> or use the contact form; we reply within one month at most. You can also complain to the data protection authority of your country.</p>
      </Section>

      <Section title="10. Changes to this policy">
        <p>We may update this policy occasionally. The last updated date appears at the top of this page.</p>
      </Section>
    </div>
  );
}

function Section({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-8 scroll-mt-24">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">{title}</h2>
      <div className="text-gray-600 dark:text-gray-400 leading-relaxed space-y-2">{children}</div>
    </section>
  );
}
