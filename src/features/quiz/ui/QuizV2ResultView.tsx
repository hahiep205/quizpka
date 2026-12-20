import { memo } from "react"
import { ArrowLeft, Eye, Play, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatTime } from "@/features/quiz/lib/quizHelpers"
import { formatPromptText } from "@/features/quiz/lib/formatPrompt"
import type { Question } from "@/features/quiz/model/quiz.types"
import { ResultStamp } from "@/features/quiz/ui/ResultStamp"
import { quizCopy } from "@/shared/i18n"
import "./QuizV2Styles.css"

type QuizCopy = (typeof quizCopy)["en" | "vi"]

export type RetryHistoryEntry = {
  correct: number
  total: number
  accuracy: number
}

export type QuizV2ResultViewProps = {
  t: QuizCopy
  examTitle: string
  subjectCode: string
  modeLabel: string
  resultTitle: string
  isHard: boolean
  showStamp: boolean
  showReview: boolean
  elapsedSeconds: number
  totalQuestions: number
  // Standard stats
  score10: number
  correct: number
  wrong: number
  skipped: number
  accuracy: number
  progress: number
  wrongCount: number
  retryHistory: RetryHistoryEntry[]
  // Practice Hard stats
  hardMastered: number
  hardCompletedAll: boolean
  hardTotalWrong: number
  hardTotalAnswers: number
  hardProgress: number
  hardWeakQuestions: Question[]
  hardWrongCounts: Record<string, number>
  // Sync status
  syncError: string | null
  // Callbacks
  onExit: () => void
  onRetryWrong: () => void
  onReview: () => void
  onHardRestart: () => void
  onHardContinue: () => void
}

export const QuizV2ResultView = memo(function QuizV2ResultView(props: QuizV2ResultViewProps) {
  const {
    t,
    examTitle,
    subjectCode,
    modeLabel,
    resultTitle,
    isHard,
    showStamp,
    showReview,
    elapsedSeconds,
    totalQuestions,
    score10,
    correct,
    wrong,
    skipped,
    accuracy,
    progress,
    wrongCount,
    retryHistory,
    hardMastered,
    hardCompletedAll,
    hardTotalWrong,
    hardTotalAnswers,
    hardProgress,
    hardWeakQuestions,
    hardWrongCounts,
    syncError,
    onExit,
    onRetryWrong,
    onReview,
    onHardRestart,
    onHardContinue,
  } = props

  return (
    <div className="qv2-stage">
      <main className="qv2-result-main">
        <div className="qv2-result-card">
          {/* Overlapping Mode Pill matching /practicev2 counter pill */}
          <div className="qv2-counter-pill uppercase tracking-[0.08em]">
            {modeLabel}
          </div>

          <div className="qv2-result-header">
            <div className="min-w-0 flex-1">
              <h1 className="qv2-result-title">{resultTitle}</h1>
              <p className="qv2-result-subtitle">{examTitle}</p>
              {isHard && !hardCompletedAll ? (
                <p className="mt-2 inline-flex items-center rounded-full border border-[#1CB0F6]/30 bg-[#1CB0F6]/15 px-3 py-1 text-[12.5px] font-bold text-[#7DD3FC]">
                  {totalQuestions - hardMastered} {t.hardRemaining}
                </p>
              ) : null}
            </div>

            <div className="qv2-score-box shrink-0">
              <p className="relative z-[1] text-[11.5px] font-extrabold uppercase tracking-[0.08em] text-sky-100/90">
                {isHard ? t.mastered : t.score}
              </p>
              <p className="qv2-score-value mt-1">
                {isHard ? hardMastered : score10.toFixed(1)}
                <span className="text-[18px] font-bold text-sky-100/80">
                  /{isHard ? totalQuestions : 10}
                </span>
              </p>
            </div>
          </div>

          {/* Stats grid + optional Exam Stamp */}
          <div className="relative mt-6">
            {isHard ? (
              <div className="qv2-stats-grid qv2-stats-grid--4">
                <V2StatTile label={t.wrongCount} value={`${hardTotalWrong}`} tone="rose" />
                <V2StatTile label={t.totalAnswers} value={`${hardTotalAnswers}`} />
                <V2StatTile label={t.duration} value={formatTime(elapsedSeconds)} tone="sky" />
                <V2StatTile label={t.progress} value={`${hardProgress}%`} tone="brand" />
              </div>
            ) : (
              <div className="qv2-stats-grid qv2-stats-grid--6">
                <V2StatTile label={t.correct} value={`${correct}`} tone="emerald" />
                <V2StatTile label={t.wrong} value={`${wrong}`} tone="rose" />
                <V2StatTile label={t.skipped} value={`${skipped}`} tone="muted" />
                <V2StatTile label={t.accuracy} value={`${accuracy}%`} tone="sky" />
                <V2StatTile label={t.duration} value={formatTime(elapsedSeconds)} tone="sky" />
                <V2StatTile label={t.progress} value={`${progress}%`} tone="brand" />
              </div>
            )}
            {!isHard && showStamp ? <ResultStamp score={score10} /> : null}
          </div>

          {/* Retry history (Standard) */}
          {!isHard && subjectCode !== "TADV01" && retryHistory.length > 0 ? (
            <div className="mt-6 rounded-[12px] border border-[#1CB0F6]/25 bg-[#0e1e3a]/90 p-4">
              <p className="mb-2 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#7DD3FC]">
                {t.progress}
              </p>
              <div className="space-y-1.5 text-[13px] font-semibold leading-5 text-sky-100/90">
                {retryHistory.map((h, i) => (
                  <div key={i} className="flex justify-between">
                    <span>{t.attempt} {i + 1}</span>
                    <span className="tabular-nums">{h.correct}/{h.total} ({h.accuracy}%)</span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-sky-300/15 pt-2 font-extrabold text-[#1CB0F6]">
                  <span>{t.current}</span>
                  <span className="tabular-nums">{correct}/{totalQuestions} ({accuracy}%)</span>
                </div>
              </div>
            </div>
          ) : null}

          {/* Weak questions (Practice Hard) */}
          {isHard && hardWeakQuestions.length > 0 ? (
            <div className="mt-6 rounded-[12px] border border-amber-400/30 bg-amber-500/10 p-4">
              <p className="mb-2.5 text-[12.5px] font-extrabold uppercase tracking-[0.06em] text-amber-300">
                {t.hardWeakTitle}
              </p>
              <div className="space-y-2.5">
                {hardWeakQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-[10px] border border-amber-400/20 bg-[#0b1529]/90 px-3.5 py-2.5"
                  >
                    <p className="whitespace-pre-line text-[13px] font-bold leading-5 text-white">
                      {formatPromptText(q.prompt)}
                    </p>
                    <p className="mt-1 text-[12px] font-semibold text-emerald-300">
                      <span className="font-extrabold">{t.rightAnswer}:</span>{" "}
                      {q.correctIndex === undefined
                        ? q.acceptedAnswers?.join(" / ")
                        : `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`}
                    </p>
                    <p className="mt-0.5 text-[12px] font-semibold text-amber-300">
                      {t.wrongCount}: {hardWrongCounts[q.id]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Tạm ẩn cảnh báo đồng bộ lịch sử trên /resultv2 (giữ prop syncError để bật lại sau) */}
          {void syncError}

          {/* Actions */}
          <div className="qv2-result-actions">
            <button type="button" className="qv2-pill-btn" onClick={onExit}>
              <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} />
              {t.backDocs}
            </button>

            {isHard ? (
              hardCompletedAll ? (
                <>
                  <button type="button" className="qv2-pill-btn" onClick={onHardRestart}>
                    <RotateCcw className="h-4 w-4 shrink-0" strokeWidth={2} />
                    {t.retry}
                  </button>
                  <button type="button" className="qv2-pill-btn qv2-pill-btn--primary" onClick={onReview}>
                    <Eye className="h-4 w-4 shrink-0" strokeWidth={2} />
                    {t.review}
                  </button>
                </>
              ) : (
                <button type="button" className="qv2-pill-btn qv2-pill-btn--primary" onClick={onHardContinue}>
                  <Play className="h-4 w-4 shrink-0" strokeWidth={2} />
                  {t.continue}
                </button>
              )
            ) : (
              <>
                {showReview ? (
                  <button type="button" className="qv2-pill-btn" onClick={onReview}>
                    <Eye className="h-4 w-4 shrink-0" strokeWidth={2} />
                    {t.review}
                  </button>
                ) : null}
                {subjectCode !== "TADV01" ? (
                  wrongCount > 0 ? (
                    <button
                      type="button"
                      className="qv2-pill-btn qv2-pill-btn--primary"
                      onClick={onRetryWrong}
                    >
                      <RotateCcw className="h-4 w-4 shrink-0" strokeWidth={2} />
                      {t.retryWrong} ({wrongCount})
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="qv2-pill-btn qv2-pill-btn--primary"
                      disabled
                      title={t.allCorrect}
                    >
                      <RotateCcw className="h-4 w-4 shrink-0" strokeWidth={2} />
                      {t.retryWrong}
                    </button>
                  )
                ) : null}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  )
})

const V2StatTile = memo(function V2StatTile({
  label,
  value,
  tone = "default",
}: {
  label: string
  value: string
  tone?: "default" | "emerald" | "rose" | "sky" | "brand" | "muted"
}) {
  return (
    <div className="qv2-stat-tile">
      <p className="qv2-stat-label">{label}</p>
      <p
        className={cn(
          "qv2-stat-value",
          tone === "emerald" && "text-emerald-300",
          tone === "rose" && "text-rose-300",
          tone === "sky" && "text-[#7DD3FC]",
          tone === "brand" && "text-[#1CB0F6]",
          tone === "muted" && "text-slate-300"
        )}
      >
        {value}
      </p>
    </div>
  )
})
