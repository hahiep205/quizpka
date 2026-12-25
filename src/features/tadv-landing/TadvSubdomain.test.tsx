// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import { appRoutes, isTadvSubdomain, isToeicSubdomain, navigate } from "@/app/navigation"
import { TadvSubdomainPage } from "@/pages/TadvSubdomainPage"
import { TadvGrowthCard } from "./TadvGrowthCard"
import { computeTadvXp } from "@/data/tadvFlashcards"
import { TadvDashboardPage } from "@/pages/TadvDashboardPage"
import {
  TADV_THEORY_LESSON_COUNT,
  readTadvCompletedStages,
  tadvExamParts,
  tadvHeroMiniQuestions,
  tadvRoadmapStages,
  tadvStudyPlan14Days,
  writeTadvCompletedStages,
} from "@/data/tadvRoadmap"
import { tadvStageLessons } from "@/data/tadvStageLessons"
import { TADV_SAMPLE_WALKTHROUGH } from "@/data/tadvSampleWalkthrough"
import practice1Bank from "@/data/tadvRoadmapBanks/practice1.json"
import practice2Bank from "@/data/tadvRoadmapBanks/practice2.json"
import sampleBank from "@/data/tadvRoadmapBanks/sample.json"
import {
  TADV_MERGED_TOPIC_IDS,
  TADV_THEORY_GROUPS,
  TADV_THEORY_TOPICS,
  resolveTadvTopicId,
} from "@/data/tadvTheoryHandbook"
import { PRACTICE_HISTORY_KEY, type PracticeHistoryItem } from "@/lib/practiceSession"

// --- Mocks (100% isolated — zero calls to production Supabase) ---
const mockAuthState = vi.hoisted(() => ({
  status: "authenticated" as const,
  user: {
    id: "test-tadv-user-1",
    email: "student@phenikaa.edu.vn",
    created_at: "2026-01-01T00:00:00.000Z",
    user_metadata: { full_name: "Nguyễn Văn A" },
  },
  profile: {
    id: "test-tadv-user-1",
    email: "student@phenikaa.edu.vn",
    display_name: "Nguyễn Văn A",
    avatar_url: null,
    role: "user" as "user" | "admin",
    status: "active" as const,
    welcome_completed: true,
    school_or_faculty: null,
    cohort: null,
    preferred_language: "vi" as const,
    sound_enabled: true,
    email_updates_enabled: true,
  },
  signOut: vi.fn().mockResolvedValue(undefined),
}))

const mockOwnedSet = vi.hoisted(() => ({ owned: new Set<string>() }))
const mockCheckout = vi.hoisted(() => vi.fn())
const mockLogActivity = vi.hoisted(() => vi.fn())
const mockLoadPaidBank = vi.hoisted(() => vi.fn())
const mockLoadRoadmapPart = vi.hoisted(() => vi.fn())

vi.mock("@/auth/AuthProvider", () => ({
  useAuth: () => mockAuthState,
}))

vi.mock("@/features/entitlements/useEntitlements", () => ({
  useEntitlements: () => ({ owned: mockOwnedSet.owned, loading: false, error: null }),
  markEntitlementOwned: vi.fn(),
}))

vi.mock("@/lib/purchases", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/purchases")>()
  return {
    ...actual,
    createPaidCheckout: mockCheckout,
  }
})

vi.mock("@/features/activity/lib/activityLog", () => ({
  logActivityEvent: mockLogActivity,
  beginAttemptSession: () => "test-session",
  currentAttemptSession: () => "test-session",
}))

vi.mock("@/features/quiz/api/paidBank", () => ({
  loadPaidBank: mockLoadPaidBank,
}))

vi.mock("@/data/tadvRoadmapPartBanks", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/data/tadvRoadmapPartBanks")>()
  mockLoadRoadmapPart.mockImplementation(actual.loadTadvRoadmapPart)
  return { ...actual, loadTadvRoadmapPart: mockLoadRoadmapPart }
})

vi.mock("@/hooks/useSubjectOverrides", () => ({
  useSubjectOverrides: () => new Map(),
}))

function setMockLocation(hostname: string, pathname = "/", search = "") {
  Object.defineProperty(window, "location", {
    configurable: true,
    value: {
      ...window.location,
      hostname,
      pathname,
      search,
      href: `https://${hostname}${pathname}${search}`,
      origin: `https://${hostname}`,
    },
  })
}

const originalLocation = window.location

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  mockOwnedSet.owned = new Set()
  mockAuthState.profile.role = "user"
  mockAuthState.signOut.mockClear()
  mockCheckout.mockReset()
  mockLogActivity.mockReset()
  mockLoadPaidBank.mockReset()
  mockLoadRoadmapPart.mockClear()
  window.history.replaceState(null, "", "/tadv")
})

afterEach(() => {
  cleanup()
  Object.defineProperty(window, "location", {
    configurable: true,
    value: originalLocation,
  })
})

/* ============================================================================
 * 1. PRODUCTION ISOLATION & ROUTING FUZZ TESTS
 * ============================================================================ */
describe("Subdomain routing & production isolation contract", () => {
  it("NEVER activates TADV mode on main production host quizpka.online even with stale sessionStorage", () => {
    sessionStorage.setItem("quizpka-dev-subdomain", "tadv")
    setMockLocation("quizpka.online", "/", "")
    expect(isTadvSubdomain()).toBe(false)
    expect(isToeicSubdomain()).toBe(false)

    setMockLocation("quizpka.online", "/dashboard", "")
    expect(isTadvSubdomain()).toBe(false)
  })

  it("activates TADV strictly on tadv.quizpka.online and does not collide with toeic.quizpka.online", () => {
    setMockLocation("tadv.quizpka.online", "/", "")
    expect(isTadvSubdomain()).toBe(true)
    expect(isToeicSubdomain()).toBe(false)

    setMockLocation("toeic.quizpka.online", "/", "")
    expect(isTadvSubdomain()).toBe(false)
    expect(isToeicSubdomain()).toBe(true)
  })

  it("persists ?subdomain=tadv on localhost across navigation and clears on ?subdomain=none", () => {
    setMockLocation("localhost", "/", "?subdomain=tadv")
    expect(isTadvSubdomain()).toBe(true)

    // Subsequent navigation drops query string -> still TADV on localhost
    setMockLocation("localhost", "/dashboard", "")
    expect(isTadvSubdomain()).toBe(true)

    // Explicit reset clears dev subdomain
    setMockLocation("localhost", "/", "?subdomain=none")
    expect(isTadvSubdomain()).toBe(false)
    setMockLocation("localhost", "/", "")
    expect(isTadvSubdomain()).toBe(false)
  })

  it("handles fuzz/malformed subdomain query strings safely", () => {
    const fuzzInputs = [
      "?subdomain=",
      "?subdomain=TADV",
      "?subdomain=tadv%20",
      "?subdomain=<script>alert(1)</script>",
      "?subdomain=../../etc/passwd",
      "?foo=bar",
    ]
    for (const q of fuzzInputs) {
      sessionStorage.clear()
      setMockLocation("localhost", "/", q)
      const result = isTadvSubdomain()
      expect(result).toBe(q === "?subdomain=TADV")
    }
  })
})

/* ============================================================================
 * 2. DATA INTEGRITY, PROPERTY & FUZZ TESTS
 * ============================================================================ */
describe("TADV roadmap data integrity & localStorage fuzz safety", () => {
  it("matches exact 6-Part / 50-question real exam structure and complete 8-stage content", () => {
    expect(tadvExamParts).toHaveLength(6)
    expect(tadvExamParts.reduce((s, p) => s + p.questionCount, 0)).toBe(50)
    expect(tadvRoadmapStages).toHaveLength(8)
    expect(tadvStudyPlan14Days.length).toBeGreaterThanOrEqual(6)

    for (const [idx, stage] of tadvRoadmapStages.entries()) {
      expect(stage.stageNumber).toBe(idx + 1)
      expect(stage.title.vi.length).toBeGreaterThan(5)
      expect(stage.title.en.length).toBeGreaterThan(5)
      expect(stage.steps).toHaveLength(3)
      expect(stage.traps.length).toBeGreaterThanOrEqual(2)
      expect(stage.mnemonic.vi.length).toBeGreaterThan(5)
      expect(stage.keyTopics.length).toBeGreaterThanOrEqual(3)

      const lesson = tadvStageLessons[stage.id]
      expect(lesson).toBeDefined()
      expect(lesson.openingExample.sentence.length).toBeGreaterThan(5)
      expect(lesson.quickChecklist).toHaveLength(3)
      expect(lesson.formulas.length).toBeGreaterThanOrEqual(1)
      expect(lesson.table.headers.length).toBeGreaterThanOrEqual(2)
      expect(lesson.table.rows.length).toBeGreaterThanOrEqual(3)
      for (const row of lesson.table.rows) expect(row).toHaveLength(lesson.table.headers.length)
      // Phần Lý thuyết & Skill của 6 Part không nhắc tới bộ 8 đề ôn tập.
      if (stage.stageNumber >= 2 && stage.stageNumber <= 7) {
        const shown = JSON.stringify([lesson, stage.keyTopics, stage.steps, stage.traps])
        expect(shown).not.toMatch(/đề ôn|bộ đề|[89] đề|practice set|[89] sets/i)
      }
      // Stage 2–7 practise every question type of their Part in the Sample Exam, plus the types
      // that only appear in the practice sets.
      const examPart = tadvExamParts.find((p) => p.partNumber === stage.stageNumber - 1)
      expect(lesson.practiceExamples.length).toBeGreaterThanOrEqual(examPart?.questionCount ?? 3)
      expect(new Set(lesson.practiceExamples.map((ex) => ex.id)).size).toBe(
        lesson.practiceExamples.length,
      )
      for (const ex of lesson.practiceExamples) {
        expect(new Set(ex.choices).size).toBe(ex.choices.length)
        expect(ex.explanation.vi.length).toBeGreaterThan(10)
        expect(ex.correctIndex).toBeGreaterThanOrEqual(0)
        expect(ex.correctIndex).toBeLessThan(ex.choices.length)
      }
    }

    for (const q of tadvHeroMiniQuestions) {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0)
      expect(q.correctIndex).toBeLessThan(q.choices.length)
    }
  })

  it("explains all 50 Sample Exam questions with text and answers identical to the bank", () => {
    const bankQuestions = sampleBank.parts.flatMap((part) =>
      part.questions.map((q) => ({ ...q, partNumber: part.partNumber })),
    )
    const normalize = (s: string) => s.replace(/[’‘]/g, "'").replace(/_+/g, "_").trim()
    expect(TADV_SAMPLE_WALKTHROUGH.map((i) => i.no)).toEqual(bankQuestions.map((q) => q.id))
    for (const [idx, item] of TADV_SAMPLE_WALKTHROUGH.entries()) {
      const source = bankQuestions[idx]
      expect(item.partNumber).toBe(source.partNumber)
      expect(normalize(item.question)).toBe(normalize(source.question))
      expect(item.options.map(normalize)).toEqual(Object.values(source.options).map(normalize))
      expect("ABCD"[item.answerIndex]).toBe(source.answer)
      expect(TADV_THEORY_TOPICS.some((topic) => topic.id === item.topicId)).toBe(true)
    }
  })

  it("covers every Sample Exam question in the theory topics", () => {
    const covered = new Set(TADV_THEORY_TOPICS.flatMap((topic) => topic.sampleQuestions ?? []))
    expect(covered.size).toBe(50)
    const ids = TADV_THEORY_TOPICS.map((topic) => topic.id)
    expect(new Set(ids).size).toBe(ids.length)
    // Mọi điểm ngữ pháp 11–25 và từ 26–40 đều có bài riêng, không chỉ nằm trong bài tổng hợp Part.
    const focused = new Set(
      TADV_THEORY_TOPICS.filter((topic) => topic.groupId !== "skills").flatMap(
        (topic) => topic.sampleQuestions ?? [],
      ),
    )
    for (let no = 11; no <= 40; no += 1) expect(focused.has(no)).toBe(true)
    for (const group of TADV_THEORY_GROUPS) {
      expect(TADV_THEORY_TOPICS.some((topic) => topic.groupId === group.id)).toBe(true)
    }
    for (const topic of TADV_THEORY_TOPICS) {
      for (const section of topic.sections) {
        for (const row of section.table?.rows ?? []) {
          expect(row).toHaveLength(section.table!.headers.length)
        }
      }
    }
  })

  it("keeps lesson links, merged ids and quizzes valid", () => {
    expect(TADV_THEORY_TOPICS).toHaveLength(TADV_THEORY_LESSON_COUNT)
    const ids = new Set(TADV_THEORY_TOPICS.map((topic) => topic.id))
    for (const [oldId, newId] of Object.entries(TADV_MERGED_TOPIC_IDS)) {
      expect(ids.has(oldId)).toBe(false)
      expect(resolveTadvTopicId(oldId)).toBe(newId)
    }
    expect(resolveTadvTopicId("khong-ton-tai")).toBeNull()
    for (const stage of tadvRoadmapStages) {
      expect(stage.studyFirst?.length).toBeGreaterThanOrEqual(2)
      for (const id of stage.studyFirst ?? []) expect(ids.has(id), id).toBe(true)
    }
    // Trang Lý thuyết không nhắc tới bộ 8 đề ôn tập.
    expect(JSON.stringify([TADV_THEORY_GROUPS, TADV_THEORY_TOPICS])).not.toMatch(
      /đề ôn|bộ đề|[89] đề|khuôn đề|trên 45|khẩu quyết/i,
    )
    const quizIds = new Set<string>()
    for (const topic of TADV_THEORY_TOPICS) {
      if (topic.groupId !== "overview") {
        expect(topic.practiceQuestions.length, topic.id).toBeGreaterThanOrEqual(6)
      }
      for (const q of topic.practiceQuestions) {
        expect(quizIds.has(q.id), q.id).toBe(false)
        quizIds.add(q.id)
        const options = q.options.map((option) => option.text)
        expect(new Set(options).size, q.id).toBe(options.length)
        expect(q.options.some((option) => option.key === q.answer), q.id).toBe(true)
      }
    }
  })

  it("survives corrupted or fuzz localStorage payloads without throwing", () => {
    const badPayloads = ["{broken-json", "null", "123", '{"a":1}', '["stage-1", 42, null, {}]']
    for (const raw of badPayloads) {
      localStorage.setItem("quizpka-tadv-roadmap-done-v1:u1", raw)
      const parsed = readTadvCompletedStages("u1")
      expect(Array.isArray(parsed)).toBe(true)
      expect(parsed.every((item) => typeof item === "string")).toBe(true)
    }
  })

  it("isolates roadmap progress per userId", () => {
    writeTadvCompletedStages(["stage-1", "stage-3"], "user-A")
    writeTadvCompletedStages(["stage-8"], "user-B")
    expect(readTadvCompletedStages("user-A")).toEqual(["stage-1", "stage-3"])
    expect(readTadvCompletedStages("user-B")).toEqual(["stage-8"])
  })
})

/* ============================================================================
 * 3. LANDING PAGE FUNCTIONAL, BILINGUAL & ACCEPTANCE TESTS
 * ============================================================================ */
describe("TadvSubdomainPage functional & bilingual tests", () => {
  it("renders ForumFlash /home structure cleanly in both VI and EN and triggers auth CTAs", () => {
    const onOpenLogin = vi.fn()
    const onOpenDashboard = vi.fn()
    const { rerender } = render(
      <TadvSubdomainPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenLogin={onOpenLogin}
        onOpenDashboard={onOpenDashboard}
        authenticated={false}
      />,
    )

    // ForumFlash /home signature sections present
    expect(screen.getByRole("heading", { name: "Lộ trình ôn tập Tiếng anh đầu vào - Đại học Phenikaa" })).toBeTruthy()
    expect(screen.getByText("Chọn nội dung học")).toBeTruthy()
    expect(screen.getByText("Lộ trình ôn tập theo từng Part")).toBeTruthy()
    expect(screen.getByText("Chưa có chuỗi ngày học")).toBeTruthy()

    // Guest CTA triggers login
    fireEvent.click(screen.getAllByRole("button", { name: /Thi thử đề mẫu miễn phí/ })[0])
    expect(onOpenLogin).toHaveBeenCalledTimes(1)
    expect(onOpenDashboard).not.toHaveBeenCalled()

    // Switch to authenticated EN
    rerender(
      <TadvSubdomainPage
        lang="en"
        theme="dark"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenLogin={onOpenLogin}
        onOpenDashboard={onOpenDashboard}
        authenticated
      />,
    )
    expect(screen.getByRole("heading", { name: "Phenikaa English Placement Study Roadmap" })).toBeTruthy()
    expect(screen.getByText("Choose your study track")).toBeTruthy()
    fireEvent.click(screen.getAllByRole("button", { name: /Try Free Sample Exam/ })[0])
    expect(onOpenDashboard).toHaveBeenCalledTimes(1)
  })
})

/* ============================================================================
 * 4. TADV DASHBOARD FUNCTIONAL, PAYWALL & HISTORY ISOLATION TESTS
 * ============================================================================ */
describe("TadvDashboardPage functional, paywall & history isolation tests", () => {
  function seedMixedHistory() {
    const items: PracticeHistoryItem[] = [
      {
        id: "h-tadv-1",
        userId: "test-tadv-user-1",
        examId: "english-placement-reference-4",
        subjectId: "tieng-anh-dau-vao",
        title: "Thi thử Tiếng Anh Đầu Vào - Đề thi mẫu của trường",
        mode: "exam",
        score: 8.4,
        correct: 42,
        total: 50,
        accuracy: 84,
        durationSeconds: 2400,
        completedAt: "2026-12-19T10:00:00.000Z",
        setup: { mode: "exam", questionOrder: "original", answerOrder: "original", timed: true, durationMinutes: 60 },
        lang: "vi",
      },
      {
        id: "h-hcm-other",
        userId: "test-tadv-user-1",
        examId: "hcm-final-bank-1",
        subjectId: "tu-tuong-ho-chi-minh",
        title: "Tư tưởng Hồ Chí Minh — Đề cuối kỳ",
        mode: "practice",
        score: 9.5,
        correct: 45,
        total: 50,
        accuracy: 90,
        durationSeconds: 1200,
        completedAt: "2026-12-19T11:00:00.000Z",
        setup: { mode: "practice", questionOrder: "original", answerOrder: "original", timed: false, durationMinutes: 0 },
        lang: "vi",
      },
    ]
    localStorage.setItem(`${PRACTICE_HISTORY_KEY}:test-tadv-user-1`, JSON.stringify(items))
  }

  it("shows an empty score chart before the first attempt", () => {
    render(
      <TadvDashboardPage lang="vi" theme="light" onToggleLang={vi.fn()} onToggleTheme={vi.fn()} onOpenContact={vi.fn()} />,
    )
    fireEvent.click(screen.getAllByRole("button", { name: "Lịch sử" })[0])
    expect(screen.getByText("0 lượt làm bài")).toBeTruthy()
    expect(screen.getByRole("group", { name: /Biểu đồ đường điểm số 0/ })).toBeTruthy()
  })

  it("computes TADV-only stats and never leaks non-TADV subjects into TADV history", () => {
    seedMixedHistory()
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onlineCount={12}
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )

    // Navigate to History view & verify TADV-only isolation (8.4 TADV present, 9.5 HCM excluded)
    fireEvent.click(screen.getAllByRole("button", { name: "Lịch sử" })[0])
    expect(screen.getByRole("group", { name: /Biểu đồ đường điểm số 1/ })).toBeTruthy()
    expect(screen.getAllByText("8.4").length).toBeGreaterThan(1)
    expect(screen.getAllByText("Thi thử Tiếng Anh Đầu Vào - Đề thi mẫu của trường")).toHaveLength(2)
    expect(screen.queryByText("Tư tưởng Hồ Chí Minh — Đề cuối kỳ")).toBeNull()
  })

  it("enforces paywall for unpaid users and unlocks 8-set picker for owned users", () => {
    const { rerender } = render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )

    // Go to Luyện tập (/tadv/tests)
    fireEvent.click(screen.getAllByRole("button", { name: "Luyện tập" })[0])

    // Both "Chọn nhanh trong 8 Bộ đề" and "Ôn theo từng Part" are visually locked before purchase
    expect(
      screen.getAllByText(
        'Tính năng này sẽ tự mở khóa ngay sau khi bạn mua "8 Bộ đề quiz ôn tập Tiếng Anh đầu vào mới"',
      ),
    ).toHaveLength(2)

    // Unpaid user clicks 24.000 VND -> opens PurchaseDetailDialog (never bypasses paywall)
    fireEvent.click(screen.getByRole("button", { name: "24.000 VND" }))
    expect(screen.getByRole("dialog")).toBeTruthy()
    expect(screen.queryByText("Tiếng Anh Đầu Vào - Đề ôn tập 1")).toBeNull()

    // Close purchase dialog
    fireEvent.keyDown(window, { key: "Escape" })

    // Now simulate owned entitlement -> unlocks both sections and opens DsaiPickerModal
    mockOwnedSet.owned = new Set(["tadv02"])
    rerender(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )
    expect(
      screen.queryByText(
        'Tính năng này sẽ tự mở khóa ngay sau khi bạn mua "8 Bộ đề quiz ôn tập Tiếng Anh đầu vào mới"',
      ),
    ).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Vào làm 8 bộ đề" }))
    const dialog = screen.getByRole("dialog")
    expect(within(dialog).getByText("Tiếng Anh Đầu Vào - Đề ôn tập 1")).toBeTruthy()
    expect(within(dialog).getByText("Tiếng Anh Đầu Vào - Đề ôn tập 8")).toBeTruthy()
  })

  it("opens Free Sample Exam picker without paywall and supports 6-Part Roadmap 4-step workflow (Sample -> Theory -> Practice 1 -> Practice 2)", async () => {
    mockOwnedSet.owned = new Set(["tadv02"])
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )

    // Free Sample Exam -> TadvSampleIntroModal -> TadvQuizSetupModal
    fireEvent.click(screen.getAllByRole("button", { name: /Thi thử đề mẫu miễn phí/ })[0])
    const introDialog = screen.getByRole("dialog")
    expect(within(introDialog).getByText("Giới thiệu cấu trúc đề thi")).toBeTruthy()
    expect(within(introDialog).getByText(/cả phòng sẽ nghe chung qua loa/i)).toBeTruthy()
    fireEvent.click(within(introDialog).getByRole("button", { name: "Tiếp tục" }))

    const setupDialog = screen.getByRole("dialog")
    expect(within(setupDialog).getByText("Cấu hình Quiz")).toBeTruthy()
    expect(within(setupDialog).getByRole("button", { name: "Luyện tập" })).toBeTruthy()
    expect(within(setupDialog).getByRole("button", { name: "Thi thử" })).toBeTruthy()
    expect(within(setupDialog).getByRole("button", { name: "Không giới hạn" })).toBeTruthy()
    expect(within(setupDialog).getByRole("button", { name: "60 phút" })).toBeTruthy()
    expect(within(setupDialog).queryByText("Thứ tự câu hỏi")).toBeNull()
    expect(within(setupDialog).queryByRole("button", { name: "30 phút" })).toBeNull()
    fireEvent.keyDown(window, { key: "Escape" })

    // Switch to 6-Part Roadmap view -> click Part 3 node -> opens 4-step Part Workspace
    navigate(appRoutes.tadvRoadmap)
    fireEvent.click(screen.getAllByRole("button", { name: "Lộ trình" })[0])
    expect(screen.getByText("Bắt đầu ôn tập từ Part 1")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /^Part 3 —/ }))

    fireEvent.click(screen.getByRole("button", { name: "Lộ trình 6 Part" }))
    expect(screen.getByText("Tiếp tục ôn tập Part 3")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Tiếp tục" }))

    // Verify all 4 step tabs exist
    expect(screen.getByRole("tab", { name: /1\. Làm thử Đề mẫu/ })).toBeTruthy()
    expect(screen.getByRole("tab", { name: /2\. Lý thuyết & Skill/ })).toBeTruthy()
    expect(screen.getByRole("tab", { name: /3\. Thực hành 1/ })).toBeTruthy()
    expect(screen.getByRole("tab", { name: /4\. Thực hành 2/ })).toBeTruthy()

    // Step 1: Sample Exam Part 3 loads lazily
    expect(await screen.findByText(/Bước 1\/4 · Làm thử Part 3 Đề thi mẫu/)).toBeTruthy()

    // Step 2: Theory & Skill -> mark completed
    fireEvent.click(screen.getByRole("tab", { name: /2\. Lý thuyết & Skill/ }))
    expect(screen.getByText("Ví dụ mở đầu")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Đánh dấu đã học xong" }))
    expect(screen.getByRole("button", { name: "Đã hoàn thành chặng" })).toBeTruthy()
    expect(readTadvCompletedStages("test-tadv-user-1")).toEqual(["stage-4"])

    // Step 3: Practice 1 Part 3 loads lazily
    fireEvent.click(screen.getByRole("tab", { name: /3\. Thực hành 1/ }))
    expect(await screen.findByText(/Bước 3\/4 · Thực hành 1 · Part 3/)).toBeTruthy()
    expect(screen.getByText(practice1Bank.parts[2].questions[0].question)).toBeTruthy()

    // Step 4: Practice 2 Part 3 loads lazily
    fireEvent.click(screen.getByRole("tab", { name: /4\. Thực hành 2/ }))
    expect(await screen.findByText(/Bước 4\/4 · Thực hành 2 · Part 3/)).toBeTruthy()
    expect(screen.getByText(practice2Bank.parts[2].questions[0].question)).toBeTruthy()
    expect(mockLoadPaidBank).not.toHaveBeenCalled()
  })

  it("opens roadmap steps 3-4 without a purchase", async () => {
    mockOwnedSet.owned = new Set()
    window.history.replaceState(null, "", appRoutes.tadvRoadmap)
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )

    fireEvent.click(screen.getByRole("button", { name: /^Part 3 —/ }))
    fireEvent.click(screen.getByRole("tab", { name: /3\. Thực hành 1/ }))
    expect(await screen.findByText(practice1Bank.parts[2].questions[0].question)).toBeTruthy()
    fireEvent.click(screen.getByRole("tab", { name: /4\. Thực hành 2/ }))
    expect(await screen.findByText(practice2Bank.parts[2].questions[0].question)).toBeTruthy()
    expect(screen.queryByText(/trả phí/)).toBeNull()
    expect(mockLoadPaidBank).not.toHaveBeenCalled()
  })

  it("explains a failed bank load and recovers on retry", async () => {
    window.history.replaceState(null, "", appRoutes.tadvRoadmap)
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )

    fireEvent.click(screen.getByRole("button", { name: /^Part 1 —/ }))
    expect(await screen.findByText(/Bước 1\/4/)).toBeTruthy()
    mockLoadRoadmapPart.mockRejectedValueOnce(new Error("offline"))
    fireEvent.click(screen.getByRole("tab", { name: /3\. Thực hành 1/ }))
    expect((await screen.findByRole("alert")).textContent).toContain("Không tải được câu hỏi")
    fireEvent.click(screen.getByRole("button", { name: "Thử lại" }))
    expect(await screen.findByText(practice1Bank.parts[0].questions[0].question)).toBeTruthy()
    expect(screen.queryByRole("alert")).toBeNull()
  })

  it("bundles only the free sample bank and self-written questions", () => {
    // Anything under src/data is publicly downloadable once built.
    expect(Object.keys(import.meta.glob("/src/data/tadvRoadmapBanks/*.json")).sort()).toEqual([
      "/src/data/tadvRoadmapBanks/practice1.json",
      "/src/data/tadvRoadmapBanks/practice2.json",
      "/src/data/tadvRoadmapBanks/sample.json",
    ])
    const questions = TADV_THEORY_TOPICS.flatMap((topic) => topic.practiceQuestions)
    expect(questions.length).toBeGreaterThan(0)
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length)
    for (const q of questions) {
      expect(q.id.startsWith("own-")).toBe(true)
      expect(q.options.map((o) => o.key)).toContain(q.answer)
      expect(new Set(q.options.map((o) => o.text)).size).toBe(q.options.length)
    }
  })

  it("ships two complete practice banks with their audio and notice images", async () => {
    const shape = sampleBank.parts.map((part) => part.questions.map((q) => q.id))
    for (const bank of [practice1Bank, practice2Bank]) {
      expect(bank.parts.map((part) => part.questions.map((q) => q.id))).toEqual(shape)
      for (const q of bank.parts.flatMap((part) => part.questions)) {
        const options = q.options as Record<string, string>
        expect(options[q.answer]).toBeTruthy()
        expect(new Set(Object.values(options)).size).toBe(Object.keys(options).length)
        expect(q.explainAnswer).toBeTruthy()
      }
    }
    for (const key of ["practice1", "practice2"] as const) {
      for (const partNumber of [1, 2]) {
        const part = await mockLoadRoadmapPart(key, partNumber)
        expect(part.audioUrl).toMatch(/^\/.*\.mp3/)
      }
      const notices = await mockLoadRoadmapPart(key, 5)
      for (const q of notices.questions) expect(q.imageUrl).toMatch(/^\/.*\.svg/)
    }
  })

  it("opens the matching theory topic from a Sample Exam question in the Roadmap", () => {
    window.history.replaceState(null, "", appRoutes.tadvRoadmap)
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /^Part 3 —/ }))
    fireEvent.click(screen.getByRole("tab", { name: /2\. Lý thuyết & Skill/ }))
    fireEvent.click(screen.getByRole("button", { name: /So sánh hơn: tính từ ngắn/ }))
    fireEvent.click(screen.getAllByRole("button", { name: "Học kỹ điểm này" })[1])
    expect(window.location.pathname).toBe(appRoutes.tadvTheory)
    expect(screen.getByRole("heading", { name: "So sánh hơn và so sánh nhất" })).toBeTruthy()
  })

  it("keeps the listening script closed until the learner asks for it or answers", () => {
    window.history.replaceState(null, "", appRoutes.tadvRoadmap)
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /^Part 1 —/ }))
    fireEvent.click(screen.getByRole("tab", { name: /2\. Lý thuyết & Skill/ }))
    fireEvent.click(screen.getByRole("button", { name: /Bài tập \(8 câu\)/ }))
    expect(screen.queryByText(/Let's say half past five/)).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Xem lời thoại" }))
    expect(screen.getByText(/Let's say half past five/)).toBeTruthy()
  })


  it("supports Settings via ForumFlash Account Menu and Performance render budget (< 250ms)", () => {
    const onToggleLang = vi.fn()
    const onToggleTheme = vi.fn()
    const onOpenContact = vi.fn()
    const t0 = performance.now()
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={onToggleLang}
        onToggleTheme={onToggleTheme}
        onOpenContact={onOpenContact}
      />,
    )
    const elapsedMs = performance.now() - t0
    expect(elapsedMs).toBeLessThan(250)

    fireEvent.click(screen.getByRole("button", { name: /Mở khu vực tài khoản/ }))
    expect(screen.getByText("Thông tin cá nhân")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Góp ý/ }))
    expect(onOpenContact).toHaveBeenCalledWith("Support")

    fireEvent.click(screen.getByRole("button", { name: /Mở khu vực tài khoản/ }))
    expect(screen.getByRole("link", { name: "Quizpka" }).getAttribute("href")).toBe("https://quizpka.online")
    fireEvent.click(screen.getByRole("button", { name: "Báo lỗi" }))
    expect(onOpenContact).toHaveBeenCalledWith("Report")
  })

  it("supports ForumFlash-style Top Header, Account Display Controls, Sổ tay scratchpad, and uses /tadv routes", () => {
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )

    // No /start/review tab exists
    expect(screen.queryByRole("button", { name: /^Ôn tập$/ })).toBeNull()

    // Synchronized ForumFlash /home view visible on /tadv Trang chủ
    expect(screen.getByRole("heading", { name: "Lộ trình ôn tập Tiếng anh đầu vào - Đại học Phenikaa" })).toBeTruthy()
    expect(screen.getByText("Chọn nội dung học")).toBeTruthy()
    expect(screen.getByText("Chưa có chuỗi ngày học")).toBeTruthy()
    expect(
      screen.getByText(`${TADV_THEORY_TOPICS.length} bài ngắn cho người mất gốc`),
    ).toBeTruthy()

    // Open Account dropdown — display controls (HIỂN THỊ) are removed
    fireEvent.click(screen.getByRole("button", { name: /Mở khu vực tài khoản/ }))
    const popoverHeading = screen.getByText("Thông tin cá nhân")
    expect(popoverHeading).toBeTruthy()
    expect(screen.queryByText("HIỂN THỊ")).toBeNull()

    // Mobile learning progress card is moved inside the Account popover (below email, above buttons)
    const popover = popoverHeading.parentElement!
    const popoverGrowth = within(popover).getByRole("region", { name: "Tiến độ học tập" })
    expect(popoverGrowth.className).toContain("md:hidden")
    const emailEl = within(popover).getByText("student@phenikaa.edu.vn")
    const feedbackBtn = within(popover).getByRole("button", { name: /Góp ý/ })
    expect(emailEl.compareDocumentPosition(popoverGrowth) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(popoverGrowth.compareDocumentPosition(feedbackBtn) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()

    // Home page learning progress card is desktop-only (hidden below lg)
    const mainGrowth = within(screen.getByRole("main")).getByRole("region", { name: "Tiến độ học tập" })
    expect(mainGrowth.className).toContain("hidden")
    expect(mainGrowth.className).toContain("lg:flex")

    // Floating Zen & Sổ tay pills are removed
    expect(screen.queryByTitle("Sổ tay & Tra từ")).toBeNull()
  })

  it("shows the learning tree at the real growth level with this week's study days", () => {
    const now = new Date()
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`
    const base = { lang: "vi" as const, streakCount: 1 }
    const { container, rerender } = render(
      <TadvGrowthCard
        {...base}
        xpInfo={computeTadvXp({ completedStagesCount: 0, totalStars: 8, masteredCardsCount: 0, attemptsCount: 0 })}
        studyDays={[today, "2020-01-01"]}
      />,
    )
    expect(screen.getByText("Nảy mầm")).toBeTruthy()
    expect(screen.getByText("320 XP")).toBeTruthy()
    expect(screen.getByText("Còn 380 XP để lên “Phát triển thân”")).toBeTruthy()
    expect(container.querySelector("[data-plant-stage='2']")).toBeTruthy()
    expect(screen.getByRole("img", { name: "Tuần này đã học 1 ngày" })).toBeTruthy()
    expect(container.querySelectorAll("[data-studied='true']")).toHaveLength(1)

    rerender(
      <TadvGrowthCard
        {...base}
        streakCount={0}
        xpInfo={computeTadvXp({ completedStagesCount: 20, totalStars: 0, masteredCardsCount: 0, attemptsCount: 0 })}
        studyDays={[]}
      />,
    )
    expect(screen.getByText("Cây đã lớn hết cỡ")).toBeTruthy()
    expect(screen.getByText("Chưa có chuỗi ngày học")).toBeTruthy()
  })

  it("counts only completed roadmap Parts in both the home label and progress bar", () => {
    navigate(appRoutes.tadv)
    writeTadvCompletedStages(["stage-1", "stage-2", "stage-5", "stage-8"], "test-tadv-user-1")
    render(
      <TadvDashboardPage lang="vi" theme="light" onToggleLang={vi.fn()} onToggleTheme={vi.fn()} onOpenContact={vi.fn()} />,
    )
    const bar = screen.getByText("Đã hoàn thành 2/6 Part").nextElementSibling!
    expect(bar.children).toHaveLength(6)
    expect(bar.querySelectorAll(".bg-white")).toHaveLength(2)
  })

  it("shows both first-attempt exemptions and closes the score guide with either action", () => {
    navigate(appRoutes.tadv)
    render(
      <TadvDashboardPage lang="vi" theme="light" onToggleLang={vi.fn()} onToggleTheme={vi.fn()} onOpenContact={vi.fn()} />,
    )
    const trigger = screen.getByRole("button", { name: /Bạn cần ít nhất bao nhiêu điểm/ })
    for (const name of ["OK", "Đóng"]) {
      fireEvent.click(trigger)
      const dialog = within(screen.getByRole("dialog"))
      expect(dialog.getAllByText("Nếu ở lần thi TADV ĐẦU TIÊN")).toHaveLength(2)
      expect(dialog.getByText("3 điểm")).toBeTruthy()
      expect(dialog.getByRole("img").getAttribute("src")).toContain("8082071924249849135_n.jpg")
      fireEvent.click(dialog.getByRole("button", { name }))
      expect(screen.queryByRole("dialog")).toBeNull()
    }
  })

  it.each([
    [/Bạn cần ít nhất bao nhiêu điểm/, "Điểm qua môn", "diem-qua-mon"],
    [/Xem đề thi mẫu TADV mới nhất/, "Đề thi mẫu", "de-mau"],
  ])("opens %s as a full page on mobile and goes back to /tadv", async (trigger, heading, slug) => {
    vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
    try {
      navigate(appRoutes.tadv)
      render(
        <TadvDashboardPage lang="vi" theme="light" onToggleLang={vi.fn()} onToggleTheme={vi.fn()} onOpenContact={vi.fn()} />,
      )
      fireEvent.click(screen.getByRole("button", { name: trigger }))
      expect(screen.getByRole("heading", { name: heading })).toBeTruthy()
      expect(window.location.search).toBe(`?xem=${slug}`)
      fireEvent.click(screen.getByRole("button", { name: "Quay lại trang TADV" }))
      expect(screen.queryByRole("dialog")).toBeNull()
      await waitFor(() => expect(window.location.search).toBe(""))
      expect(window.location.pathname).toBe(appRoutes.tadv)

      // Nút back của trình duyệt cũng đóng trang
      fireEvent.click(screen.getByRole("button", { name: trigger }))
      window.history.back()
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
      expect(window.location.pathname).toBe(appRoutes.tadv)
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it("on mobile, lists every theory lesson and opens the chosen one, and starts the sample exam", async () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
    try {
      navigate(appRoutes.tadv)
      render(
        <TadvDashboardPage lang="vi" theme="light" onToggleLang={vi.fn()} onToggleTheme={vi.fn()} onOpenContact={vi.fn()} />,
      )
      // Đề mẫu: trang giới thiệu -> thẳng tới cấu hình quiz, không qua hộp thoại cũ
      fireEvent.click(screen.getByRole("button", { name: /Làm thử đề thi mẫu của trường/ }))
      expect(window.location.search).toBe("?xem=lam-thu")
      fireEvent.click(screen.getByRole("button", { name: "Bắt đầu làm bài" }))
      // Bảng cấu hình hiện ngay trên trang; đóng bảng thì vẫn ở lại trang
      expect(screen.getByRole("dialog", { name: "Cấu hình Quiz" })).toBeTruthy()
      expect(window.location.search).toBe("?xem=lam-thu")
      fireEvent.keyDown(document.body, { key: "Escape" })
      await waitFor(() => expect(screen.queryByRole("dialog", { name: "Cấu hình Quiz" })).toBeNull())
      expect(screen.getByRole("button", { name: "Bắt đầu làm bài" })).toBeTruthy()
      expect(document.body.style.overflow).toBe("hidden")

      // Back của máy khi bảng đang mở: đóng cả hai, về /tadv
      fireEvent.click(screen.getByRole("button", { name: "Bắt đầu làm bài" }))
      window.history.back()
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
      expect(window.location.search).toBe("")
      expect(document.body.style.overflow).toBe("")

      // Bắt đầu quiz: sang trang làm bài và trả lại cuộn trang
      fireEvent.click(screen.getByRole("button", { name: /Làm thử đề thi mẫu của trường/ }))
      fireEvent.click(screen.getByRole("button", { name: "Bắt đầu làm bài" }))
      fireEvent.click(screen.getByRole("button", { name: "Bắt đầu" }))
      expect(window.location.pathname).toBe(appRoutes.tadvPractice)
      cleanup()
      expect(document.body.style.overflow).toBe("")
      navigate(appRoutes.tadv)
      render(
        <TadvDashboardPage lang="vi" theme="light" onToggleLang={vi.fn()} onToggleTheme={vi.fn()} onOpenContact={vi.fn()} />,
      )

      // Lý thuyết: mục lục -> bài tương ứng
      fireEvent.click(screen.getByRole("button", { name: /30 bài ngắn/ }))
      expect(window.location.search).toBe("?xem=muc-luc")
      await screen.findByText("Đã học 0/30 bài")
      const dialog = within(screen.getByRole("dialog"))
      expect(dialog.getAllByRole("listitem")).toHaveLength(TADV_THEORY_TOPICS.length)
      const topic = TADV_THEORY_TOPICS[7]
      fireEvent.click(dialog.getByRole("button", { name: topic.shortTitle }))
      expect(window.location.pathname).toBe(appRoutes.tadvTheory)
      expect(window.location.search).toBe(`?topic=${topic.id}`)
      expect(screen.getByRole("heading", { level: 2, name: topic.title })).toBeTruthy()
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it("previews all sample pages and offers the same PDF for download and a new tab", async () => {
    navigate(appRoutes.tadv)
    render(
      <TadvDashboardPage lang="vi" theme="light" onToggleLang={vi.fn()} onToggleTheme={vi.fn()} onOpenContact={vi.fn()} />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Xem đề thi mẫu TADV mới nhất/ }))
    const dialog = within(screen.getByRole("dialog"))
    expect(dialog.getAllByRole("img")).toHaveLength(8)
    const download = dialog.getByRole("button", { name: "Tải về" })
    const tab = dialog.getByRole("link", { name: "Mở trong tab mới" })
    expect(tab.getAttribute("href")).toBe("https://pub-2b172bb81d224085aab3d04e88be8508.r2.dev/tadv.pdf")
    expect(tab.getAttribute("target")).toBe("_blank")
    const request = vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("offline"))
    try {
      fireEvent.click(download)
      expect(request).toHaveBeenCalledWith(tab.getAttribute("href"))
      expect(await dialog.findByRole("alert")).toBeTruthy()
    } finally {
      request.mockRestore()
    }
    fireEvent.click(dialog.getByRole("button", { name: "Đóng" }))
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it.each(tadvExamParts)("opens home Part card $partNumber straight into that Part of the Roadmap", (part) => {
    navigate(appRoutes.tadv)
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`Part ${part.partNumber}: .*câu`) }))
    expect(window.location.pathname).toBe(appRoutes.tadvRoadmap)
    expect(window.location.search).toBe(`?part=${part.partNumber}`)
    expect(screen.getByRole("heading", { name: new RegExp(`^Part ${part.partNumber}:`) })).toBeTruthy()

    // Leaving the Part returns to the 6-Part list and clears it from the URL
    fireEvent.click(screen.getByRole("button", { name: "Lộ trình 6 Part" }))
    expect(window.location.search).toBe("")
    expect(screen.getByRole("heading", { name: "Lộ trình 6 Part" })).toBeTruthy()
  })

  it("opens the 6-Part list from the main navigation and for an invalid Part number", () => {
    // "Lộ trình" in the main navigation opens the 6-Part list
    navigate(appRoutes.tadv)
    const home = render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )
    const mainNav = screen.getByRole("navigation", { name: "Điều hướng chính" })
    fireEvent.click(within(mainNav).getByRole("button", { name: "Lộ trình" }))
    expect(window.location.pathname).toBe(appRoutes.tadvRoadmap)
    expect(screen.getByRole("heading", { name: "Lộ trình 6 Part" })).toBeTruthy()
    home.unmount()

    // An invalid number falls back to the list
    navigate(appRoutes.tadvRoadmap, { search: "?part=9" })
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )
    expect(screen.getByRole("heading", { name: "Lộ trình 6 Part" })).toBeTruthy()
  })

  it("opens the mobile page menu from the header on Lộ trình and Lý thuyết only", () => {
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )
    const goTo = (name: string) => fireEvent.click(screen.getAllByRole("button", { name })[0])

    // Roadmap: lists 6 Parts; picking one opens it and closes the menu
    goTo("Lộ trình")
    fireEvent.click(screen.getByRole("button", { name: "Mở danh sách Part" }))
    let menu = screen.getByRole("dialog", { name: "Lộ trình 6 Part" })
    fireEvent.click(within(menu).getByRole("button", { name: /Part 3/ }))
    expect(screen.queryByRole("dialog")).toBeNull()

    // Still reachable inside a Part, with that Part marked as current
    fireEvent.click(screen.getByRole("button", { name: "Mở danh sách Part" }))
    menu = screen.getByRole("dialog", { name: "Lộ trình 6 Part" })
    expect(within(menu).getByRole("button", { name: /Part 3/ }).getAttribute("aria-current")).toBe("true")
    fireEvent.keyDown(window, { key: "Escape" })
    expect(screen.queryByRole("dialog")).toBeNull()

    // Theory: lists every topic; picking one opens it and closes the menu
    goTo("Lý thuyết")
    fireEvent.click(screen.getByRole("button", { name: "Mở mục lục lý thuyết" }))
    menu = screen.getByRole("dialog", { name: "Mục lục lý thuyết" })
    const topic = TADV_THEORY_TOPICS[4]
    fireEvent.click(within(menu).getByRole("button", { name: topic.shortTitle }))
    expect(screen.queryByRole("dialog")).toBeNull()
    expect(screen.getByRole("heading", { name: topic.title })).toBeTruthy()

    // Other pages keep the plain title bar
    goTo("Luyện tập")
    expect(screen.queryByRole("button", { name: /^Mở (danh sách Part|mục lục lý thuyết)$/ })).toBeNull()
  })

  it("navigates to Lý thuyết (/tadv/theory) between Lộ trình and Luyện tập, filters by Part, and tracks learned topics", () => {
    render(
      <TadvDashboardPage
        lang="vi"
        theme="light"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
        onOpenContact={vi.fn()}
      />,
    )

    const mainNav = screen.getByRole("navigation", { name: "Điều hướng chính" })
    const navButtons = Array.from(mainNav.querySelectorAll("button")).map((b) =>
      b.textContent?.trim(),
    )
    expect(navButtons).toEqual(["Trang chủ", "Lộ trình", "Lý thuyết", "Luyện tập", "Lịch sử"])

    // Open Lý thuyết tab
    fireEvent.click(screen.getAllByRole("button", { name: "Lý thuyết" })[0])
    expect(window.location.pathname).toBe(appRoutes.tadvTheory)
    expect(screen.getByText("Ôn tập Lý thuyết & Kỹ năng làm bài TADV")).toBeTruthy()
    expect(screen.getByRole("heading", { name: TADV_THEORY_TOPICS[0].title })).toBeTruthy()
    expect(screen.getByText(/Góc cho người mất gốc/)).toBeTruthy()

    // Open the Part 1 skill lesson: no priority badges, exam counts or mnemonics
    fireEvent.click(screen.getAllByRole("button", { name: "Part 1 · Nghe ngắn" })[0])
    expect(screen.getByText("Part 1: Nghe hội thoại ngắn (Câu 1–5)")).toBeTruthy()
    expect(document.body.textContent).not.toMatch(/★|câu trong 9 đề|khẩu quyết/i)
    expect(screen.getByRole("heading", { name: "2. Gạch dần từng đáp án" })).toBeTruthy()

    // Select the tenses lesson directly from TOC
    fireEvent.click(screen.getAllByRole("button", { name: "Hiện tại đơn, quá khứ đơn" })[0])
    expect(screen.getByRole("heading", { name: "Hiện tại đơn, quá khứ đơn và hiện tại tiếp diễn" })).toBeTruthy()
    expect(screen.getByText(/Lỗi người mất gốc hay sai/)).toBeTruthy()

    // Answer an interactive practice example directly in theory view
    expect(screen.getAllByText("Part 3 · Câu luyện")).toHaveLength(8)
    fireEvent.click(screen.getByRole("button", { name: /D\.\s*drinks/ }))
    expect(screen.getByText(/Chính xác! Đáp án D/)).toBeTruthy()
    expect(screen.getByText(/Đúng: 1\/8/)).toBeTruthy()

    // Mark as learned
    fireEvent.click(screen.getByRole("button", { name: "Đánh dấu đã học" }))
    expect(screen.getByRole("button", { name: "Đã học xong" })).toBeTruthy()
  })
})
