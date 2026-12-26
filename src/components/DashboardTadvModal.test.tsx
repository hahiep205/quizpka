// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { DashboardTadvModal } from "./DashboardTadvModal"

afterEach(cleanup)

describe("DashboardTadvModal", () => {
  it("renders TADV content and link when open in Vietnamese", () => {
    const onClose = vi.fn()
    render(<DashboardTadvModal open lang="vi" onClose={onClose} />)

    expect(screen.getByRole("dialog")).toBeTruthy()
    expect(screen.getByText("Lộ trình ôn tập Tiếng Anh đầu vào - Đại học Phenikaa")).toBeTruthy()
    expect(screen.getByText("Học theo từng Part, nắm lý thuyết trọng tâm và thi thử miễn phí đề mẫu của trường.")).toBeTruthy()

    const cta = screen.getByRole("link", { name: /Xem lộ trình/i })
    expect(cta.getAttribute("href")).toBe("https://quizpka.online/tadv")

    fireEvent.click(screen.getByRole("button", { name: "Để sau" }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it("supports English copy and closes on Escape", () => {
    const onClose = vi.fn()
    render(<DashboardTadvModal open lang="en" onClose={onClose} />)

    expect(screen.getByText("Phenikaa English Placement Study Roadmap")).toBeTruthy()
    expect(screen.getByRole("link", { name: /View roadmap/i }).getAttribute("href")).toBe("https://quizpka.online/tadv")

    fireEvent.keyDown(window, { key: "Escape" })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it("does not render when closed initially", () => {
    render(<DashboardTadvModal open={false} lang="vi" onClose={vi.fn()} />)
    expect(screen.queryByRole("dialog")).toBeNull()
  })
})
