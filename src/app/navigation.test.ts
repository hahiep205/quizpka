import { describe, expect, it } from "vitest"
import { appRoutes, isAppPath } from "@/app/navigation"

describe("app navigation", () => {
  it("recognizes only declared application routes", () => {
    expect(isAppPath(appRoutes.home)).toBe(true)
    expect(isAppPath(appRoutes.dashboard)).toBe(true)
    expect(isAppPath(appRoutes.practice)).toBe(true)
    expect(isAppPath(appRoutes.practiceV2)).toBe(true)
    expect(isAppPath(appRoutes.result)).toBe(true)
    expect(isAppPath(appRoutes.resultV2)).toBe(true)
    expect(isAppPath(appRoutes.tadv)).toBe(true)
    expect(isAppPath("/start")).toBe(false)
    expect(isAppPath("/start/roadmap")).toBe(false)
    expect(isAppPath("/start/review")).toBe(false)
    expect(isAppPath(appRoutes.tadv)).toBe(true)
    expect(isAppPath(appRoutes.tadvRoadmap)).toBe(true)
    expect(isAppPath(appRoutes.tadvTests)).toBe(true)
    expect(isAppPath(appRoutes.tadvHistory)).toBe(true)
    expect(isAppPath("/tadv/settings")).toBe(false)
    expect(isAppPath("/missing")).toBe(false)
  })
})
