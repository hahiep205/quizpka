import { logActivityEvent } from "@/features/activity/lib/activityLog"
import { isDevtoolsShortcut } from "@/security/blockAll"

// Best-effort detection of devtools-open *attempts* (hotkeys / right-click).
// This cannot prove devtools is actually open — browser UIs don't expose that —
// but every attempt is a meaningful integrity signal. Throttled to one row per
// user every 5 minutes so holding a key can't flood the activity log.
const THROTTLE_KEY = "quizpka-devtools-attempt-at"
const THROTTLE_MS = 5 * 60 * 1000

function throttled(): boolean {
  try {
    const last = Number(sessionStorage.getItem(THROTTLE_KEY) ?? 0)
    if (Date.now() - last < THROTTLE_MS) return true
    sessionStorage.setItem(THROTTLE_KEY, String(Date.now()))
    return false
  } catch {
    return false
  }
}

export type DevtoolsWatchOptions = {
  /** Skip keydown listener when another handler (e.g. production redirect) already logs it. */
  skipKeydown?: boolean
}

export function initDevtoolsWatch(userId: string | undefined, options: DevtoolsWatchOptions = {}) {
  if (!userId) return () => {}
  const onKeyDown = (e: KeyboardEvent) => {
    const combo = isDevtoolsShortcut(e)
    if (!combo || throttled()) return
    logActivityEvent(userId, "devtools_attempt", { combo })
  }
  const onContextMenu = () => {
    if (throttled()) return
    logActivityEvent(userId, "devtools_attempt", { combo: "contextmenu" })
  }
  if (!options.skipKeydown) {
    document.addEventListener("keydown", onKeyDown, true)
  }
  document.addEventListener("contextmenu", onContextMenu)
  return () => {
    if (!options.skipKeydown) {
      document.removeEventListener("keydown", onKeyDown, true)
    }
    document.removeEventListener("contextmenu", onContextMenu)
  }
}
