import { Hero } from '@/components/Hero';
import { CategorySection } from '@/components/CategorySection';
import { Footer } from '@/components/Footer';
import { categories } from '@/data/methods';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  return {
    title: `${tNav('title')} — ${locale === 'es' ? 'Métodos verificados para ganar dinero online' : 'Verified methods to earn money online'}`,
    description: t('subheadline'),
  };
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <main id="methods" className="max-w-5xl mx-auto px-4 pb-20">
        {categories.map((category) => (
          <CategorySection key={category.id} category={category} />
        ))}
      </main>
      <Footer />
    </>
  );
}
