import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Tarjeta social 1200×630 para Open Graph / Twitter. Se genera en el build
 * (las rutas son estáticas), así que no cuesta nada en tiempo de petición.
 */
export function renderOgImage({ title, kicker }: { title: string; kicker: string }) {
  // Títulos largos: bajamos el cuerpo para que quepan en 3-4 líneas.
  const fontSize = title.length > 90 ? 52 : title.length > 60 ? 60 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #022c22 0%, #064e3b 55%, #047857 100%)',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 30, fontWeight: 700, color: '#6ee7b7' }}>
          {kicker}
        </div>
        <div style={{ display: 'flex', fontSize, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1 }}>
          {title}
        </div>
        <div style={{ display: 'flex', fontSize: 32, fontWeight: 700, color: '#fcd34d' }}>
          Gami · ExtraEarnings — extraearnings.co
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
