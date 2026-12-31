// Configuración general del sitio: dominio, fuentes, Tailwind y mapa del sitio.
import { defineConfig, fontProviders } from 'astro/config';
import { loadEnv } from 'vite';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// El dominio se lee de .env (SITIO_URL). De él salen la URL canónica, el sitemap y Open Graph.
const { SITIO_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
if (!SITIO_URL) {
  console.warn('[seo] Falta SITIO_URL en .env: se usará https://example.com como dominio provisional.');
}

/** Todas las fuentes se descargan al compilar y se sirven desde el propio sitio. */
const fuente = (name, cssVariable, weights, fallbacks) => ({
  provider: fontProviders.fontsource(),
  name,
  cssVariable,
  weights,
  styles: ['normal'],
  subsets: ['latin'],
  fallbacks,
});

export default defineConfig({
  site: SITIO_URL || 'https://example.com',
  integrations: [sitemap()],
  fonts: [
    fuente('Passion One', '--fuente-titular', [900], ['Impact', 'sans-serif']),
    fuente('Barlow Condensed', '--fuente-condensada', [800], ['Arial Narrow', 'sans-serif']),
    fuente('Geist', '--fuente-texto', [400, 500, 600, 700], ['system-ui', 'sans-serif']),
    fuente('Geist Mono', '--fuente-codigo', [400], ['ui-monospace', 'monospace']),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Navegadores mínimos: con esto el difuminado del menú también funciona en iPhone con iOS 16 y 17.
    build: { cssTarget: ['safari16.4', 'chrome111', 'firefox128'] },
  },
});
