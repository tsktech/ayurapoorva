// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { rm } from 'node:fs/promises';

/**
 * Keep the per-folder CLAUDE.md routing docs out of the published site.
 *
 * Two ways they leak, both confirmed by inspecting dist/:
 *   1. src/pages/CLAUDE.md  -> Astro routes any .md in src/pages, so it built
 *                              a real page at /CLAUDE/
 *   2. public/CLAUDE.md     -> everything in public/ is copied verbatim, so it
 *                              landed at /CLAUDE.md
 *
 * Renaming them to _CLAUDE.md would fix routing but breaks the whole point of
 * the file — Claude Code picks up a folder's docs by that exact name. So they
 * keep their names and get removed from the build output instead.
 */
/** @returns {import('astro').AstroIntegration} */
function stripInternalDocs() {
  return {
    name: 'strip-internal-docs',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        for (const target of ['CLAUDE', 'CLAUDE.md']) {
          await rm(new URL(target, dir), { recursive: true, force: true });
        }
        logger.info('removed internal CLAUDE docs from dist/');
      },
    },
  };
}

// DEPLOY-CRITICAL. Read CLAUDE.md "Deploy" before changing either line below.
//
// NOW  — preview on GitHub Pages project page:
//        https://tsktech.github.io/ayurapoorva/
// LATER — going live on the real domain:
//        1. site: 'https://ayurapoorva.com'
//        2. DELETE the `base` line (do not set it to '/')
//        3. create public/CNAME containing: ayurapoorva.com
//
// Every internal link must go through `url()` in src/lib/url.ts.
// A hardcoded href="/about/" resolves to the wrong place under `base`.

export default defineConfig({
  site: 'https://tsktech.github.io',
  base: '/ayurapoorva',
  trailingSlash: 'always',
  integrations: [
    // Exclude anything that must not be advertised to search engines.
    // /CLAUDE/ matters: @astrojs/sitemap runs its astro:build:done hook BEFORE
    // stripInternalDocs() deletes that directory, so without this filter the
    // sitemap lists a URL that 404s and points Google at the internal docs.
    // Filtering here is safer than depending on integration order.
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/CLAUDE'),
    }),
    stripInternalDocs(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
