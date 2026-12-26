import { useCallback, useEffect, useRef, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  RotateCcw,
  Trophy,
  Volume2,
  XCircle,
} from "lucide-react"
import type { TadvRoadmapStage } from "@/data/tadvRoadmap"
import type { TadvStagePracticeExample } from "@/data/tadvStageLessons"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { stripSpeakerNames } from "./tadvSpeech"
import { tadvCardClass } from "./tadvStyles"

type AnswerRecord = {
  example: TadvStagePracticeExample
  pickedIndex: number | null // null = timed out
  correct: boolean
}

const SECONDS_PER_QUESTION = 35
const PASS_RATIO = 0.66

function speakText(text: string) {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(stripSpeakerNames(text))
    utter.lang = "en-US"
    utter.rate = 0.92
    window.speechSynthesis.speak(utter)
  } catch {
    /* optional */
  }
}

export function TadvStagePracticeRunner({
  stage,
  examples,
  lang,
  hasNextStage,
  onBackToTheory,
  onCompleteResult,
  onNextStage,
  onPracticeRealExam,
}: {
  stage: TadvRoadmapStage
  examples: TadvStagePracticeExample[]
  lang: Language
  hasNextStage: boolean
  onBackToTheory: () => void
  onCompleteResult: (earnedStars: number) => void
  onNextStage?: () => void
  onPracticeRealExam: () => void
}) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [timedOut, setTimedOut] = useState(false)
  const [showScript, setShowScript] = useState(false)
  const [records, setRecords] = useState<AnswerRecord[]>([])
  const [finished, setFinished] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState<number>(SECONDS_PER_QUESTION)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const startedAtRef = useRef(0)

  const current = examples[index]
  const answered = selected !== null || timedOut
  const isListeningStage = stage.skill === "listening"

  // Reset state whenever stage changes
  useEffect(() => {
    startedAtRef.current = Date.now()
    setIndex(0)
    setSelected(null)
    setTimedOut(false)
    setShowScript(false)
    setRecords([])
    setFinished(false)
    setSecondsLeft(SECONDS_PER_QUESTION)
    setElapsedSeconds(0)
  }, [stage.id])

  // Per-question countdown timer (35s)
  useEffect(() => {
    if (finished || answered) return
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id)
          setTimedOut(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [answered, finished, index])

  const pickOption = useCallback(
    (choiceIdx: number) => {
      if (answered || !current) return
      setSelected(choiceIdx)
    },
    [answered, current],
  )

  const goNext = useCallback(() => {
    if (!current || !answered) return
    const nextRecords: AnswerRecord[] = [
      ...records,
      {
        example: current,
        pickedIndex: timedOut ? null : selected,
        correct: !timedOut && selected === current.correctIndex,
      },
    ]
    setRecords(nextRecords)

    if (index + 1 >= examples.length) {
      const correctCount = nextRecords.filter((r) => r.correct).length
      const ratio = examples.length > 0 ? correctCount / examples.length : 0
      const passed = ratio >= PASS_RATIO
      setElapsedSeconds(Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000)))
      setFinished(true)
      if (passed) {
        onCompleteResult(2)
      }
      return
    }

    setIndex((i) => i + 1)
    setSelected(null)
    setTimedOut(false)
    setShowScript(false)
    setSecondsLeft(SECONDS_PER_QUESTION)
  }, [
    answered,
    current,
    examples.length,
    index,
    onCompleteResult,
    records,
    selected,
    timedOut,
  ])

  // Keyboard shortcuts: 1-4 to pick choice, Enter to advance
  useEffect(() => {
    if (finished || !current) return
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === "INPUT" || tag === "TEXTAREA") return
      if (!answered) {
        const num = Number(e.key)
        if (num >= 1 && num <= current.choices.length) {
          e.preventDefault()
          pickOption(num - 1)
        }
      } else if (e.key === "Enter") {
        e.preventDefault()
        goNext()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [answered, current, finished, goNext, pickOption])

  const restartPractice = () => {
    startedAtRef.current = Date.now()
    setIndex(0)
    setSelected(null)
    setTimedOut(false)
    setShowScript(false)
    setRecords([])
    setFinished(false)
    setSecondsLeft(SECONDS_PER_QUESTION)
    setElapsedSeconds(0)
  }

  /* ========================================================================
     RESULT / COMPLETION / FAILURE SCREEN (ForumFlash .completion-screen)
     ======================================================================== */
  if (finished) {
    const correctCount = records.filter((r) => r.correct).length
    const total = records.length
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0
    const passed = total > 0 && correctCount / total >= PASS_RATIO
    const wrongRecords = records.filter((r) => !r.correct)

    return (
      <div className="space-y-5 pt-2">
        <div
          className={cn(
            "rounded-[16px] border-2 p-5 text-center sm:p-7",
            passed
              ? "border-emerald-200 bg-emerald-50/50 dark:border-emerald-500/30 dark:bg-emerald-500/10"
              : "border-rose-200 bg-rose-50/50 dark:border-rose-500/30 dark:bg-rose-500/10",
          )}
        >
          <div
            className={cn(
              "mx-auto flex h-16 w-16 items-center justify-center rounded-[12px]",
              passed
                ? "bg-emerald-500 text-white"
                : "bg-rose-500 text-white",
            )}
          >
            {passed ? <Trophy className="h-8 w-8" /> : <XCircle className="h-8 w-8" />}
          </div>

          <h3 className="mt-3 text-[20px] font-black text-[#100F3E] dark:text-white sm:text-[23px]">
            {passed
              ? lang === "vi"
                ? "Hoàn thành bài thực hành!"
                : "Practice completed!"
              : lang === "vi"
                ? "Chưa đạt (cần đúng ≥ 67%)"
                : "Not passed yet (≥ 67% required)"}
          </h3>
          <p className="mt-1 text-[13px] font-semibold text-slate-600 dark:text-slate-300">
            {passed
              ? lang === "vi"
                ? "Bạn đã hoàn thành tốt phần thực hành này và có thể chuyển sang bước tiếp theo."
                : "Great job! You are ready to move on to the next step."
              : lang === "vi"
                ? "Hãy xem kỹ giải thích các câu sai bên dưới hoặc ôn lại lý thuyết rồi thử lại."
                : "Review the missed questions below or revisit theory before retrying."}
          </p>

          {/* 4-Metric Result Grid (ForumFlash .lesson-result-grid) */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-[12px] border-2 border-[#E5E5E5] bg-white p-3 dark:border-white/10 dark:bg-slate-900">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
                {lang === "vi" ? "Số câu đúng" : "Correct"}
              </p>
              <p className="mt-1 text-[20px] font-black text-[#100F3E] dark:text-white">
                {correctCount}/{total}
              </p>
            </div>
            <div className="rounded-[12px] border-2 border-[#E5E5E5] bg-white p-3 dark:border-white/10 dark:bg-slate-900">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
                {lang === "vi" ? "Chính xác" : "Accuracy"}
              </p>
              <p className="mt-1 text-[20px] font-black text-[#129BDC]">{accuracy}%</p>
            </div>
            <div className="rounded-[12px] border-2 border-[#E5E5E5] bg-white p-3 dark:border-white/10 dark:bg-slate-900">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
                {lang === "vi" ? "Thời gian" : "Time"}
              </p>
              <p className="mt-1 text-[20px] font-black text-[#100F3E] dark:text-white">
                {elapsedSeconds}s
              </p>
            </div>
            <div className="rounded-[12px] border-2 border-[#E5E5E5] bg-white p-3 dark:border-white/10 dark:bg-slate-900">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
                {lang === "vi" ? "Kết quả" : "Result"}
              </p>
              <p className="mt-1 text-[20px] font-black text-[#100F3E] dark:text-white">
                {passed
                  ? lang === "vi" ? "Đạt" : "Passed"
                  : lang === "vi" ? "Chưa đạt" : "Not yet"}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {!passed ? (
              <>
                <button
                  type="button"
                  onClick={onBackToTheory}
                  className="lp-btn lp-btn--secondary lp-btn--sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {lang === "vi" ? "Ôn lại Lý thuyết" : "Review Theory"}
                </button>
                <button
                  type="button"
                  onClick={restartPractice}
                  className="lp-btn lp-btn--primary lp-btn--sm"
                >
                  <RotateCcw className="h-4 w-4" />
                  {lang === "vi" ? "Làm lại bài này" : "Retry"}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={restartPractice}
                  className="lp-btn lp-btn--secondary lp-btn--sm"
                >
                  <RotateCcw className="h-4 w-4" />
                  {lang === "vi" ? "Làm lại bài này" : "Retry"}
                </button>
                {hasNextStage && onNextStage ? (
                  <button
                    type="button"
                    onClick={onNextStage}
                    className="lp-btn lp-btn--primary lp-btn--sm"
                  >
                    {lang === "vi" ? "Sang chặng tiếp theo" : "Next stage"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onPracticeRealExam}
                    className="lp-btn lp-btn--primary lp-btn--sm"
                  >
                    {lang === "vi" ? "Luyện đề 50 câu ngay" : "Take 50-Q Mock Exam"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Wrong-Answer Review List (ForumFlash .assessment-answer-review) */}
        {wrongRecords.length > 0 ? (
          <div className="space-y-3 rounded-[20px] border-2 border-rose-200/80 bg-white p-4 dark:border-rose-500/25 dark:bg-slate-900 sm:p-5">
            <p className="text-[13px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-300">
              {lang === "vi"
                ? `Xem lại ${wrongRecords.length} câu chưa đúng`
                : `Review ${wrongRecords.length} missed question(s)`}
            </p>
            {wrongRecords.map((rec) => (
              <div
                key={rec.example.id}
                className="rounded-[12px] border-2 border-[#E5E5E5] bg-slate-50/70 p-3.5 text-[13px] dark:border-white/10 dark:bg-white/[0.03]"
              >
                <p className="font-extrabold text-[#100F3E] dark:text-white">{rec.example.prompt}</p>
                <p className="mt-1.5 font-bold text-rose-600 dark:text-rose-300">
                  ✗{" "}
                  {rec.pickedIndex === null
                    ? lang === "vi"
                      ? "Hết thời gian"
                      : "Timed out"
                    : `${lang === "vi" ? "Bạn chọn" : "You picked"}: ${rec.example.choices[rec.pickedIndex]}`}
                </p>
                <p className="mt-0.5 font-bold text-emerald-700 dark:text-emerald-300">
                  ✓ {lang === "vi" ? "Đáp án đúng" : "Correct"}:{" "}
                  {rec.example.choices[rec.example.correctIndex]}
                </p>
                <p className="mt-1.5 text-[12.5px] font-semibold text-slate-600 dark:text-slate-300">
                  {rec.example.explanation[lang]}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    )
  }

  if (!current) return null

  const pct = Math.round(((index + (answered ? 1 : 0)) / examples.length) * 100)
  const timerUrgent = secondsLeft <= 8
  const timerPct = Math.max(0, Math.round((secondsLeft / SECONDS_PER_QUESTION) * 100))
  const isCorrect = !timedOut && selected === current.correctIndex

  return (
    <div className="space-y-4 pt-2">
      {/* Top Meta Bar: Progress + Countdown Timer */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border-2 border-[#E5E5E5] bg-slate-50/80 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.04]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12.5px] font-black text-[#100F3E] dark:text-white">
            {lang === "vi" ? `Câu ${index + 1}/${examples.length}` : `Q ${index + 1}/${examples.length}`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-black tabular-nums",
              timerUrgent
                ? "bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300"
                : "bg-white text-[#100F3E] dark:bg-slate-900 dark:text-white",
            )}
          >
            <Clock3 className="h-3.5 w-3.5" />
            {secondsLeft}s
          </span>
        </div>
      </div>

      {/* Progress Strip + Per-Question Timer Bar */}
      <div className="space-y-1.5">
        <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
          <div className="tadv-progress-fill h-full rounded-full" style={{ width: `${pct}%` }} />
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-1000 linear",
              timerUrgent ? "bg-rose-500" : "bg-amber-400",
            )}
            style={{ width: `${timerPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className={cn(tadvCardClass, "p-4 sm:p-6")}>
        {current.contextText ? (
          <div className="mb-4 rounded-[12px] border-2 border-dashed border-[#B3E5FC] bg-[#F0F9FF] p-3.5 dark:border-sky-500/30 dark:bg-sky-950/30">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#129BDC] dark:text-sky-300">
                {current.contextTitle?.[lang] ?? (lang === "vi" ? "Ngữ cảnh" : "Context")}
              </p>
              {isListeningStage ? (
                <button
                  type="button"
                  onClick={() => speakText(current.contextText ?? "")}
                  className="inline-flex items-center gap-1 rounded-[10px] bg-[#1CB0F6] px-2.5 py-1 text-[11px] font-black text-white shadow-[0_2px_0_#189CD8] hover:brightness-105"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  {lang === "vi" ? "Nghe đoạn băng" : "Play Audio"}
                </button>
              ) : null}
            </div>
            {!isListeningStage || showScript || answered ? (
              <p className="whitespace-pre-line text-[14px] font-medium leading-6 text-[#100F3E] dark:text-sky-100">
                {current.contextText}
              </p>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] leading-5 text-slate-600 dark:text-slate-300">
                <span>
                  {lang === "vi"
                    ? "Bấm nghe trước. Chưa nghe được thì mở lời thoại."
                    : "Listen first. Open the script if you need it."}
                </span>
                <button
                  type="button"
                  onClick={() => setShowScript(true)}
                  className="font-bold text-[#129BDC] hover:underline dark:text-sky-300"
                >
                  {lang === "vi" ? "Xem lời thoại" : "Show script"}
                </button>
              </div>
            )}
          </div>
        ) : null}

        <p className="text-[15.5px] font-black leading-6 text-[#100F3E] dark:text-white sm:text-[17px]">
          {current.prompt}
        </p>

        {/* 2-Column MCQ Choices with [A-D] keycaps */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {current.choices.map((choice, idx) => {
            const isPicked = selected === idx
            const isRightOption = idx === current.correctIndex
            return (
              <button
                key={choice}
                type="button"
                disabled={answered}
                onClick={() => pickOption(idx)}
                className={cn(
                  "flex min-h-[48px] items-center gap-3 rounded-[12px] border-2 px-3.5 py-3 text-left text-[15px] font-bold transition-all",
                  !answered &&
                    "border-slate-200/80 bg-slate-50/70 text-slate-800 hover:border-[#1CB0F6] hover:bg-[#E8F7FE]/50 dark:border-white/10 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-400",
                  answered &&
                    isRightOption &&
                    "border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-200",
                  answered &&
                    isPicked &&
                    !isRightOption &&
                    "border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-500 dark:bg-rose-500/15 dark:text-rose-200",
                  answered && !isPicked && !isRightOption && "border-slate-200/70 opacity-50 dark:border-white/10",
                )}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] bg-white text-[11.5px] font-black text-[#100F3E] dark:bg-slate-900 dark:text-white">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="min-w-0 flex-1 leading-5">{choice}</span>
              </button>
            )
          })}
        </div>

        {/* Instant Feedback & Explanation */}
        {answered ? (
          <div className="mt-4 space-y-3">
            <div
              className={cn(
                "rounded-[12px] border p-3.5 text-[13px] leading-5",
                isCorrect
                  ? "border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100"
                  : "border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100",
              )}
            >
              <p className="flex items-center gap-1.5 font-black">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    {lang === "vi" ? "Chính xác! Bạn đã nắm được quy tắc." : "Correct! You nailed the rule."}
                  </>
                ) : timedOut ? (
                  <>
                    <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                    {lang === "vi" ? "Hết giờ! Xem giải thích bên dưới:" : "Time's up! See explanation:"}
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                    {lang === "vi" ? "Chưa đúng — xem giải thích bên dưới:" : "Not quite — see why:"}
                  </>
                )}
              </p>
              <p className="mt-1 font-semibold opacity-95">{current.explanation[lang]}</p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={goNext}
                className="lp-btn lp-btn--primary lp-btn--sm"
              >
                {index + 1 >= examples.length
                  ? lang === "vi"
                    ? "Xem kết quả"
                    : "See results"
                  : lang === "vi"
                    ? "Câu tiếp theo (Enter)"
                    : "Next question (Enter)"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <p className="mt-3 text-right text-[11px] font-bold text-slate-400">
            {lang === "vi" ? "Mẹo: Nhấn phím 1–4 để chọn nhanh" : "Tip: Press keys 1–4 to answer"}
          </p>
        )}
      </div>
    </div>
  )
}
