import { logActivityEvent } from "@/features/activity/lib/activityLog"
import { DEVTOOLS_REDIRECT_URL } from "@/security/config"

export type RedirectOptions = {
  userId?: string
  redirectUrl?: string
  replaceUrl?: (url: string) => void
  hideDocument?: () => void
}

export type WorkerLike = {
  onmessage: ((event: MessageEvent) => void) | null
  onerror: ((event: ErrorEvent) => void) | null
  postMessage: (message: unknown) => void
  terminate: () => void
}

export type DevtoolsDetectorOptions = {
  onDetect: (reason: string) => void
  intervalMs?: number
  workerTimeoutMs?: number
  maxWakeDriftMs?: number
  resizeGapThresholdPx?: number
  enableConsoleProbe?: boolean
  enableResizeProbe?: boolean
  enableWorkerProbe?: boolean
  createWorker?: () => WorkerLike | null
  isHidden?: () => boolean
  isTouchDevice?: () => boolean
  now?: () => number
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

const WORKER_SCRIPT = [
  "self.postMessage('ready');",
  "self.onmessage = function (e) {",
  "  debugger;",
  "  self.postMessage(e.data);",
  "};",
].join("\n")

function defaultCreateWorker(): { worker: WorkerLike; revoke: () => void } | null {
  if (typeof Worker === "undefined" || typeof Blob === "undefined" || typeof URL === "undefined") {
    return null
  }
  if (typeof URL.createObjectURL !== "function") return null
  try {
    const blob = new Blob([WORKER_SCRIPT], { type: "application/javascript" })
    const url = URL.createObjectURL(blob)
    const worker = new Worker(url)
    return {
      worker,
      revoke: () => {
        try {
          URL.revokeObjectURL(url)
        } catch {
          // noop
        }
      },
    }
  } catch {
    return null
  }
}

function defaultIsTouchDevice(): boolean {
  try {
    return typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(pointer: coarse)").matches
      : false
  } catch {
    return false
  }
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
 * Detects an open DevTools panel (docked, undocked, opened via menu, or pre-opened)
 * WITHOUT ever pausing the main thread, so redirect executes immediately:
 *
 * 1. Instant docked resize delta: detects a sudden drop in innerWidth/innerHeight
 *    while outerWidth/outerHeight and devicePixelRatio remain unchanged.
 * 2. Off-thread Web Worker `debugger` heartbeat: DevTools pauses only the Worker
 *    thread; the main thread notices the missed heartbeat within ~350ms, terminates
 *    the Worker, and immediately redirects (no "click Resume" needed).
 * 3. Console getter probe: catches Console inspection even if breakpoints are disabled.
 */
export function initDevtoolsDetector(options: DevtoolsDetectorOptions): () => void {
  const intervalMs = options.intervalMs ?? 400
  const workerTimeoutMs = options.workerTimeoutMs ?? 350
  const maxWakeDriftMs = options.maxWakeDriftMs ?? 2500
  const resizeGapThresholdPx = options.resizeGapThresholdPx ?? 150
  const enableConsoleProbe = options.enableConsoleProbe ?? true
  const enableResizeProbe = options.enableResizeProbe ?? true
  const enableWorkerProbe = options.enableWorkerProbe ?? true
  const isHidden = options.isHidden ?? (() => typeof document !== "undefined" && document.hidden)
  const isTouchDevice = options.isTouchDevice ?? defaultIsTouchDevice
  const now = options.now ?? (() => Date.now())

  let stopped = false
  let worker: WorkerLike | null = null
  let revokeWorkerUrl: (() => void) | null = null
  let workerReady = false
  let awaitingSeq: number | null = null
  let sentAt = 0
  let nextSeq = 1
  let pongTimer: number | undefined
  let pollTimer: number | undefined

  const clearPongTimer = () => {
    if (pongTimer !== undefined) {
      window.clearTimeout(pongTimer)
      pongTimer = undefined
    }
    awaitingSeq = null
  }

  const teardownWorker = () => {
    clearPongTimer()
    if (worker) {
      try {
        worker.onmessage = null
        worker.onerror = null
        worker.terminate()
      } catch {
        // noop
      }
      worker = null
    }
    if (revokeWorkerUrl) {
      revokeWorkerUrl()
      revokeWorkerUrl = null
    }
    workerReady = false
  }

  // Resize delta baseline (tracks sudden Docked DevTools opening without false
  // positives from pre-existing browser sidebars or page zoom).
  let lastOuterW = typeof window !== "undefined" ? window.outerWidth : 0
  let lastOuterH = typeof window !== "undefined" ? window.outerHeight : 0
  let lastGapW = typeof window !== "undefined" ? Math.max(0, window.outerWidth - window.innerWidth) : 0
  let lastGapH = typeof window !== "undefined" ? Math.max(0, window.outerHeight - window.innerHeight) : 0
  let lastDpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1

  const onResize = () => {
    if (stopped || isHidden() || isTouchDevice()) return
    const outerW = window.outerWidth
    const outerH = window.outerHeight
    const innerW = window.innerWidth
    const innerH = window.innerHeight
    const dpr = window.devicePixelRatio || 1

    // Ignore browser zoom changes (Ctrl +/-).
    if (Math.abs(dpr - lastDpr) > 0.01) {
      lastOuterW = outerW
      lastOuterH = outerH
      lastGapW = Math.max(0, outerW - innerW)
      lastGapH = Math.max(0, outerH - innerH)
      lastDpr = dpr
      return
    }

    const gapW = Math.max(0, outerW - innerW)
    const gapH = Math.max(0, outerH - innerH)
    const outerUnchanged =
      Math.abs(outerW - lastOuterW) <= 20 && Math.abs(outerH - lastOuterH) <= 20
    const gapJumped =
      gapW - lastGapW >= resizeGapThresholdPx || gapH - lastGapH >= resizeGapThresholdPx

    lastOuterW = outerW
    lastOuterH = outerH
    lastGapW = gapW
    lastGapH = gapH
    lastDpr = dpr

    if (outerUnchanged && gapJumped) {
      detectOnce("devtools-resize")
    }
  }

  const onVisibilityChange = () => {
    if (isHidden()) {
      clearPongTimer()
    }
  }

  const cleanupAll = () => {
    if (pollTimer !== undefined) {
      window.clearInterval(pollTimer)
      pollTimer = undefined
    }
    teardownWorker()
    if (enableResizeProbe && typeof window !== "undefined") {
      window.removeEventListener("resize", onResize)
    }
    if (typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }

  const detectOnce = (reason: string) => {
    if (stopped) return
    stopped = true
    cleanupAll()
    options.onDetect(reason)
  }

  if (enableResizeProbe && typeof window !== "undefined") {
    window.addEventListener("resize", onResize)
  }
  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", onVisibilityChange)
  }

  if (enableWorkerProbe) {
    if (options.createWorker) {
      worker = options.createWorker()
    } else {
      const created = defaultCreateWorker()
      if (created) {
        worker = created.worker
        revokeWorkerUrl = created.revoke
      }
    }

    if (worker) {
      worker.onmessage = (event: MessageEvent) => {
        if (stopped) return
        if (event.data === "ready") {
          workerReady = true
          // Trigger an immediate probe as soon as the Worker boots to catch
          // DevTools that was already open before navigation.
          pingWorker()
          return
        }
        if (awaitingSeq !== null && event.data === awaitingSeq) {
          clearPongTimer()
        }
      }
      worker.onerror = () => {
        teardownWorker()
      }
    }
  }

  const pingWorker = () => {
    if (stopped || !worker || !workerReady || isHidden() || awaitingSeq !== null) return
    const seq = nextSeq++
    awaitingSeq = seq
    sentAt = now()

    try {
      worker.postMessage(seq)
    } catch {
      teardownWorker()
      return
    }

    pongTimer = window.setTimeout(() => {
      if (stopped || awaitingSeq !== seq) return
      const waited = now() - sentAt
      if (isHidden() || waited >= maxWakeDriftMs) {
        // Tab was backgrounded or OS woke from sleep — ignore this tick.
        clearPongTimer()
        return
      }
      detectOnce("worker-debugger")
    }, workerTimeoutMs)
  }

  const tick = () => {
    if (stopped || isHidden()) {
      clearPongTimer()
      return
    }

    if (enableConsoleProbe && runConsoleGetterProbe()) {
      detectOnce("console-probe")
      return
    }

    pingWorker()
  }

  pollTimer = window.setInterval(tick, intervalMs)

  return () => {
    stopped = true
    cleanupAll()
  }
}
