export const DEVTOOLS_REDIRECT_URL = "https://youtu.be/dQw4w9WgXcQ?si=2L_PNiQFK-UBMCGS"

export const SECURITY_CONFIG = {
  enabled: true,
  scope: "global" as const,
  blockContextMenu: true,
  blockShortcuts: true,
  blockCopyDrag: false,
  redirectOnDevtools: true,
  productionDomain: "quizpka.online",
  /** Security restrictions apply everywhere EXCEPT local development hosts. */
  bypassHosts: ["localhost", "127.0.0.1", "[::1]", ""],
} as const

const PRODUCTION_HOST_RE = /^(?:[a-z0-9-]+\.)*quizpka\.online$/i

/** True on localhost/dev where developers need DevTools (never block there). */
export function isLocalSecurityBypass(hostname: string = window.location.hostname): boolean {
  return (SECURITY_CONFIG.bypassHosts as readonly string[]).includes(hostname)
}

/**
 * True only on production quizpka.online and its subdomains
 * (e.g. quizpka.online, www.quizpka.online, toeic.quizpka.online, tadv.quizpka.online).
 * Never matches localhost, Vercel previews, or lookalike domains.
 */
export function isProductionQuizpkaHost(hostname: string = window.location.hostname): boolean {
  const normalized = hostname.trim().toLowerCase()
  if (!normalized) return false
  return PRODUCTION_HOST_RE.test(normalized)
}
