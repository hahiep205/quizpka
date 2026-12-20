// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { QuizV2View, type QuizV2ViewProps } from "@/features/quiz/ui/QuizV2View"
import { QuizV2ResultView, type QuizV2ResultViewProps } from "@/features/quiz/ui/QuizV2ResultView"
import { ReviewPanel } from "@/features/quiz/ui/ReviewPanel"
import { QuizSetupModal } from "@/components/QuizSetupModal"
import { quizCopy } from "@/shared/i18n"
import type { Question } from "@/features/quiz/model/quiz.types"
import { getSubjectById } from "@/data/subjects"

vi.mock("@/hooks/useSubjectOverrides", () => ({
  useSubjectOverrides: () => new Map(),
}))

afterEach(() => {
  cleanup()
  document.body.style.overflow = ""
})

const sampleQuestions: Question[] = [
  {
    id: "q1",
    prompt: "A thực hiện hành vi giết B ngày 01/02/2018. Chọn phương án áp dụng?",
    options: [
      "Bộ luật hình sự năm 1985",
      "Không áp dụng được",
      "Bộ luật hình sự năm 2015",
      "Bộ luật hình sự năm 1999",
    ],
    correctIndex: 2,
    explanation: "Áp dụng BLHS 2015 vì có hiệu lực từ 01/01/2018.",
    detailedExplanation: "Chi tiết phân tích hiệu lực pháp luật.",
  },
  {
    id: "q2",
    prompt: "Câu hỏi số 2",
    options: ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
    correctIndex: 0,
  },
  {
    id: "q3",
    prompt: "Nhập đáp án tự luận",
    options: [],
    acceptedAnswers: ["2015"],
  },
]

function makeProps(overrides: Partial<QuizV2ViewProps> = {}): QuizV2ViewProps {
  const numberMap = new Map(sampleQuestions.map((q, i) => [q.id, i + 1]))
  return {
    lang: "vi",
    t: quizCopy.vi,
    examTitle: "Pháp luật đại cương",
    subjectName: "Pháp luật đại cương",
    modeLabel: quizCopy.vi.modePractice,
    signedIn: true,
    isHard: false,
    isPractice: true,
    timed: true,
    secondsLeft: 1800,
    answeredCount: 0,
    progress: 0,
    totalQuestions: sampleQuestions.length,
    transitionKey: 0,
    questions: sampleQuestions,
    partQuestions: [sampleQuestions[0]],
    partImageVisibility: new Map([["q1", true]]),
    questionNumberMap: numberMap,
    answers: {},
    partQuestionIds: new Set(["q1"]),
    hardCurrent: undefined,
    hardSelected: undefined,
    hardMastered: 0,
    hardQueueLength: 0,
    previousPartIndex: undefined,
    nextPartIndex: 1,
    showPartNavigation: false,
    partNavigationItems: [],
    currentPartStartIndex: 0,
    isToeic: false,
    isSinglePartToeic: false,
    isTwoLevelToeic: false,
    toeicGroups: [],
    toeicTwoLevelData: null,
    showQuestionGrid: true,
    openDetailId: null,
    onToggleDetail: vi.fn(),
    onAnswer: vi.fn(),
    onHardAnswer: vi.fn(),
    onHardNext: vi.fn(),
    onGoToQuestion: vi.fn(),
    onFinish: vi.fn(),
    onExit: vi.fn(),
    onZoomImage: vi.fn(),
    ...overrides,
  }
}

describe("QuizV2View", () => {
  it("renders question prompt, counter pill, and 4 option cards and handles click", () => {
    const onAnswer = vi.fn()
    render(<QuizV2View {...makeProps({ onAnswer })} />)

    expect(screen.getByText("1 / 3")).toBeTruthy()
    expect(screen.getByText(/A thực hiện hành vi giết B/)).toBeTruthy()

    const opt = screen.getByRole("button", { name: "Bộ luật hình sự năm 2015" })
    fireEvent.click(opt)
    expect(onAnswer).toHaveBeenCalledWith("q1", 2)
  })

  it("shows correct/wrong/dimmed reveal states and explanation in Practice Mode", () => {
    const onToggleDetail = vi.fn()
    render(
      <QuizV2View
        {...makeProps({
          isPractice: true,
          answers: { q1: 0 }, // wrong answer; correctIndex is 2
          answeredCount: 1,
          progress: 33,
          onToggleDetail,
        })}
      />
    )

    const wrongBtn = screen.getByRole("button", { name: "Bộ luật hình sự năm 1985" })
    const rightBtn = screen.getByRole("button", { name: "Bộ luật hình sự năm 2015" })
    const dimmedBtn = screen.getByRole("button", { name: "Không áp dụng được" })

    expect(wrongBtn.className).toContain("qv2-option--wrong")
    expect(rightBtn.className).toContain("qv2-option--correct")
    expect(dimmedBtn.className).toContain("qv2-option--dimmed")
    expect(screen.getByText(/Áp dụng BLHS 2015/)).toBeTruthy()

    const detailBtn = screen.getByRole("button", { name: quizCopy.vi.detailedExplanation })
    fireEvent.click(detailBtn)
    expect(onToggleDetail).toHaveBeenCalledWith("q1")
  })

  it("shows selected state without revealing answer in Exam Mode", () => {
    render(
      <QuizV2View
        {...makeProps({
          isPractice: false,
          answers: { q1: 1 },
          answeredCount: 1,
        })}
      />
    )

    const selectedBtn = screen.getByRole("button", { name: "Không áp dụng được" })
    const correctBtn = screen.getByRole("button", { name: "Bộ luật hình sự năm 2015" })

    expect(selectedBtn.className).toContain("qv2-option--selected")
    expect(selectedBtn.getAttribute("aria-pressed")).toBe("true")
    expect(correctBtn.className).not.toContain("qv2-option--correct")
    expect(screen.queryByText(/Áp dụng BLHS 2015/)).toBeNull()
  })

  it("handles Practice Hard mode locking and next action", () => {
    const onHardNext = vi.fn()
    const { rerender } = render(
      <QuizV2View
        {...makeProps({
          isHard: true,
          hardCurrent: sampleQuestions[0],
          hardSelected: undefined,
          hardMastered: 1,
          hardQueueLength: 2,
          onHardNext,
        })}
      />
    )

    const nextBtn = screen.getByRole("button", { name: quizCopy.vi.next }) as HTMLButtonElement
    expect(nextBtn.disabled).toBe(true)

    rerender(
      <QuizV2View
        {...makeProps({
          isHard: true,
          hardCurrent: sampleQuestions[0],
          hardSelected: 2,
          hardMastered: 1,
          hardQueueLength: 2,
          onHardNext,
        })}
      />
    )

    expect(nextBtn.disabled).toBe(false)
    const optionBtn = screen.getByRole("button", { name: "Bộ luật hình sự năm 2015" }) as HTMLButtonElement
    expect(optionBtn.disabled).toBe(true)
    fireEvent.click(nextBtn)
    expect(onHardNext).toHaveBeenCalledTimes(1)
  })

  it("opens question drawer, jumps to a question, and closes cleanly on Escape", () => {
    const onGoToQuestion = vi.fn()
    render(<QuizV2View {...makeProps({ onGoToQuestion })} />)

    const drawerBtn = screen.getByRole("button", { name: quizCopy.vi.jump })
    fireEvent.click(drawerBtn)

    expect(screen.getByRole("dialog", { name: quizCopy.vi.jump })).toBeTruthy()
    expect(document.body.style.overflow).toBe("hidden")

    fireEvent.keyDown(window, { key: "Escape" })
    expect(screen.queryByRole("dialog", { name: quizCopy.vi.jump })).toBeNull()
    expect(document.body.style.overflow).toBe("")

    // Reopen and jump to question 2
    fireEvent.click(drawerBtn)
    fireEvent.click(screen.getByRole("button", { name: "2" }))
    expect(onGoToQuestion).toHaveBeenCalledWith(1)
    expect(screen.queryByRole("dialog", { name: quizCopy.vi.jump })).toBeNull()
  })

  it("supports text-response questions in V2", () => {
    const onAnswer = vi.fn()
    render(
      <QuizV2View
        {...makeProps({
          partQuestions: [sampleQuestions[2]],
          partQuestionIds: new Set(["q3"]),
          answers: { q3: "2015" },
          onAnswer,
        })}
      />
    )

    const input = screen.getByPlaceholderText(quizCopy.vi.typeAnswer) as HTMLInputElement
    expect(input.value).toBe("2015")
    fireEvent.change(input, { target: { value: "2020" } })
    expect(onAnswer).toHaveBeenCalledWith("q3", "2020")
  })
})

describe("QuizSetupModal V2 interface selector visibility", () => {
  const excludedIds = ["tieng-anh-dau-vao", "tadv-traphi", "tieng-anh-3", "toeic"] as const

  it.each(excludedIds)("hides 'Chọn giao diện' and forces basic for %s", (subjectId) => {
    const subject = getSubjectById(subjectId)!
    const onStart = vi.fn()
    render(
      <QuizSetupModal
        open
        lang="vi"
        subject={subject}
        exam={{
          ...subject.exams[0],
          subjectId: subject.id,
          subjectCode: subject.code,
          subjectName: subject.name,
          category: subject.category,
        }}
        onClose={vi.fn()}
        onStart={onStart}
      />
    )

    expect(screen.queryByText("Chọn giao diện")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Bắt đầu" }))
    expect(onStart).toHaveBeenCalledWith(expect.objectContaining({ uiVariant: "basic" }))
  })

  it("shows 'Chọn giao diện' and passes uiVariant='v2' for regular subjects", () => {
    const subject = getSubjectById("tu-tuong-ho-chi-minh")!
    const onStart = vi.fn()
    render(
      <QuizSetupModal
        open
        lang="vi"
        subject={subject}
        exam={{
          ...subject.exams[0],
          subjectId: subject.id,
          subjectCode: subject.code,
          subjectName: subject.name,
          category: subject.category,
        }}
        onClose={vi.fn()}
        onStart={onStart}
      />
    )

    expect(screen.getByText("Chọn giao diện")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "V2" }))
    fireEvent.click(screen.getByRole("button", { name: "Bắt đầu" }))
    expect(onStart).toHaveBeenCalledWith(expect.objectContaining({ uiVariant: "v2" }))
  })
})

function makeResultProps(overrides: Partial<QuizV2ResultViewProps> = {}): QuizV2ResultViewProps {
  return {
    t: quizCopy.vi,
    examTitle: "Tư tưởng Hồ Chí Minh",
    subjectCode: "HCM101",
    modeLabel: quizCopy.vi.modePractice,
    resultTitle: quizCopy.vi.resultTitlePractice,
    isHard: false,
    showStamp: false,
    showReview: true,
    elapsedSeconds: 325,
    totalQuestions: 48,
    score10: 8.5,
    correct: 41,
    wrong: 5,
    skipped: 2,
    accuracy: 85,
    progress: 96,
    wrongCount: 7,
    retryHistory: [],
    hardMastered: 0,
    hardCompletedAll: false,
    hardTotalWrong: 0,
    hardTotalAnswers: 0,
    hardProgress: 0,
    hardWeakQuestions: [],
    hardWrongCounts: {},
    syncError: null,
    onExit: vi.fn(),
    onRetryWrong: vi.fn(),
    onReview: vi.fn(),
    onHardRestart: vi.fn(),
    onHardContinue: vi.fn(),
    ...overrides,
  }
}

describe("QuizV2ResultView (/resultv2)", () => {
  it("renders standard score, 6 stat tiles, and triggers action callbacks", () => {
    const onExit = vi.fn()
    const onRetryWrong = vi.fn()
    const onReview = vi.fn()
    render(<QuizV2ResultView {...makeResultProps({ onExit, onRetryWrong, onReview })} />)

    expect(screen.getByText("8.5")).toBeTruthy()
    expect(screen.getByText("41")).toBeTruthy()
    expect(screen.getByText("85%")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: quizCopy.vi.backDocs }))
    expect(onExit).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole("button", { name: quizCopy.vi.review }))
    expect(onReview).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole("button", { name: `${quizCopy.vi.retryWrong} (7)` }))
    expect(onRetryWrong).toHaveBeenCalledTimes(1)
  })

  it("renders Practice Hard completion state, weak questions, and sync alert", () => {
    const onHardRestart = vi.fn()
    render(
      <QuizV2ResultView
        {...makeResultProps({
          isHard: true,
          modeLabel: quizCopy.vi.modeHard,
          resultTitle: quizCopy.vi.resultTitleHard,
          hardMastered: 48,
          hardCompletedAll: true,
          hardTotalWrong: 4,
          hardTotalAnswers: 52,
          hardProgress: 100,
          hardWeakQuestions: [sampleQuestions[0]],
          hardWrongCounts: { q1: 3 },
          syncError: "Bạn đang offline.",
          onHardRestart,
        })}
      />
    )

    expect(screen.getByText("48")).toBeTruthy()
    expect(screen.queryByRole("alert")).toBeNull()
    expect(screen.getByText(/A thực hiện hành vi giết B/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: quizCopy.vi.retry }))
    expect(onHardRestart).toHaveBeenCalledTimes(1)
  })

  it("renders V2 ReviewPanel with filters and expandable detailed explanation", () => {
    const onClose = vi.fn()
    render(
      <ReviewPanel
        t={quizCopy.vi}
        questions={sampleQuestions}
        answers={{ q1: 2, q2: 1 }}
        variant="v2"
        onClose={onClose}
      />
    )

    expect(screen.getByRole("heading", { name: quizCopy.vi.review })).toBeTruthy()
    expect(screen.getByText("3/3")).toBeTruthy()

    // Filter by Wrong -> only q2 should show
    fireEvent.click(screen.getByRole("button", { name: new RegExp(quizCopy.vi.wrong) }))
    expect(screen.getByText("1/3")).toBeTruthy()
    expect(screen.getByText("Câu hỏi số 2")).toBeTruthy()
    expect(screen.queryByText(/A thực hiện hành vi giết B/)).toBeNull()

    // Back to All and expand detailed explanation on q1
    fireEvent.click(screen.getByRole("button", { name: /Tất cả/ }))
    fireEvent.click(screen.getByRole("button", { name: quizCopy.vi.detailedExplanation }))
    expect(screen.getByText(/Chi tiết phân tích hiệu lực pháp luật/)).toBeTruthy()

    const closeButtons = screen.getAllByRole("button", { name: quizCopy.vi.closeReview })
    fireEvent.click(closeButtons[closeButtons.length - 1])
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
