/**
 * Base-aware URL helper.
 *
 * The site builds under a `base` path right now (`/ayurapoorva`), so a
 * hardcoded href="/about/" points at the wrong place and 404s once deployed.
 * Every internal link and every asset path in `public/` must go through here.
 *
 * When the site moves to the real domain, `base` is deleted from
 * astro.config.mjs and this keeps working unchanged.
 *
 *   url('/about/')       -> '/ayurapoorva/about/'   (now)
 *                        -> '/about/'               (after go-live)
 *   url('/')             -> '/ayurapoorva/'
 *   url('/favicon.svg')  -> '/ayurapoorva/favicon.svg'
 *
 * Images imported from `src/assets/` do NOT need this — Astro rewrites those.
 */

/** Astro gives BASE_URL with or without a trailing slash depending on config. Normalise it. */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function url(path: string): string {
  if (!path.startsWith('/')) {
    throw new Error(`url() needs a root-relative path starting with "/", got: ${path}`);
  }
  return `${BASE}${path}`;
}

/** True when `path` is the page currently being rendered. Used for nav aria-current. */
export function isCurrent(path: string, currentPathname: string): boolean {
  const target = url(path);
  const here = currentPathname.replace(/\/+$/, '') || '/';
  const there = target.replace(/\/+$/, '') || '/';
  return here === there;
}
