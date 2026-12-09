// Webseite tramimi.de (P-246). Solange die Domain noch nicht umgestellt ist,
// läuft die Vorschau unter einem Unterordner: BASE_PATH=/tramimi-webseite/ npm run build
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://tramimi.de',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
