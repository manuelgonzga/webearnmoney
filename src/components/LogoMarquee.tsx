import { AppLogo } from './AppLogo';
import { categories } from '@/data/methods';

/** Slow, endless strip with every listed app's logo. Pauses on hover. */
export function LogoMarquee({ label }: { label: string }) {
  const apps = categories.flatMap((c) => c.apps);
  const row = (hidden: boolean) =>
    apps.map((app) => (
      <div
        key={`${hidden ? 'b' : 'a'}-${app.slug}`}
        aria-hidden={hidden || undefined}
        className="shrink-0 rounded-2xl bg-white/80 dark:bg-gray-900/70 border border-gray-100 dark:border-gray-800 p-2 shadow-sm"
      >
        <AppLogo domain={app.domain} iconUrl={app.iconUrl} name={app.name} size={40} />
      </div>
    ));

  return (
    <div className="marquee-pause w-full">
      <p className="text-center text-xs font-medium tracking-widest uppercase text-gray-400 dark:text-gray-500 mb-4">
        {label}
      </p>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max gap-4 pr-4">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
