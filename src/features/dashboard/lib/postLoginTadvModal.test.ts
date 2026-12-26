import { beforeEach, describe, expect, it } from "vitest"
import {
  clearPostLoginTadvModalPending,
  consumePostLoginTadvModalPending,
  hasPendingPostLoginTadvModal,
  markPostLoginTadvModalPending,
} from "./postLoginTadvModal"

describe("postLoginTadvModal", () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  it("is not pending by default (e.g. direct visit or F5)", () => {
    expect(hasPendingPostLoginTadvModal()).toBe(false)
    expect(consumePostLoginTadvModalPending()).toBe(false)
  })

  it("consumes the pending flag only once after login", () => {
    markPostLoginTadvModalPending()
    expect(hasPendingPostLoginTadvModal()).toBe(true)

    expect(consumePostLoginTadvModalPending()).toBe(true)
    // Subsequent reload / F5 should not show the modal again
    expect(hasPendingPostLoginTadvModal()).toBe(false)
    expect(consumePostLoginTadvModalPending()).toBe(false)
  })

  it("can be marked again on a new login and cleared on sign out", () => {
    markPostLoginTadvModalPending()
    clearPostLoginTadvModalPending()
    expect(hasPendingPostLoginTadvModal()).toBe(false)

    markPostLoginTadvModalPending()
    expect(consumePostLoginTadvModalPending()).toBe(true)
  })
})
