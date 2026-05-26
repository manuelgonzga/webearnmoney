import { getTranslations } from 'next-intl/server';

export async function Footer() {
  const t = await getTranslations('footer');

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-8 mt-8">
      <div className="max-w-5xl mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-500">
        {t('text')}
      </div>
    </footer>
  );
}
