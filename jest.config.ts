import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'jsdom',
  transform: {
    // next-intl v4 y use-intl se publican como ESM puro, así que sus .js también
    // tienen que pasar por ts-jest o el runtime de jest los lee como CommonJS y
    // revienta en el primer `export`.
    '^.+\\.[jt]sx?$': ['ts-jest', { tsconfig: { jsx: 'react-jsx', allowJs: true } }],
  },
  // Por defecto jest no transforma nada de node_modules; estos son la excepción,
  // por lo mismo (@formatjs e intl-messageformat entran como dependencias de
  // use-intl). La clase [/\\] es para que el patrón también case en Windows.
  transformIgnorePatterns: [
    'node_modules[/\\\\](?!(next-intl|use-intl|@formatjs|intl-messageformat)[/\\\\])',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
};

export default config;
