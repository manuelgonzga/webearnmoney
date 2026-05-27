import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://extraearnings.co';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  return {
    title: isEs ? 'Política de Privacidad · ExtraEarnings' : 'Privacy Policy · ExtraEarnings',
    description: isEs
      ? 'Política de privacidad y cookies de ExtraEarnings.co'
      : 'Privacy policy and cookies for ExtraEarnings.co',
    alternates: {
      canonical: `${SITE_URL}/${locale}/privacy`,
      languages: {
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
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Última actualización: mayo 2026</p>

      <Section title="1. Responsable del sitio">
        <p>Este sitio web, <strong>ExtraEarnings.co</strong>, es operado de forma independiente. Para cualquier consulta relacionada con privacidad puedes contactar a través del formulario de contacto del sitio.</p>
      </Section>

      <Section title="2. Datos que recopilamos">
        <p>No recopilamos datos personales de forma directa. Sin embargo, los terceros mencionados a continuación pueden recopilar datos automáticamente cuando visitas el sitio:</p>
        <ul>
          <li><strong>Google AdSense:</strong> muestra anuncios personalizados y puede utilizar cookies para mostrar publicidad relevante basada en tus visitas anteriores.</li>
          <li><strong>Google Analytics (si aplica):</strong> recopila datos de uso anónimos como páginas visitadas, tiempo de sesión y dispositivo.</li>
        </ul>
      </Section>

      <Section title="3. Uso de cookies">
        <p>Utilizamos cookies propias y de terceros para:</p>
        <ul>
          <li>Recordar tus preferencias (idioma, tema claro/oscuro).</li>
          <li>Mostrar anuncios personalizados a través de Google AdSense.</li>
          <li>Analizar el tráfico de manera anónima.</li>
        </ul>
        <p>Puedes gestionar o rechazar las cookies desde la configuración de tu navegador. Los usuarios del Espacio Económico Europeo verán un aviso de consentimiento al entrar al sitio.</p>
      </Section>

      <Section title="4. Google AdSense y publicidad">
        <p>Este sitio utiliza Google AdSense para mostrar anuncios. Google puede usar cookies para personalizar los anuncios que ves según tu historial de navegación. Puedes optar por no recibir publicidad personalizada en <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">google.com/settings/ads</a>.</p>
        <p>Para más información sobre cómo Google usa los datos, consulta la <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Política de Privacidad de Google</a>.</p>
      </Section>

      <Section title="5. Links de afiliados">
        <p>Algunos enlaces de este sitio son links de referido o afiliados. Si te registras o realizas una compra a través de ellos, podemos recibir una comisión sin coste adicional para ti. Esto no influye en nuestra valoración de los servicios.</p>
      </Section>

      <Section title="6. Tus derechos (RGPD)">
        <p>Si resides en la Unión Europea, tienes derecho a acceder, rectificar, suprimir y portar tus datos personales. Para ejercer estos derechos, contáctanos a través del sitio.</p>
      </Section>

      <Section title="7. Cambios en esta política">
        <p>Podemos actualizar esta política ocasionalmente. La fecha de última actualización aparece al inicio de esta página.</p>
      </Section>
    </div>
  );
}

function PrivacyEn() {
  return (
    <div className="prose prose-gray dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Last updated: May 2026</p>

      <Section title="1. Site operator">
        <p>This website, <strong>ExtraEarnings.co</strong>, is independently operated. For any privacy-related inquiries, please use the contact form on the site.</p>
      </Section>

      <Section title="2. Data we collect">
        <p>We do not directly collect personal data. However, the third parties listed below may automatically collect data when you visit the site:</p>
        <ul>
          <li><strong>Google AdSense:</strong> displays personalized ads and may use cookies to show relevant advertising based on your prior visits.</li>
          <li><strong>Google Analytics (if applicable):</strong> collects anonymous usage data such as pages visited, session duration, and device type.</li>
        </ul>
      </Section>

      <Section title="3. Use of cookies">
        <p>We use first-party and third-party cookies to:</p>
        <ul>
          <li>Remember your preferences (language, light/dark theme).</li>
          <li>Display personalized ads via Google AdSense.</li>
          <li>Analyze traffic anonymously.</li>
        </ul>
        <p>You can manage or reject cookies through your browser settings. Users in the European Economic Area will see a consent notice upon entering the site.</p>
      </Section>

      <Section title="4. Google AdSense and advertising">
        <p>This site uses Google AdSense to display ads. Google may use cookies to personalize the ads you see based on your browsing history. You can opt out of personalized advertising at <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">google.com/settings/ads</a>.</p>
        <p>For more information on how Google uses data, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400">Google Privacy Policy</a>.</p>
      </Section>

      <Section title="5. Affiliate links">
        <p>Some links on this site are referral or affiliate links. If you sign up or make a purchase through them, we may earn a commission at no additional cost to you. This does not influence our evaluation of the services.</p>
      </Section>

      <Section title="6. Your rights (GDPR)">
        <p>If you reside in the European Union, you have the right to access, rectify, erase, and port your personal data. To exercise these rights, please contact us through the site.</p>
      </Section>

      <Section title="7. Changes to this policy">
        <p>We may update this policy occasionally. The last updated date appears at the top of this page.</p>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">{title}</h2>
      <div className="text-gray-600 dark:text-gray-400 leading-relaxed space-y-2">{children}</div>
    </section>
  );
}
