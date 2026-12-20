import { useEffect, useMemo, useState } from "react"
import { Check, Minus, Sparkles, X } from "lucide-react"
import { Dialog } from "@/components/ui/dialog"
import type { Question, AnswerValue } from "@/features/quiz/model/quiz.types"
import { isAnswerCorrect } from "@/features/quiz/lib/quizHelpers"
import { guardQuizContentCopy } from "@/features/quiz/lib/copyGuard"
import { DetailedAnalysisContent } from "@/features/quiz/ui/DetailedAnalysisContent"
import { formatPromptText } from "@/features/quiz/lib/formatPrompt"
import { MathText } from "@/components/MathText"
import { quizCopy } from "@/shared/i18n"
import { cn, modalBodyClass, modalFooterClass, modalFrameClass, modalHeaderClass } from "@/lib/utils"

type ReviewFilter = "all" | "correct" | "wrong" | "skipped"

export function ReviewPanel({ t, questions, answers, initialQuestionId, filteredQuestionIds, numberMap, variant = "basic", onClose }: {
  t: (typeof quizCopy)["en" | "vi"]
  questions: Question[]
  answers: Record<string, AnswerValue>
  initialQuestionId?: string
  filteredQuestionIds?: string[]
  numberMap?: Map<string, number>
  variant?: "basic" | "v2"
  onClose: () => void
}) {
  const visibleQuestions = useMemo(
    () => (filteredQuestionIds ? questions.filter((q) => filteredQuestionIds.includes(q.id)) : questions),
    [filteredQuestionIds, questions]
  )
  const [filter, setFilter] = useState<ReviewFilter>("all")
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    if (!initialQuestionId) return {}
    const initial: Record<string, boolean> = {}
    const target = questions.find((q) => q.id === initialQuestionId)
    if (target?.detailedExplanation) initial[target.id] = true
    return initial
  })

  useEffect(() => {
    if (!initialQuestionId) return
    const el = document.getElementById(`review-question-${initialQuestionId}`)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" })
  }, [initialQuestionId])

  const v2FilteredQuestions = useMemo(() => {
    if (variant !== "v2" || filter === "all") return visibleQuestions
    return visibleQuestions.filter((q) => {
      const selected = answers[q.id]
      const isSkipped = selected === undefined || selected === ""
      if (filter === "skipped") return isSkipped
      const ok = !isSkipped && isAnswerCorrect(q, selected)
      return filter === "correct" ? ok : !isSkipped && !ok
    })
  }, [answers, filter, variant, visibleQuestions])

  const v2Counts = useMemo(() => {
    if (variant !== "v2") return null
    let correct = 0
    let wrong = 0
    let skipped = 0
    for (const q of visibleQuestions) {
      const selected = answers[q.id]
      if (selected === undefined || selected === "") skipped++
      else if (isAnswerCorrect(q, selected)) correct++
      else wrong++
    }
    return { all: visibleQuestions.length, correct, wrong, skipped }
  }, [answers, variant, visibleQuestions])

  if (variant === "v2") {
    const counts = v2Counts!
    const filterTabs: Array<{ id: ReviewFilter; label: string; count: number }> = [
      { id: "all", label: `${t.progress === "Tiến độ" ? "Tất cả" : "All"}`, count: counts.all },
      { id: "correct", label: t.correct, count: counts.correct },
      { id: "wrong", label: t.wrong, count: counts.wrong },
      { id: "skipped", label: t.skipped, count: counts.skipped },
    ]
    return (
      <Dialog
        open
        onClose={onClose}
        title={t.review}
        closeLabel={t.closeReview}
        className="z-[100] bg-[#020617]/80"
        panelClassName="flex max-h-[calc(100dvh_-_1.5rem)] w-full max-w-[820px] flex-col overflow-hidden rounded-[16px] border border-sky-300/20 bg-[#0c162a] text-white shadow-[0_24px_60px_rgba(2,6,23,0.8)] sm:max-h-[calc(100dvh_-_2.5rem)]"
      >
        {/* Sticky V2 Header + Filter Pills */}
        <div className="shrink-0 border-b border-sky-300/12 bg-[#091224] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <h3 className="truncate text-[17px] font-extrabold tracking-[-0.01em] text-white sm:text-[19px]">
                {t.review}
              </h3>
              <span className="rounded-full border border-[#1CB0F6]/35 bg-[#1CB0F6]/15 px-2.5 py-0.5 text-[11.5px] font-extrabold tabular-nums text-[#7DD3FC]">
                {v2FilteredQuestions.length}/{counts.all}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeReview}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] border border-sky-300/15 bg-white/5 text-sky-100 transition-colors hover:bg-white/10"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
            {filterTabs.map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-[9px] border px-2.5 py-1 text-[12px] font-bold transition-colors",
                    active
                      ? "border-[#1CB0F6]/70 bg-[#1CB0F6]/20 text-[#7DD3FC]"
                      : "border-sky-300/12 bg-white/[0.04] text-sky-200/75 hover:bg-white/[0.08]"
                  )}
                  style={{ touchAction: "manipulation" }}
                >
                  <span>{tab.label}</span>
                  <span className="rounded-full bg-white/10 px-1.5 py-0.2 text-[10.5px] tabular-nums">
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Scrollable Question Review List */}
        <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {v2FilteredQuestions.length === 0 ? (
            <div className="flex min-h-[160px] items-center justify-center rounded-[12px] border border-sky-300/12 bg-[#081122] px-4 text-center text-[13.5px] font-semibold text-sky-200/70">
              {t.progress === "Tiến độ" ? "Không có câu hỏi nào trong mục này." : "No questions in this filter."}
            </div>
          ) : (
            v2FilteredQuestions.map((question, index) => {
              const selected = answers[question.id]
              const isSkipped = selected === undefined || selected === ""
              const isCorrect = !isSkipped && isAnswerCorrect(question, selected)
              const questionNumber = numberMap?.get(question.id) ?? index + 1
              return (
                <article
                  key={question.id}
                  id={`review-question-${question.id}`}
                  className="select-none rounded-[13px] border border-sky-300/14 bg-[#101e3a]/90 p-4 shadow-[0_4px_14px_rgba(2,6,23,0.35)] sm:p-5"
                  style={{ contentVisibility: "auto", containIntrinsicSize: "180px" }}
                  onCopy={guardQuizContentCopy}
                  onCut={guardQuizContentCopy}
                  onDragStart={guardQuizContentCopy}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#1CB0F6]/30 bg-[#070e1d] px-2.5 py-0.5 text-[11.5px] font-extrabold uppercase tracking-[0.06em] text-[#7DD3FC]">
                      {t.question} {questionNumber}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold",
                        isCorrect
                          ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                          : isSkipped
                            ? "border-slate-400/25 bg-slate-500/15 text-slate-300"
                            : "border-rose-400/35 bg-rose-500/15 text-rose-300"
                      )}
                    >
                      {isCorrect ? (
                        <Check className="h-3 w-3" strokeWidth={3} />
                      ) : isSkipped ? (
                        <Minus className="h-3 w-3" strokeWidth={3} />
                      ) : (
                        <X className="h-3 w-3" strokeWidth={3} />
                      )}
                      {isCorrect ? t.correct : isSkipped ? t.skipped : t.wrong}
                    </span>
                  </div>

                  <p className="mt-2.5 whitespace-pre-line text-[14.5px] font-semibold leading-6 text-white sm:text-[15.5px]">
                    <MathText text={formatPromptText(question.prompt)} />
                  </p>

                  <div className="mt-3.5 space-y-2 text-[13px] leading-6">
                    <div
                      className={cn(
                        "rounded-[10px] border px-3.5 py-2.5",
                        isCorrect
                          ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-100"
                          : isSkipped
                            ? "border-sky-300/12 bg-[#081122] text-sky-200/75"
                            : "border-rose-400/30 bg-rose-500/10 text-rose-100"
                      )}
                    >
                      <span className="font-extrabold text-white">{t.yourAnswer}: </span>
                      {selected === undefined || selected === "" ? (
                        t.noAnswer
                      ) : typeof selected === "string" ? (
                        <MathText text={selected} />
                      ) : (
                        <>
                          <span>{`${String.fromCharCode(65 + selected)}. `}</span>
                          <MathText text={question.options[selected]} />
                        </>
                      )}
                    </div>

                    <div className="rounded-[10px] border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2.5 font-semibold text-emerald-200">
                      <span className="font-extrabold text-emerald-300">{t.rightAnswer}: </span>
                      {question.correctIndex === undefined ? (
                        question.acceptedAnswers?.join(" / ")
                      ) : (
                        <>
                          <span>{`${String.fromCharCode(65 + question.correctIndex)}. `}</span>
                          <MathText text={question.options[question.correctIndex]} />
                        </>
                      )}
                    </div>

                    {question.explanation ? (
                      <div className="rounded-[10px] border border-sky-300/15 bg-[#081122] px-3.5 py-2.5 text-sky-100/90">
                        <span className="font-extrabold text-[#1CB0F6]">{t.explanation}: </span>
                        <span className="whitespace-pre-line">
                          <MathText text={question.explanation} />
                        </span>
                      </div>
                    ) : null}

                    {question.detailedExplanation ? (
                      <div className="overflow-hidden rounded-[12px] border border-sky-300/20 bg-[#081122]">
                        <button
                          type="button"
                          onClick={() => setExpanded((prev) => ({ ...prev, [question.id]: !prev[question.id] }))}
                          className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-white/[0.04]"
                          aria-expanded={!!expanded[question.id]}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1CB0F6]/20 text-[#7DD3FC]">
                              <Sparkles className="h-3.5 w-3.5" />
                            </span>
                            <span className="text-[13px] font-bold text-white">
                              {t.detailedExplanation}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="ml-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-sky-300/20 bg-white/5 text-[15px] font-bold leading-none text-sky-200"
                          >
                            {expanded[question.id] ? "−" : "+"}
                          </span>
                        </button>
                        {expanded[question.id] ? (
                          <div className="border-t border-sky-300/15 bg-[#060d1c] px-4 py-4 text-sky-100">
                            <DetailedAnalysisContent content={question.detailedExplanation} t={t} />
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              )
            })
          )}
        </div>

        {/* Sticky V2 Footer */}
        <div className="shrink-0 border-t border-sky-300/12 bg-[#091224] px-4 py-3.5 sm:px-6">
          <button
            type="button"
            className="qv2-pill-btn qv2-pill-btn--primary w-full py-2.5"
            onClick={onClose}
          >
            {t.closeReview}
          </button>
        </div>
      </Dialog>
    )
  }

  return (
    <Dialog open onClose={onClose} title={t.review} closeLabel={t.closeReview} className="z-[100]" panelClassName={cn("max-w-[760px] rounded-[16px] border-2 border-[#E5E5E5] bg-white shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900", modalFrameClass)}>
        <div className={modalHeaderClass}>
          <h3 className="lp-modal-title text-[20px]">{t.review}</h3>
          <button type="button" onClick={onClose} className="lp-btn lp-btn--secondary lp-btn--icon"><X className="h-4 w-4" strokeWidth={2} /></button>
        </div>
        <div className={cn(modalBodyClass, "space-y-4")}>
          {visibleQuestions.map((question, index) => {
            const selected = answers[question.id]
            const questionNumber = numberMap?.get(question.id) ?? index + 1
            return (
              <div
                key={question.id}
                id={`review-question-${question.id}`}
                className="select-none rounded-[12px] border-2 border-[#E5E5E5] bg-[#F6F7FB] p-4 dark:border-white/10 dark:bg-white/5"
                onCopy={guardQuizContentCopy}
                onCut={guardQuizContentCopy}
                onDragStart={guardQuizContentCopy}
              >
                <p className="lp-label text-[12px] uppercase tracking-[0.12em]">{t.question} {questionNumber}</p>
                <p className="lp-card-title mt-2 whitespace-pre-line text-[15px] leading-6"><MathText text={formatPromptText(question.prompt)} /></p>
                <div className="mt-3 space-y-2 text-[13px] leading-6">
                  <p className="lp-card-desc"><span className="font-extrabold text-[#100F3E] dark:text-white">{t.yourAnswer}:</span>{" "}{selected === undefined ? t.noAnswer : typeof selected === "string" ? <MathText text={selected} /> : <><span>{`${String.fromCharCode(65 + selected)}. `}</span><MathText text={question.options[selected]} /></>}</p>
                  <p className="font-semibold text-emerald-700 dark:text-emerald-300"><span className="font-extrabold">{t.rightAnswer}:</span>{" "}{question.correctIndex === undefined ? question.acceptedAnswers?.join(" / ") : <><span>{`${String.fromCharCode(65 + question.correctIndex)}. `}</span><MathText text={question.options[question.correctIndex]} /></>}</p>
                  {question.explanation ? (<p className="lp-modal-desc whitespace-pre-line text-[#100F3E] dark:text-sky-100"><span className="font-extrabold text-[#1CB0F6]">{t.explanation}:</span>{" "}<MathText text={question.explanation} /></p>) : null}
                  {question.detailedExplanation ? (
                    <div className="overflow-hidden rounded-[16px] border-2 border-[#B3E5FC] bg-white shadow-[0_2px_0_#DCDCDC] dark:border-sky-500/30 dark:bg-slate-900">
                      <button
                        type="button"
                        onClick={() => setExpanded((prev) => ({ ...prev, [question.id]: !prev[question.id] }))}
                        className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors ${expanded[question.id] ? "bg-[#E8F7FE] dark:bg-sky-500/10" : "bg-white hover:bg-[#F6F7FB] dark:bg-slate-900 dark:hover:bg-white/5"}`}
                        aria-expanded={!!expanded[question.id]}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8F7FE] text-[#1CB0F6] dark:bg-sky-500/20 dark:text-sky-300">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles h-3 w-3" aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path><path d="M20 2v4"></path><path d="M22 4h-4"></path><circle cx="4" cy="20" r="2"></circle></svg>
                          </span>
                          <span className="text-[13px] font-extrabold tracking-[-0.01em] text-[#100F3E] dark:text-white">
                            {t.detailedExplanation}
                          </span>
                        </span>
                        <span
                          className={`ml-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[16px] font-bold leading-none transition-all ${expanded[question.id] ? "border-[#1CB0F6] bg-[#1CB0F6] text-white shadow-[0_2px_0_#189CD8] dark:border-[#1CB0F6]" : "border-[#E5E5E5] bg-white text-[#1CB0F6] dark:border-white/15 dark:bg-white/10 dark:text-white"}`}
                        >
                          {expanded[question.id] ? "−" : "+"}
                        </span>
                      </button>
                      {expanded[question.id] ? (
                        <div className="border-t-2 border-[#B3E5FC] bg-[#F6F7FB] px-4 py-4 dark:border-sky-500/20 dark:bg-white/5">
                          <DetailedAnalysisContent content={question.detailedExplanation} t={t} />
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
        <div className={modalFooterClass}>
          <button type="button" className="lp-btn lp-btn--primary lp-btn--sm lp-btn--block" onClick={onClose}>{t.closeReview}</button>
        </div>
    </Dialog>
  )
}
