import { AppLogo } from './AppLogo';
import { categories, listedApps } from '@/data/methods';

/** Slow, endless strip with every listed app's logo. Pauses on hover. */
export function LogoMarquee({ label, locale }: { label: string; locale: string }) {
  const apps = categories.flatMap((c) => listedApps(c.apps));
  const row = (hidden: boolean) =>
    apps.map((app) => (
      <a
        key={`${hidden ? 'b' : 'a'}-${app.slug}`}
        href={`/${locale}/blog?q=${encodeURIComponent(app.name)}&slug=${encodeURIComponent(app.slug)}`}
        aria-label={hidden ? undefined : app.name}
        tabIndex={hidden ? -1 : undefined}
        className="shrink-0 rounded-2xl bg-white/80 dark:bg-gray-900/70 border border-gray-100 dark:border-gray-800 p-2 shadow-sm
          hover:border-emerald-300 dark:hover:border-emerald-700 hover:-translate-y-0.5 transition-all"
      >
        <AppLogo domain={app.domain} iconUrl={app.iconUrl} name={app.name} size={40} />
      </a>
    ));

  return (
    <div className="marquee-pause w-full">
      <p className="text-center text-xs font-medium tracking-widest uppercase text-gray-400 dark:text-gray-500 mb-4">
        {label}
      </p>
      <div className="overflow-hidden py-2 -my-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max gap-4 pr-4">
          {row(false)}
          <div aria-hidden className="contents">{row(true)}</div>
        </div>
      </div>
    </div>
  );
}
