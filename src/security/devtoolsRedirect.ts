import { logActivityEvent } from "@/features/activity/lib/activityLog"
import { DEVTOOLS_REDIRECT_URL } from "@/security/config"

export type RedirectOptions = {
  userId?: string
  redirectUrl?: string
  replaceUrl?: (url: string) => void
  hideDocument?: () => void
}

export type DevtoolsDetectorOptions = {
  onDetect: (reason: string) => void
  intervalMs?: number
  singleHitMs?: number
  softHitMs?: number
  requiredSoftHits?: number
  enableConsoleProbe?: boolean
  probeDebugger?: () => number
  isHidden?: () => boolean
}

let hasRedirected = false

function defaultReplaceUrl(url: string): void {
  try {
    if (window.top && window.top !== window) {
      window.top.location.replace(url)
      return
    }
  } catch {
    // Cross-origin top frame; fall back to current window.
  }
  window.location.replace(url)
}

function defaultHideDocument(): void {
  try {
    if (document.documentElement) {
      document.documentElement.style.visibility = "hidden"
    }
  } catch {
    // noop
  }
}

/**
 * Redirects the current tab (or top frame) to the configured URL once.
 * Returns true if this call triggered the redirect, false if already triggered.
 */
export function triggerDevtoolsRedirect(reason: string, options: RedirectOptions = {}): boolean {
  if (hasRedirected) return false
  hasRedirected = true

  if (options.userId) {
    logActivityEvent(options.userId, "devtools_attempt", { combo: reason })
  }

  const hideDocument = options.hideDocument ?? defaultHideDocument
  const replaceUrl = options.replaceUrl ?? defaultReplaceUrl
  hideDocument()
  replaceUrl(options.redirectUrl ?? DEVTOOLS_REDIRECT_URL)
  return true
}

/** Test-only helper to reset the one-shot redirect guard between test cases. */
export function resetDevtoolsRedirectStateForTests(): void {
  hasRedirected = false
}

function defaultDebuggerProbe(): number {
  const start = performance.now()
  // Invoking debugger via Function avoids static bundler stripping while pausing
  // synchronously whenever DevTools is attached with breakpoints active.
  ;(Function("debugger") as () => void)()
  return performance.now() - start
}

function runConsoleGetterProbe(): boolean {
  if (typeof Image === "undefined" || typeof console === "undefined") return false
  let triggered = false
  try {
    const probe = new Image()
    Object.defineProperty(probe, "id", {
      get() {
        triggered = true
        return ""
      },
    })
    console.debug(probe)
  } catch {
    return false
  }
  return triggered
}

/**
 * Periodically checks for an open DevTools panel (docked or undocked) using
 * low-false-positive probes:
 * 1. Synchronous `debugger` timing (pauses when DevTools is attached).
 * 2. Console object property getter probe (triggers when Console inspects output).
 *
 * Automatically pauses while the tab is hidden to avoid background timer throttling
 * false positives.
 */
export function initDevtoolsDetector(options: DevtoolsDetectorOptions): () => void {
  const intervalMs = options.intervalMs ?? 1000
  const singleHitMs = options.singleHitMs ?? 250
  const softHitMs = options.softHitMs ?? 100
  const requiredSoftHits = options.requiredSoftHits ?? 2
  const enableConsoleProbe = options.enableConsoleProbe ?? true
  const probeDebugger = options.probeDebugger ?? defaultDebuggerProbe
  const isHidden = options.isHidden ?? (() => typeof document !== "undefined" && document.hidden)

  let stopped = false
  let consecutiveSoftHits = 0

  const detectOnce = (reason: string) => {
    if (stopped) return
    stopped = true
    window.clearInterval(timer)
    options.onDetect(reason)
  }

  const tick = () => {
    if (stopped || isHidden()) {
      consecutiveSoftHits = 0
      return
    }

    if (enableConsoleProbe && runConsoleGetterProbe()) {
      detectOnce("console-probe")
      return
    }

    let elapsed = 0
    try {
      elapsed = probeDebugger()
    } catch {
      return
    }

    // Re-check visibility after synchronous probe in case the OS slept mid-tick.
    if (isHidden()) {
      consecutiveSoftHits = 0
      return
    }

    if (elapsed >= singleHitMs) {
      detectOnce("debugger-timing")
      return
    }

    if (elapsed >= softHitMs) {
      consecutiveSoftHits += 1
      if (consecutiveSoftHits >= requiredSoftHits) {
        detectOnce("debugger-timing")
      }
    } else {
      consecutiveSoftHits = 0
    }
  }

  const timer = window.setInterval(tick, intervalMs)

  return () => {
    stopped = true
    window.clearInterval(timer)
  }
}
