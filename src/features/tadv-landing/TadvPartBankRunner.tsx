import { useEffect, useState } from "react"
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  RotateCcw,
  XCircle,
} from "lucide-react"
import {
  cleanExplainText,
  loadTadvRoadmapPart,
  type TadvRawBankPart,
  type TadvRoadmapBankKey,
} from "@/data/tadvRoadmapPartBanks"
import { toMediaUrl } from "@/lib/mediaUrl"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { tadvCardClass, tadvTintClass } from "./tadvStyles"

export function TadvPartBankRunner({
  lang,
  bankKey,
  partNumber,
  badgeLabel,
  nextStepLabel,
  onComplete,
  onNextStep,
}: {
  lang: Language
  bankKey: TadvRoadmapBankKey
  partNumber: number
  badgeLabel: string
  nextStepLabel?: string
  onComplete?: (correct: number, total: number) => void
  onNextStep?: () => void
}) {
  const [part, setPart] = useState<TadvRawBankPart | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [showSharedTranscript, setShowSharedTranscript] = useState(false)
  const [shownQuestionScripts, setShownQuestionScripts] = useState<Record<number, boolean>>({})

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setLoadError(false)
    setPart(null)
    setAnswers({})
    setSubmitted(false)
    setShowSharedTranscript(false)
    setShownQuestionScripts({})

    void loadTadvRoadmapPart(bankKey, partNumber).then(
      (loaded) => {
        if (cancelled) return
        setPart(loaded)
        setLoading(false)
      },
      () => {
        if (cancelled) return
        setLoadError(true)
        setLoading(false)
      },
    )

    return () => {
      cancelled = true
    }
  }, [bankKey, partNumber, reloadKey])

  if (loading) {
    return (
      <div className="space-y-4 py-4">
        <div className="h-20 animate-pulse rounded-[12px] bg-slate-100 dark:bg-slate-800" />
        <div className="h-44 animate-pulse rounded-[12px] bg-slate-100 dark:bg-slate-800" />
        <div className="h-44 animate-pulse rounded-[12px] bg-slate-100 dark:bg-slate-800" />
      </div>
    )
  }

  if (loadError) {
    return (
      <div
        role="alert"
        className={cn(tadvCardClass, "flex flex-col items-center gap-4 p-6 text-center")}
      >
        <p className="text-[14px] font-semibold text-slate-600 dark:text-slate-300">
          {lang === "vi"
            ? "Không tải được câu hỏi. Kiểm tra kết nối mạng rồi thử lại."
            : "Could not load the questions. Check your connection and try again."}
        </p>
        <button
          type="button"
          onClick={() => setReloadKey((key) => key + 1)}
          className="lp-btn lp-btn--secondary h-11 text-[13.5px]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{lang === "vi" ? "Thử lại" : "Try again"}</span>
        </button>
      </div>
    )
  }

  if (!part) {
    return (
      <div className={cn(tadvCardClass, "p-6 text-center text-[14px] font-semibold text-slate-500")}>
        {lang === "vi"
          ? "Không tải được dữ liệu câu hỏi cho Part này."
          : "Could not load questions for this Part."}
      </div>
    )
  }

  const totalQuestions = part.questions.length
  const answeredCount = part.questions.filter((q) => Boolean(answers[q.id])).length
  const correctCount = part.questions.filter((q) => answers[q.id] === q.answer).length
  const accuracyPct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0

  // Part 2 often stores the full conversation transcript on its first question
  const sharedTranscript =
    partNumber === 2
      ? part.questions
          .map((q) => q.transcript?.trim())
          .filter(Boolean)
          .join("\n\n")
      : ""

  const handleSubmit = () => {
    setSubmitted(true)
    onComplete?.(correctCount, totalQuestions)
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleReset = () => {
    setAnswers({})
    setSubmitted(false)
    setShownQuestionScripts({})
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <div className="space-y-5">
      {/* Top Info & Result Banner */}
      <div className={cn(tadvCardClass, "p-4 sm:p-5")}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#E8F7FE] px-3 py-1 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/20 dark:text-sky-300">
              {badgeLabel}
            </span>
            <h3 className="mt-2 text-[18px] leading-snug text-[#100F3E] dark:text-white sm:text-[20px]">
              {part.partTitle}
            </h3>
            {part.instruction ? (
              <p className="mt-1 text-[13px] font-medium text-slate-500 dark:text-slate-400">
                {part.instruction}
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-[12px] font-extrabold text-slate-600 dark:bg-white/10 dark:text-slate-300">
              {submitted
                ? `${correctCount}/${totalQuestions} (${accuracyPct}%)`
                : `${answeredCount}/${totalQuestions} ${lang === "vi" ? "câu" : "answered"}`}
            </span>
            {submitted ? (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-full border-2 border-[#E5E5E5] bg-white px-3 py-1 text-[12px] font-bold text-slate-600 transition hover:border-[#1CB0F6] hover:text-[#129BDC] dark:border-white/15 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === "vi" ? "Làm lại" : "Retry"}</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Post-Submit Score Highlight */}
        {submitted ? (
          <div className={cn(tadvTintClass, "mt-4 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between")}>
            <div>
              <p className="text-[15px] font-black text-[#100F3E] dark:text-white">
                {lang === "vi"
                  ? `Bạn trả lời đúng ${correctCount}/${totalQuestions} câu (${accuracyPct}%)`
                  : `You scored ${correctCount}/${totalQuestions} (${accuracyPct}%)`}
              </p>
              <p className="mt-0.5 text-[12.5px] font-medium text-[#0E7490] dark:text-sky-200">
                {lang === "vi"
                  ? "Xem giải thích chi tiết từng câu bên dưới để rút kinh nghiệm ngay."
                  : "Review detailed explanations below to reinforce what you learned."}
              </p>
            </div>
            {onNextStep && nextStepLabel ? (
              <button
                type="button"
                onClick={onNextStep}
                className="lp-btn lp-btn--primary lp-btn--sm shrink-0"
              >
                <span>{nextStepLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Shared Audio Player for Part 1 & Part 2 */}
      {part.audioUrl ? (
        <div className="rounded-[16px] border-2 border-sky-100 bg-[#F4FBFF] p-4 dark:border-sky-500/15 dark:bg-sky-500/[0.06]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[13px] font-extrabold text-[#100F3E] dark:text-sky-200">
              <Headphones className="h-4 w-4 text-[#1CB0F6]" aria-hidden="true" />
              <span>
                {lang === "vi"
                  ? `Audio nghe chuẩn · Part ${partNumber}`
                  : `Listening Audio · Part ${partNumber}`}
              </span>
            </div>
            {sharedTranscript ? (
              <button
                type="button"
                onClick={() => setShowSharedTranscript((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11.5px] font-bold text-[#129BDC] ring-1 ring-[#BAE6FD] transition hover:bg-sky-50 dark:bg-slate-900 dark:text-sky-300 dark:ring-sky-500/30"
              >
                {showSharedTranscript ? (
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {showSharedTranscript
                    ? lang === "vi"
                      ? "Ẩn lời thoại"
                      : "Hide transcript"
                    : lang === "vi"
                      ? "Xem lời thoại"
                      : "Show transcript"}
                </span>
              </button>
            ) : null}
          </div>

          <audio
            controls
            preload="metadata"
            src={toMediaUrl(part.audioUrl)}
            className="mt-3 h-10 w-full"
          />

          {sharedTranscript && showSharedTranscript ? (
            <div className="mt-3 max-h-[260px] overflow-y-auto rounded-[12px] bg-white/90 p-3.5 text-[13px] leading-6 text-slate-700 whitespace-pre-line dark:bg-slate-900/90 dark:text-slate-200">
              {sharedTranscript}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Shared Reading Passage for Part 6 */}
      {part.passage ? (
        <div className={cn(tadvCardClass, "p-5 sm:p-6")}>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#129BDC] dark:text-sky-300">
            {lang === "vi" ? "Đoạn văn đọc hiểu" : "Reading Passage"}
          </p>
          <div className="mt-3 text-[14px] leading-7 text-slate-700 whitespace-pre-line dark:text-slate-200 sm:text-[15px]">
            {part.passage}
          </div>
        </div>
      ) : null}

      {/* Questions List */}
      <div className="space-y-4">
        {part.questions.map((q, index) => {
          const picked = answers[q.id]
          const isCorrect = picked === q.answer
          const optionEntries = Object.entries(q.options)
          const explain = cleanExplainText(q.explainAnswer)
          const hasIndividualTranscript = partNumber === 1 && Boolean(q.transcript)
          const showQScript = Boolean(shownQuestionScripts[q.id])

          return (
            <div
              key={q.id}
              className={cn(tadvCardClass, "p-4 sm:p-5")}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#129BDC] dark:text-sky-300">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8F7FE] text-[11px] dark:bg-sky-500/20">
                    {index + 1}
                  </span>
                  <span>
                    {lang === "vi" ? `Câu ${q.id}` : `Question ${q.id}`}
                  </span>
                </span>

                {hasIndividualTranscript ? (
                  <button
                    type="button"
                    onClick={() =>
                      setShownQuestionScripts((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 transition hover:bg-[#E8F7FE] hover:text-[#129BDC] dark:bg-white/10 dark:text-slate-300"
                  >
                    {showQScript ? (
                      <EyeOff className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>
                      {showQScript
                        ? lang === "vi"
                          ? "Ẩn lời thoại"
                          : "Hide script"
                        : lang === "vi"
                          ? "Xem lời thoại"
                          : "Show script"}
                    </span>
                  </button>
                ) : null}
              </div>

              {/* Part 1 Individual Transcript */}
              {hasIndividualTranscript && showQScript && q.transcript ? (
                <div className="mt-3 rounded-[12px] bg-slate-50 p-3 text-[13px] leading-6 text-slate-700 whitespace-pre-line dark:bg-slate-800 dark:text-slate-200">
                  {q.transcript}
                </div>
              ) : null}

              {/* Part 5 Notice / Sign Real Image */}
              {q.imageUrl ? (
                <div className="mt-3 overflow-hidden rounded-[12px] border-2 border-[#E5E5E5] bg-slate-50 p-2 dark:border-white/10 dark:bg-slate-800">
                  <img
                    src={toMediaUrl(q.imageUrl)}
                    alt={
                      q.imageAlt ??
                      `${lang === "vi" ? "Hình minh họa câu" : "Question image"} ${q.id}`
                    }
                    loading="lazy"
                    className="mx-auto max-h-[260px] w-auto rounded-[12px] object-contain"
                  />
                </div>
              ) : null}

              <p className="mt-3 text-[14.5px] font-bold leading-6 text-[#100F3E] dark:text-white">
                {q.question}
              </p>

              {/* Options */}
              <div
                className={cn(
                  "mt-3 grid grid-cols-1 gap-2",
                  optionEntries.length >= 4 && "sm:grid-cols-2",
                )}
              >
                {optionEntries.map(([key, text]) => {
                  const isSelected = picked === key
                  const isRightOpt = key === q.answer

                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: key }))}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-[12px] border-2 px-3.5 py-2.5 text-left text-[15px] font-bold leading-6 transition",
                        !submitted &&
                          !isSelected &&
                          "border-slate-200/80 bg-white text-slate-700 hover:border-[#1CB0F6] hover:bg-[#F0F9FF] dark:border-white/10 dark:bg-slate-800 dark:text-slate-200",
                        !submitted &&
                          isSelected &&
                          "border-[#1CB0F6] bg-[#E8F7FE] text-[#129BDC] dark:border-sky-400 dark:bg-sky-500/20 dark:text-sky-200",
                        submitted &&
                          isRightOpt &&
                          "border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-500/60 dark:bg-emerald-500/15 dark:text-emerald-200",
                        submitted &&
                          isSelected &&
                          !isRightOpt &&
                          "border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500/60 dark:bg-rose-500/15 dark:text-rose-200",
                        submitted &&
                          !isSelected &&
                          !isRightOpt &&
                          "border-slate-100 bg-slate-50/70 text-slate-400 dark:border-white/5 dark:bg-white/[0.02] dark:text-slate-500",
                      )}
                    >
                      <span className="flex items-start gap-2">
                        <span className="font-extrabold">{key}.</span>
                        <span>{text}</span>
                      </span>
                      {submitted && isRightOpt ? (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                      ) : null}
                      {submitted && isSelected && !isRightOpt ? (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />
                      ) : null}
                    </button>
                  )
                })}
              </div>

              {/* Explanation after Submit */}
              {submitted ? (
                <div
                  className={cn(
                    "mt-3 rounded-[12px] border px-3.5 py-2.5 text-[13px] leading-5",
                    isCorrect
                      ? "border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200"
                      : "border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200",
                  )}
                >
                  <p className="font-extrabold">
                    {isCorrect
                      ? lang === "vi"
                        ? `Chính xác! Đáp án ${q.answer}`
                        : `Correct! Answer ${q.answer}`
                      : lang === "vi"
                        ? `Đáp án đúng: ${q.answer}`
                        : `Correct answer: ${q.answer}`}
                  </p>
                  {explain ? <p className="mt-1">{explain}</p> : null}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>

      {/* Bottom Submit / Next Action Bar */}
      <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            className="lp-btn lp-btn--primary lp-btn--block h-12 text-[14.5px] sm:w-auto sm:px-8"
          >
            <span>
              {lang === "vi"
                ? `Nộp bài & Chấm điểm (${answeredCount}/${totalQuestions})`
                : `Submit & Grade (${answeredCount}/${totalQuestions})`}
            </span>
          </button>
        ) : (
          <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleReset}
              className="lp-btn lp-btn--secondary h-11 text-[13.5px]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{lang === "vi" ? "Làm lại Part này" : "Retry this Part"}</span>
            </button>
            {onNextStep && nextStepLabel ? (
              <button
                type="button"
                onClick={onNextStep}
                className="lp-btn lp-btn--primary h-11 text-[13.5px]"
              >
                <span>{nextStepLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  )
}
