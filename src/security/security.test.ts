import { afterEach, describe, expect, it, vi } from "vitest"
import { initBlockAll, isBlockedShortcut, isDevtoolsShortcut, isSaveShortcut } from "@/security/blockAll"
import { DEVTOOLS_REDIRECT_URL, isLocalSecurityBypass, isProductionQuizpkaHost } from "@/security/config"
import {
  initDevtoolsDetector,
  resetDevtoolsRedirectStateForTests,
  triggerDevtoolsRedirect,
} from "@/security/devtoolsRedirect"

function keyEvent(init: Partial<KeyboardEvent>): KeyboardEvent {
  return { key: "", ctrlKey: false, shiftKey: false, altKey: false, metaKey: false, ...init } as KeyboardEvent
}

afterEach(() => {
  resetDevtoolsRedirectStateForTests()
  vi.useRealTimers()
})

describe("security environment gate", () => {
  it("bypasses localhost variants but not production hosts", () => {
    expect(isLocalSecurityBypass("localhost")).toBe(true)
    expect(isLocalSecurityBypass("127.0.0.1")).toBe(true)
    expect(isLocalSecurityBypass("[::1]")).toBe(true)
    expect(isLocalSecurityBypass("")).toBe(true)
    expect(isLocalSecurityBypass("quizpka.online")).toBe(false)
    expect(isLocalSecurityBypass("www.quizpka.online")).toBe(false)
  })

  it("matches only production quizpka.online and its subdomains", () => {
    expect(isProductionQuizpkaHost("quizpka.online")).toBe(true)
    expect(isProductionQuizpkaHost("QUIZPKA.ONLINE")).toBe(true)
    expect(isProductionQuizpkaHost("www.quizpka.online")).toBe(true)
    expect(isProductionQuizpkaHost("toeic.quizpka.online")).toBe(true)
    expect(isProductionQuizpkaHost("tadv.quizpka.online")).toBe(true)
    expect(isProductionQuizpkaHost("a.b.quizpka.online")).toBe(true)

    expect(isProductionQuizpkaHost("localhost")).toBe(false)
    expect(isProductionQuizpkaHost("127.0.0.1")).toBe(false)
    expect(isProductionQuizpkaHost("[::1]")).toBe(false)
    expect(isProductionQuizpkaHost("")).toBe(false)
    expect(isProductionQuizpkaHost("quizpka.vercel.app")).toBe(false)
    expect(isProductionQuizpkaHost("evilquizpka.online")).toBe(false)
    expect(isProductionQuizpkaHost("quizpka.online.evil.com")).toBe(false)
  })
})

describe("blocked shortcuts (production only)", () => {
  it("classifies F12, DevTools chords, and View Source as DevTools shortcuts", () => {
    expect(isDevtoolsShortcut(keyEvent({ key: "F12" }))).toBe("F12")
    expect(isDevtoolsShortcut(keyEvent({ key: "I", ctrlKey: true, shiftKey: true }))).toBe("ctrl+shift+i")
    expect(isDevtoolsShortcut(keyEvent({ key: "j", ctrlKey: true, shiftKey: true }))).toBe("ctrl+shift+j")
    expect(isDevtoolsShortcut(keyEvent({ key: "c", ctrlKey: true, shiftKey: true }))).toBe("ctrl+shift+c")
    expect(isDevtoolsShortcut(keyEvent({ key: "k", ctrlKey: true, shiftKey: true }))).toBe("ctrl+shift+k")
    expect(isDevtoolsShortcut(keyEvent({ key: "e", ctrlKey: true, shiftKey: true }))).toBe("ctrl+shift+e")
    expect(isDevtoolsShortcut(keyEvent({ key: "i", metaKey: true, altKey: true }))).toBe("meta+alt+i")
    expect(isDevtoolsShortcut(keyEvent({ key: "u", ctrlKey: true }))).toBe("view-source")
    expect(isDevtoolsShortcut(keyEvent({ key: "u", metaKey: true }))).toBe("view-source")
  })

  it("classifies Ctrl+S / Cmd+S as save-only (blocked silently, not DevTools)", () => {
    expect(isSaveShortcut(keyEvent({ key: "s", ctrlKey: true }))).toBe(true)
    expect(isSaveShortcut(keyEvent({ key: "S", metaKey: true }))).toBe(true)
    expect(isDevtoolsShortcut(keyEvent({ key: "s", ctrlKey: true }))).toBeNull()
    expect(isBlockedShortcut(keyEvent({ key: "s", ctrlKey: true }))).toBe(true)
  })

  it("does not block plain keys or partial chords", () => {
    expect(isBlockedShortcut(keyEvent({ key: "I" }))).toBe(false)
    expect(isBlockedShortcut(keyEvent({ key: "i", ctrlKey: true }))).toBe(false)
    expect(isBlockedShortcut(keyEvent({ key: "F5" }))).toBe(false)
  })

  it("triggers redirect callback on F12 but only blocks silently on Ctrl+S and contextmenu", () => {
    const onDevtoolsShortcut = vi.fn()
    const cleanup = initBlockAll({ onDevtoolsShortcut })
    try {
      const saveEv = new KeyboardEvent("keydown", { key: "s", ctrlKey: true, cancelable: true })
      document.dispatchEvent(saveEv)
      expect(saveEv.defaultPrevented).toBe(true)
      expect(onDevtoolsShortcut).not.toHaveBeenCalled()

      const ctxEv = new MouseEvent("contextmenu", { cancelable: true })
      document.dispatchEvent(ctxEv)
      expect(ctxEv.defaultPrevented).toBe(true)
      expect(onDevtoolsShortcut).not.toHaveBeenCalled()

      const f12Ev = new KeyboardEvent("keydown", { key: "F12", cancelable: true })
      document.dispatchEvent(f12Ev)
      expect(f12Ev.defaultPrevented).toBe(true)
      expect(onDevtoolsShortcut).toHaveBeenCalledWith("F12")
    } finally {
      cleanup()
    }
  })
})

describe("devtools redirect & detector", () => {
  it("redirects once to the target YouTube URL and hides the document", () => {
    const replaceUrl = vi.fn()
    const hideDocument = vi.fn()

    expect(triggerDevtoolsRedirect("F12", { replaceUrl, hideDocument })).toBe(true)
    expect(hideDocument).toHaveBeenCalledTimes(1)
    expect(replaceUrl).toHaveBeenCalledTimes(1)
    expect(replaceUrl).toHaveBeenCalledWith(DEVTOOLS_REDIRECT_URL)

    // Subsequent calls in the same page load are ignored.
    expect(triggerDevtoolsRedirect("debugger-timing", { replaceUrl, hideDocument })).toBe(false)
    expect(replaceUrl).toHaveBeenCalledTimes(1)
  })

  it("detects DevTools on a single hard debugger pause (>= 250ms)", () => {
    vi.useFakeTimers()
    const onDetect = vi.fn()
    const cleanup = initDevtoolsDetector({
      onDetect,
      intervalMs: 500,
      enableConsoleProbe: false,
      probeDebugger: () => 300,
      isHidden: () => false,
    })

    vi.advanceTimersByTime(500)
    expect(onDetect).toHaveBeenCalledTimes(1)
    expect(onDetect).toHaveBeenCalledWith("debugger-timing")

    // Stops polling after detection.
    vi.advanceTimersByTime(2000)
    expect(onDetect).toHaveBeenCalledTimes(1)
    cleanup()
  })

  it("requires 2 consecutive soft hits (>= 100ms) and ignores isolated spikes", () => {
    vi.useFakeTimers()
    const onDetect = vi.fn()
    const samples = [120, 10, 130, 140]
    let i = 0
    const cleanup = initDevtoolsDetector({
      onDetect,
      intervalMs: 500,
      enableConsoleProbe: false,
      probeDebugger: () => samples[i++] ?? 5,
      isHidden: () => false,
    })

    vi.advanceTimersByTime(500) // 120 -> 1 soft hit
    expect(onDetect).not.toHaveBeenCalled()
    vi.advanceTimersByTime(500) // 10 -> reset
    expect(onDetect).not.toHaveBeenCalled()
    vi.advanceTimersByTime(500) // 130 -> 1 soft hit
    expect(onDetect).not.toHaveBeenCalled()
    vi.advanceTimersByTime(500) // 140 -> 2 consecutive soft hits -> trigger
    expect(onDetect).toHaveBeenCalledTimes(1)
    cleanup()
  })

  it("never triggers while the tab is hidden", () => {
    vi.useFakeTimers()
    const onDetect = vi.fn()
    const cleanup = initDevtoolsDetector({
      onDetect,
      intervalMs: 500,
      enableConsoleProbe: false,
      probeDebugger: () => 400,
      isHidden: () => true,
    })

    vi.advanceTimersByTime(2500)
    expect(onDetect).not.toHaveBeenCalled()
    cleanup()
  })
})
