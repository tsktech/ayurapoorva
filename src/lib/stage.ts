/**
 * Is this the real site, or the preview?
 *
 * While `preview` is true the whole site is marked noindex and robots.txt
 * disallows everything.
 *
 * WHY: the site names a real doctor and currently carries placeholder copy she
 * has not seen or approved. It is fine for that to be reachable by anyone with
 * the link — that is the point of a preview — but it must not be indexed and
 * attached to her name in search results before she has agreed to it.
 *
 * Flip to false as part of going live. The full checklist is in CLAUDE.md
 * under "Deploy"; this is step one of it.
 */
export const IS_PREVIEW = true;
