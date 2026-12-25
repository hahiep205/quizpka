import { useEffect, useRef } from "react"
import { useAuth } from "@/auth/AuthProvider"
import { isLocalSecurityBypass, isProductionQuizpkaHost, SECURITY_CONFIG } from "@/security/config"
import { initBlockAll } from "@/security/blockAll"
import { initDevtoolsDetector, triggerDevtoolsRedirect } from "@/security/devtoolsRedirect"
import { initDevtoolsWatch } from "@/security/devtoolsWatch"

export function useGlobalSecurity() {
  const { user } = useAuth()
  const userIdRef = useRef<string | undefined>(user?.id)
  useEffect(() => {
    userIdRef.current = user?.id
  }, [user?.id])

  useEffect(() => {
    // Never restrict local development: developers need DevTools, and the
    // devtools-attempt log would otherwise flood with our own keystrokes.
    if (isLocalSecurityBypass()) return
    if (!SECURITY_CONFIG.enabled) return

    const shouldRedirect = SECURITY_CONFIG.redirectOnDevtools && isProductionQuizpkaHost()
    const cleanups: Array<() => void> = []

    if (SECURITY_CONFIG.blockContextMenu || SECURITY_CONFIG.blockShortcuts || SECURITY_CONFIG.blockCopyDrag) {
      cleanups.push(
        initBlockAll({
          onDevtoolsShortcut: shouldRedirect
            ? (combo) => triggerDevtoolsRedirect(combo, { userId: userIdRef.current })
            : undefined,
        }),
      )
    }

    if (shouldRedirect) {
      cleanups.push(
        initDevtoolsDetector({
          onDetect: (reason) => triggerDevtoolsRedirect(reason, { userId: userIdRef.current }),
        }),
      )
    }

    return () => {
      for (const cleanup of cleanups) cleanup()
    }
  }, [])

  useEffect(() => {
    if (isLocalSecurityBypass()) return
    const shouldRedirect = SECURITY_CONFIG.redirectOnDevtools && isProductionQuizpkaHost()
    return initDevtoolsWatch(user?.id, { skipKeydown: shouldRedirect })
  }, [user?.id])
}
