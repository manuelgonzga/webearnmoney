import { getTranslations } from 'next-intl/server';
import { AppCard } from './AppCard';
import type { Category } from '@/data/methods';

type Props = {
  category: Category;
};

export async function CategorySection({ category }: Props) {
  const t = await getTranslations();

  return (
    <section className="py-12 border-t border-gray-100 dark:border-gray-800/60 first:border-0">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
        {t(category.titleKey)}
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl">
        {t(category.descriptionKey)}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {category.apps.map((app) => (
          <AppCard key={app.name} {...app} />
        ))}
      </div>
    </section>
  );
}
