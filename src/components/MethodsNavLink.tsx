import Link from 'next/link';
import { navButtonClass } from './navButtonStyles';

/** Botón del header que lleva directo a la sección de métodos de la home (`#methods`). */
export function MethodsNavLink({ locale }: { locale: string }) {
  return (
    <Link href={`/${locale}#methods`} className={navButtonClass(false)}>
      {locale === 'es' ? 'Métodos' : 'Methods'}
    </Link>
  );
}
