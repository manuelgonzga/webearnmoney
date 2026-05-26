import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { AppCard } from '@/components/AppCard';

const messages = {
  apps: {
    attapoll: { description: 'App de encuestas sencilla.' },
  },
  tags: {
    free: 'Gratis',
    paypal: 'PayPal',
  },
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
        <AppCard
          name="Attapoll"
          domain="attapoll.com"
          url="https://attapoll.com"
          descriptionKey="apps.attapoll.description"
          tagKeys={['tags.free', 'tags.paypal']}
        />
      </Wrapper>
    );
    expect(screen.getByText('Attapoll')).toBeInTheDocument();
  });

  it('renders a link to the app URL', () => {
    render(
      <Wrapper>
        <AppCard
          name="Attapoll"
          domain="attapoll.com"
          url="https://attapoll.com"
          descriptionKey="apps.attapoll.description"
          tagKeys={['tags.free']}
        />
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
        <AppCard
          name="Attapoll"
          domain="attapoll.com"
          url="https://attapoll.com"
          descriptionKey="apps.attapoll.description"
          tagKeys={['tags.free', 'tags.paypal']}
        />
      </Wrapper>
    );
    expect(screen.getByText('Gratis')).toBeInTheDocument();
    expect(screen.getByText('PayPal')).toBeInTheDocument();
  });

  it('renders the translated description', () => {
    render(
      <Wrapper>
        <AppCard
          name="Attapoll"
          domain="attapoll.com"
          url="https://attapoll.com"
          descriptionKey="apps.attapoll.description"
          tagKeys={[]}
        />
      </Wrapper>
    );
    expect(screen.getByText('App de encuestas sencilla.')).toBeInTheDocument();
  });
});
