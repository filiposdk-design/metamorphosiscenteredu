import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Where the site is served from.
 * - GitHub Pages project site: SITE_BASE=/metamorphosiscenteredu (set in .github/workflows/deploy.yml)
 * - Own domain (metamorphosiscenteredu.gr) or local dev: leave SITE_BASE unset → '/'
 */
const base = (process.env.SITE_BASE ?? '').replace(/\/+$/, '');
const site = process.env.SITE_URL ?? 'https://metamorphosiscenteredu.gr';

/**
 * Pages and data use root-relative links ("/programmata/…", "/images/…").
 * When the site lives under a sub-path, prefix them in the built HTML so every link and image resolves.
 */
const prefixRootLinks = () => ({
  name: 'prefix-root-links',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (!base) return;
      const root = fileURLToPath(dir);
      const attr = new RegExp(`(\\s(?:href|src|action|poster|content|data-src))="/(?!/|${base.slice(1)}/)`, 'g');
      const walk = async (d) => {
        for (const entry of await fs.readdir(d, { withFileTypes: true })) {
          const file = path.join(d, entry.name);
          if (entry.isDirectory()) await walk(file);
          else if (entry.name.endsWith('.html')) {
            const html = await fs.readFile(file, 'utf8');
            await fs.writeFile(file, html.replace(attr, `$1="${base}/`));
          }
        }
      };
      await walk(root);
    },
  },
});

export default defineConfig({
  site,
  base: base || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [prefixRootLinks()],
  vite: { plugins: [tailwindcss()] },
});
