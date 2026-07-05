import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { AppCard } from '@/components/AppCard';

const messages = {
  apps: {
    attapoll: { description: 'App de encuestas sencilla.', bonus: '$0.50 gratis.', monthlyEarnings: '$20-$40/mes' },
  },
  tags: {
    free: 'Gratis',
    paypal: 'PayPal',
  },
  ui: {
    showMore: 'Ver más',
    showLess: 'Ver menos',
    bonusTitle: '¡Bonus!',
    bonusPrefix: 'Obtienes: ',
    clickToAccess: 'Visitar sitio',
    starsTooltip: 'Rentabilidad estimada',
  },
};

const defaultProps = {
  name: 'Attapoll',
  domain: 'attapoll.com',
  url: 'https://attapoll.com',
  descriptionKey: 'apps.attapoll.description',
  tagKeys: [] as string[],
  bonusKey: 'apps.attapoll.bonus',
  publicRating: { score: 4.6, count: '344K', source: 'Google Play' },
  monthlyEarningsKey: 'apps.attapoll.monthlyEarnings',
};

function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <NextIntlClientProvider locale="es" messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}

describe('AppCard', () => {
  it('renders the app name', () => {
    render(
      <Wrapper>
        <AppCard {...defaultProps} />
      </Wrapper>
    );
    expect(screen.getByText('Attapoll')).toBeInTheDocument();
  });

  it('renders a link to the app URL', () => {
    render(
      <Wrapper>
        <AppCard {...defaultProps} />
      </Wrapper>
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://attapoll.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer sponsored');
  });

  it('renders the translated description', () => {
    render(
      <Wrapper>
        <AppCard {...defaultProps} />
      </Wrapper>
    );
    expect(screen.getByText('App de encuestas sencilla.')).toBeInTheDocument();
  });
});
