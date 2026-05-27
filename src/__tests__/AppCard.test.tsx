import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { AppCard } from '@/components/AppCard';

const messages = {
  apps: {
    attapoll: { description: 'App de encuestas sencilla.', bonus: '$0.50 gratis.' },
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
  period: {
    month: '/mes',
    hour: '/h',
    session: '/sesión',
  },
};

const defaultProps = {
  name: 'Attapoll',
  domain: 'attapoll.com',
  url: 'https://attapoll.com',
  descriptionKey: 'apps.attapoll.description',
  tagKeys: [] as string[],
  stars: 5,
  earningsRange: '$30–$90',
  periodKey: 'month' as const,
  bonusKey: 'apps.attapoll.bonus',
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
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders translated tags', () => {
    render(
      <Wrapper>
        <AppCard {...defaultProps} tagKeys={['tags.free', 'tags.paypal']} />
      </Wrapper>
    );
    expect(screen.getByText('Gratis')).toBeInTheDocument();
    expect(screen.getByText('PayPal')).toBeInTheDocument();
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
