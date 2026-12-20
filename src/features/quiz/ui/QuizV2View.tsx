import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  LayoutGrid,
  Sparkles,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { formatTime, isAnswerCorrect } from "@/features/quiz/lib/quizHelpers"
import { guardQuizContentCopy } from "@/features/quiz/lib/copyGuard"
import { formatPromptText } from "@/features/quiz/lib/formatPrompt"
import { stripPart6GroupSuffix, type PartNavigationItem, type ToeicGroup, type ToeicTwoLevelData } from "@/features/quiz/lib/quizGrouping"
import type { AnswerValue, Question } from "@/features/quiz/model/quiz.types"
import { MathText } from "@/components/MathText"
import { DetailedAnalysisContent } from "@/features/quiz/ui/DetailedAnalysisContent"
import { QuestionReport } from "@/features/quiz/ui/QuestionReport"
import { quizCopy } from "@/shared/i18n"
import "./QuizV2Styles.css"

type Lang = "en" | "vi"
type QuizCopy = (typeof quizCopy)["en" | "vi"]

export type QuizV2ViewProps = {
  lang: Lang
  t: QuizCopy
  examTitle: string
  subjectName: string
  modeLabel: string
  signedIn: boolean
  isHard: boolean
  isPractice: boolean
  timed: boolean
  secondsLeft: number
  answeredCount: number
  progress: number
  totalQuestions: number
  transitionKey: number
  // Active question(s)
  questions: Question[]
  partQuestions: Question[]
  partImageVisibility: Map<string, boolean>
  questionNumberMap: Map<string, number>
  answers: Record<string, AnswerValue>
  partQuestionIds: Set<string>
  // Practice Hard specific
  hardCurrent?: Question
  hardSelected?: AnswerValue
  hardMastered: number
  hardQueueLength: number
  // Navigation & sidebar
  previousPartIndex: number | undefined
  nextPartIndex: number | undefined
  showPartNavigation: boolean
  partNavigationItems: PartNavigationItem[]
  currentPartStartIndex: number
  isToeic: boolean
  isSinglePartToeic: boolean
  isTwoLevelToeic: boolean
  toeicGroups: ToeicGroup[]
  toeicTwoLevelData: ToeicTwoLevelData | null
  showQuestionGrid: boolean
  // Detail accordion
  openDetailId: string | null
  onToggleDetail: (questionId: string) => void
  // Callbacks
  onAnswer: (questionId: string, answer: AnswerValue) => void
  onHardAnswer: (questionId: string, answer: AnswerValue) => void
  onHardNext: () => void
  onGoToQuestion: (index: number) => void
  onFinish: () => void
  onExit: () => void
  onZoomImage: (url: string) => void
}

export const QuizV2View = memo(function QuizV2View(props: QuizV2ViewProps) {
  const {
    lang,
    t,
    examTitle,
    subjectName,
    modeLabel,
    signedIn,
    isHard,
    isPractice,
    timed,
    secondsLeft,
    answeredCount,
    progress,
    totalQuestions,
    transitionKey,
    questions,
    partQuestions,
    partImageVisibility,
    questionNumberMap,
    answers,
    partQuestionIds,
    hardCurrent,
    hardSelected,
    hardMastered,
    hardQueueLength,
    previousPartIndex,
    nextPartIndex,
    showPartNavigation,
    partNavigationItems,
    currentPartStartIndex,
    isTwoLevelToeic,
    toeicTwoLevelData,
    showQuestionGrid,
    openDetailId,
    onToggleDetail,
    onAnswer,
    onHardAnswer,
    onHardNext,
    onGoToQuestion,
    onFinish,
    onExit,
    onZoomImage,
  } = props

  const [drawerOpen, setDrawerOpen] = useState(false)
  const openDrawer = useCallback(() => setDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  const activeQuestions = useMemo(
    () => (isHard ? (hardCurrent ? [hardCurrent] : []) : partQuestions),
    [hardCurrent, isHard, partQuestions]
  )
  const mediaQuestion = isHard ? hardCurrent : partQuestions[0]
  const hardAnswered = hardSelected !== undefined
  const isSingleQuestion = activeQuestions.length === 1
  const clampedProgress = Math.max(0, Math.min(100, progress))

  return (
    <div className="qv2-stage">
      {/* Subtle dark top chrome */}
      <header className="qv2-topbar">
        <div className="qv2-topbar-inner">
          <div className="flex min-w-0 items-center gap-2">
            <button type="button" onClick={onExit} className="qv2-pill-btn shrink-0" aria-label={t.exit}>
              <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span className="qv2-topbar-label">{t.exit}</span>
            </button>
            <div className="qv2-topbar-meta">
              <span className="shrink-0 rounded-md bg-[#1CB0F6]/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#7DD3FC]">
                {modeLabel}
              </span>
              <span className="truncate text-[13px] font-semibold text-sky-100/80">{examTitle}</span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div className="qv2-timer-pill">
              <Clock3 className="h-3.5 w-3.5 shrink-0 text-[#1CB0F6]" strokeWidth={2} />
              <span>{timed ? formatTime(secondsLeft) : t.unlimited}</span>
            </div>

            {!isHard ? (
              <>
                <button
                  type="button"
                  onClick={openDrawer}
                  className="qv2-pill-btn"
                  aria-label={t.jump}
                  aria-expanded={drawerOpen}
                >
                  <LayoutGrid className="h-4 w-4 shrink-0 text-sky-300" strokeWidth={2} />
                  <span className="qv2-topbar-label">{t.jump}</span>
                </button>
                <button
                  type="button"
                  onClick={onFinish}
                  className="qv2-pill-btn qv2-pill-btn--primary"
                >
                  {t.finish}
                </button>
              </>
            ) : null}
          </div>
        </div>
        {/* GPU-composited progress bar (scaleX avoids layout reflow) */}
        <div className="qv2-progress-track">
          <div
            className="qv2-progress-fill"
            style={{ transform: `scaleX(${clampedProgress / 100})` }}
          />
        </div>
      </header>

      {/* Main centered stage — stays mounted across transitions */}
      <main
        className={cn(
          "quiz-question-panel qv2-main select-none",
          isSingleQuestion && "qv2-main--single"
        )}
        onCopy={guardQuizContentCopy}
        onCut={guardQuizContentCopy}
        onDragStart={guardQuizContentCopy}
      >
        {mediaQuestion ? <V2QuestionMedia question={mediaQuestion} t={t} lang={lang} /> : null}

        <div
          key={transitionKey}
          className={cn("qv2-sections-wrap", isSingleQuestion && "qv2-sections-wrap--single")}
        >
          {activeQuestions.map((question) => {
            const qNum = isHard ? hardMastered + 1 : (questionNumberMap.get(question.id) ?? 1)
            const selected = isHard ? hardSelected : answers[question.id]
            return (
              <V2QuestionSection
                key={question.id}
                question={question}
                questionNumber={qNum}
                totalQuestions={totalQuestions}
                selected={selected}
                isPractice={isHard || isPractice}
                locked={isHard && hardAnswered}
                showImage={isHard ? true : (partImageVisibility.get(question.id) ?? true)}
                t={t}
                detailOpen={openDetailId === question.id}
                onToggleDetail={onToggleDetail}
                onAnswer={isHard ? onHardAnswer : onAnswer}
                onZoomImage={onZoomImage}
                examTitle={examTitle}
                subjectName={subjectName}
                signedIn={signedIn}
              />
            )
          })}
        </div>

        {/* Bottom navigation controls */}
        <div className="qv2-bottom-nav">
          {isHard ? (
            <div className="flex w-full items-center justify-between gap-3">
              <span className="text-[13px] font-semibold text-sky-100/75">
                {t.mastered}: <strong className="text-[#7DD3FC]">{hardMastered}</strong> / {totalQuestions}
              </span>
              <button
                type="button"
                className="qv2-pill-btn qv2-pill-btn--primary"
                disabled={!hardAnswered}
                onClick={onHardNext}
              >
                {hardQueueLength === 1 ? t.complete : t.next}
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2} />
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                className="qv2-pill-btn"
                disabled={previousPartIndex === undefined}
                onClick={() => previousPartIndex !== undefined && onGoToQuestion(previousPartIndex)}
              >
                <ChevronLeft className="h-4 w-4 shrink-0" strokeWidth={2} />
                {t.previous}
              </button>

              {nextPartIndex === undefined ? (
                <button
                  type="button"
                  className="qv2-pill-btn qv2-pill-btn--primary"
                  onClick={onFinish}
                >
                  {t.finish}
                </button>
              ) : (
                <button
                  type="button"
                  className="qv2-pill-btn qv2-pill-btn--primary"
                  onClick={() => nextPartIndex !== undefined && onGoToQuestion(nextPartIndex)}
                >
                  {t.next}
                  <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2} />
                </button>
              )}
            </>
          )}
        </div>
      </main>

      {/* Slide-over Question Map Drawer */}
      {!isHard && drawerOpen ? (
        <V2QuestionDrawer
          t={t}
          answeredCount={answeredCount}
          totalQuestions={totalQuestions}
          progress={clampedProgress}
          showPartNavigation={showPartNavigation}
          partNavigationItems={partNavigationItems}
          currentPartStartIndex={currentPartStartIndex}
          isTwoLevelToeic={isTwoLevelToeic}
          toeicTwoLevelData={toeicTwoLevelData}
          showQuestionGrid={showQuestionGrid}
          questions={questions}
          answers={answers}
          partQuestionIds={partQuestionIds}
          questionNumberMap={questionNumberMap}
          onGoToQuestion={onGoToQuestion}
          onFinish={onFinish}
          onClose={closeDrawer}
        />
      ) : null}
    </div>
  )
})

const V2QuestionDrawer = memo(function V2QuestionDrawer({
  t,
  answeredCount,
  totalQuestions,
  progress,
  showPartNavigation,
  partNavigationItems,
  currentPartStartIndex,
  isTwoLevelToeic,
  toeicTwoLevelData,
  showQuestionGrid,
  questions,
  answers,
  partQuestionIds,
  questionNumberMap,
  onGoToQuestion,
  onFinish,
  onClose,
}: {
  t: QuizCopy
  answeredCount: number
  totalQuestions: number
  progress: number
  showPartNavigation: boolean
  partNavigationItems: PartNavigationItem[]
  currentPartStartIndex: number
  isTwoLevelToeic: boolean
  toeicTwoLevelData: ToeicTwoLevelData | null
  showQuestionGrid: boolean
  questions: Question[]
  answers: Record<string, AnswerValue>
  partQuestionIds: Set<string>
  questionNumberMap: Map<string, number>
  onGoToQuestion: (index: number) => void
  onFinish: () => void
  onClose: () => void
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation()
        onClose()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="qv2-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t.jump}
      onClick={onClose}
    >
      <aside className="qv2-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-sky-300/10 pb-3">
          <div>
            <p className="text-[14px] font-extrabold text-white">{t.jump}</p>
            <p className="text-[12px] text-sky-200/70">
              {answeredCount} / {totalQuestions} ({progress}%)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-300/15 bg-white/5 text-sky-100 hover:bg-white/10"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pr-1">
          {showPartNavigation && partNavigationItems.length > 0 ? (
            <div className="mb-4 space-y-1.5">
              {partNavigationItems.map((item) => {
                const active = item.startIndex === currentPartStartIndex
                return (
                  <button
                    key={item.startIndex}
                    type="button"
                    onClick={() => {
                      onGoToQuestion(item.startIndex)
                      onClose()
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-[12px] font-bold transition-colors",
                      active
                        ? "border-[#1CB0F6]/70 bg-[#1CB0F6]/20 text-white"
                        : "border-sky-300/10 bg-white/[0.04] text-sky-100/80 hover:bg-white/[0.08]"
                    )}
                  >
                    <span className="truncate">{item.label}</span>
                  </button>
                )
              })}
            </div>
          ) : null}

          {isTwoLevelToeic && toeicTwoLevelData ? (
            <div className="mb-4 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {toeicTwoLevelData.partList.map((part) => (
                  <button
                    key={part.partNum}
                    type="button"
                    onClick={() => {
                      onGoToQuestion(part.firstStart)
                      onClose()
                    }}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-[12px] font-bold transition-colors",
                      part.partNum === toeicTwoLevelData.selectedPartNum
                        ? "border-[#1CB0F6]/70 bg-[#1CB0F6]/25 text-white"
                        : "border-sky-300/10 bg-white/[0.04] text-sky-200/80 hover:bg-white/[0.08]"
                    )}
                  >
                    {part.partLabel}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {showQuestionGrid ? (
            <div className="qv2-drawer-grid">
              {questions.map((q, idx) => {
                const isCurrent = partQuestionIds.has(q.id)
                const answered = answers[q.id] !== undefined && answers[q.id] !== ""
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      onGoToQuestion(idx)
                      onClose()
                    }}
                    className={cn(
                      "qv2-drawer-tile flex h-10 items-center justify-center rounded-lg border text-[13px] font-bold transition-colors",
                      isCurrent
                        ? "border-[#1CB0F6] bg-[#1CB0F6]/25 text-[#7DD3FC] ring-1 ring-[#1CB0F6]/60"
                        : answered
                          ? "border-sky-400/40 bg-[#1f5689] text-white"
                          : "border-sky-300/10 bg-white/[0.04] text-sky-200/75 hover:bg-white/[0.1]"
                    )}
                  >
                    {questionNumberMap.get(q.id) ?? idx + 1}
                  </button>
                )
              })}
            </div>
          ) : null}
        </div>

        <div className="mt-4 border-t border-white/10 pt-3">
          <button
            type="button"
            onClick={() => {
              onClose()
              onFinish()
            }}
            className="qv2-pill-btn qv2-pill-btn--primary w-full py-2.5"
          >
            {t.finish}
          </button>
        </div>
      </aside>
    </div>
  )
})

const V2QuestionSection = memo(function V2QuestionSection({
  question,
  questionNumber,
  totalQuestions,
  selected,
  isPractice,
  locked,
  showImage,
  t,
  detailOpen,
  onToggleDetail,
  onAnswer,
  onZoomImage,
  examTitle,
  subjectName,
  signedIn,
}: {
  question: Question
  questionNumber: number
  totalQuestions: number
  selected: AnswerValue | undefined
  isPractice: boolean
  locked: boolean
  showImage: boolean
  t: QuizCopy
  detailOpen: boolean
  onToggleDetail: (questionId: string) => void
  onAnswer: (questionId: string, answer: AnswerValue) => void
  onZoomImage: (url: string) => void
  examTitle: string
  subjectName: string
  signedIn: boolean
}) {
  const isTextResponse = question.options.length === 0
  const visibleOptions = useMemo(() => question.options.slice(0, 4), [question.options])
  const formattedPrompt = useMemo(() => formatPromptText(question.prompt), [question.prompt])
  const textAnswer = typeof selected === "string" ? selected : ""
  const textCorrect = isAnswerCorrect(question, selected)
  const reveal = isPractice && selected !== undefined

  return (
    <section
      data-quiz-question={question.id}
      className="qv2-section"
    >
      {/* Question Box with overlapping counter pill */}
      <div className="qv2-question-card">
        <div className="qv2-counter-pill">
          {questionNumber} / {totalQuestions}
        </div>

        <div className="absolute bottom-2 right-2.5 md:bottom-auto md:top-2.5">
          <QuestionReport
            question={question}
            questionNumber={questionNumber}
            examTitle={examTitle}
            subjectName={subjectName}
            signedIn={signedIn}
            t={t}
            variant="v2"
          />
        </div>

        <h2 className="qv2-question-text">
          <MathText text={formattedPrompt} />
        </h2>

        {showImage && question.imageUrl ? (
          <div className="mx-auto mt-5 max-w-[560px] overflow-hidden rounded-[10px] border border-white/10 bg-black/30">
            <button
              type="button"
              className="block w-full cursor-zoom-in"
              onClick={() => question.imageUrl && onZoomImage(question.imageUrl)}
              aria-label={t.imageZoomLabel}
            >
              <img
                src={question.imageUrl}
                alt=""
                className="mx-auto max-h-[320px] w-auto object-contain"
                loading="lazy"
                decoding="async"
              />
            </button>
          </div>
        ) : null}
      </div>

      {/* 4-Column 3D Option Cards */}
      {isTextResponse ? (
        <div className="flex w-full max-w-[640px] flex-col gap-3">
          <input
            type="text"
            value={textAnswer}
            onChange={(event) => onAnswer(question.id, event.target.value)}
            disabled={locked}
            placeholder={t.typeAnswer}
            className={cn(
              "w-full select-text rounded-[12px] border-2 bg-[#0c162a] px-5 py-4 text-center text-[16px] font-semibold text-white outline-none transition-colors placeholder:text-sky-200/40",
              isPractice && textAnswer
                ? textCorrect
                  ? "border-emerald-400 text-emerald-100"
                  : "border-rose-400 text-rose-100"
                : "border-sky-300/20 focus:border-[#1CB0F6]"
            )}
          />
          {isPractice && textAnswer ? (
            <p
              className={cn(
                "rounded-[10px] px-4 py-3 text-center text-[13px] font-semibold",
                textCorrect ? "bg-emerald-500/20 text-emerald-200" : "bg-rose-500/20 text-rose-200"
              )}
            >
              {textCorrect ? t.rightAnswer : `${t.rightAnswer}: ${question.acceptedAnswers?.join(" / ")}`}
            </p>
          ) : null}
        </div>
      ) : (
        <div
          className="qv2-options-grid"
          data-cols={visibleOptions.length}
        >
          {visibleOptions.map((option, index) => {
            const isSelected = selected === index
            const isCorrect = index === question.correctIndex
            const isRevealCorrect = reveal && isCorrect
            const isRevealWrong = reveal && isSelected && !isCorrect
            const isRevealDimmed = reveal && !isSelected && !isCorrect

            return (
              <button
                key={`${question.id}-${index}`}
                type="button"
                disabled={locked}
                aria-pressed={isSelected}
                onClick={() => onAnswer(question.id, index)}
                className={cn(
                  "qv2-option",
                  !reveal && isSelected && "qv2-option--selected",
                  isRevealCorrect && "qv2-option--correct",
                  isRevealWrong && "qv2-option--wrong",
                  isRevealDimmed && "qv2-option--dimmed"
                )}
              >
                {/* Status corner badge only when selected or revealed */}
                {isRevealCorrect ? (
                  <span className="absolute bottom-2 right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-white md:bottom-auto md:top-2.5">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                ) : isRevealWrong ? (
                  <span className="absolute bottom-2 right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-white md:bottom-auto md:top-2.5">
                    <X className="h-4 w-4" strokeWidth={3} />
                  </span>
                ) : !reveal && isSelected ? (
                  <span className="absolute bottom-2 right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-white md:bottom-auto md:top-2.5">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                ) : null}

                <span className="qv2-option-text">
                  <MathText text={option} />
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* Practice explanation & detailed analysis */}
      {reveal && (question.detailedExplanation || question.explanation) ? (
        <div className="qv2-narrow-box flex flex-col gap-3">
          {question.explanation ? (
            <div className="rounded-[12px] border border-sky-300/20 bg-[#0b1529]/90 px-5 py-3.5 text-[13.5px] leading-6 text-sky-100">
              <span className="font-extrabold text-[#1CB0F6]">{t.explanation}: </span>
              <span className="whitespace-pre-line">
                <MathText text={question.explanation} />
              </span>
            </div>
          ) : null}

          {question.detailedExplanation ? (
            <div className="overflow-hidden rounded-[12px] border border-sky-300/20 bg-[#0b1529]/95">
              <button
                type="button"
                onClick={() => onToggleDetail(question.id)}
                aria-expanded={detailOpen}
                className="flex w-full items-center justify-between px-5 py-3 text-left transition-colors hover:bg-white/[0.04]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1CB0F6]/20 text-[#7DD3FC]">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[13px] font-bold text-white">{t.detailedExplanation}</span>
                </span>
                <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full border border-sky-300/20 bg-white/5 text-[15px] font-bold text-sky-200">
                  {detailOpen ? "−" : "+"}
                </span>
              </button>
              {detailOpen ? (
                <div className="border-t border-sky-300/15 bg-[#081021] px-5 py-4 text-sky-100">
                  <DetailedAnalysisContent content={question.detailedExplanation} t={t} />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  )
})

const V2QuestionMedia = memo(function V2QuestionMedia({
  question,
  t,
  lang,
}: {
  question: Question
  t: QuizCopy
  lang: Lang
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const displayPartTitle = question.partTitle ? stripPart6GroupSuffix(question.partTitle) : undefined
  const hasMedia = Boolean(
    question.partTitle ||
      question.instruction ||
      question.audioUrl ||
      (!question.imageUrl && question.passage && !question.passage.trim().startsWith("Transcript:")) ||
      (!question.imageUrl && question.referenceNotices)
  )
  if (!hasMedia) return null

  return (
    <div className="qv2-narrow-box mb-5 flex flex-col gap-3">
      {question.partTitle || question.instruction ? (
        <div className="rounded-[12px] border border-sky-300/15 bg-[#0b1529]/85 px-4 py-3 text-[13px] leading-6 text-sky-100/90">
          {displayPartTitle ? <p className="font-extrabold text-[#7DD3FC]">{displayPartTitle}</p> : null}
          {question.instruction ? <p className={question.partTitle ? "mt-1" : ""}>{question.instruction}</p> : null}
        </div>
      ) : null}

      {question.audioUrl ? (
        <div className="rounded-[12px] border border-sky-300/15 bg-[#0b1529]/90 p-3">
          <div className="mb-2 flex items-center justify-between gap-2 text-[12px] font-bold text-[#7DD3FC]">
            <span>{t.listeningAudio}</span>
            {question.audioTimestamp ? <span>{question.audioTimestamp}</span> : null}
          </div>
          <div className="flex flex-col gap-2 md:flex-row md:items-center">
            <audio
              ref={audioRef}
              controls
              preload="metadata"
              className="w-full min-w-0 rounded-full md:flex-1"
              src={question.audioUrl}
            >
              Your browser does not support audio playback.
            </audio>
            <div className="flex justify-end gap-2 md:shrink-0">
              <button
                type="button"
                title={lang === "vi" ? "Lùi 5 giây" : "Back 5 seconds"}
                onClick={() => {
                  const audio = audioRef.current
                  if (audio) audio.currentTime = Math.max(0, audio.currentTime - 5)
                }}
                className="qv2-pill-btn px-3 py-1.5 text-xs"
              >
                - 5s
              </button>
              <button
                type="button"
                title={lang === "vi" ? "Tiến 5 giây" : "Forward 5 seconds"}
                onClick={() => {
                  const audio = audioRef.current
                  if (audio)
                    audio.currentTime = Math.min(
                      Number.isFinite(audio.duration) ? audio.duration : audio.currentTime + 5,
                      audio.currentTime + 5
                    )
                }}
                className="qv2-pill-btn px-3 py-1.5 text-xs"
              >
                + 5s
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {!question.imageUrl && question.passage && !question.passage.trim().startsWith("Transcript:") ? (
        <p className="whitespace-pre-line rounded-[12px] border border-sky-300/15 bg-[#0b1529]/85 px-5 py-4 text-[13.5px] leading-6 text-sky-100/90">
          {question.passage}
        </p>
      ) : null}

      {!question.imageUrl && question.referenceNotices ? (
        <div className="grid gap-2 sm:grid-cols-2">
          {Object.entries(question.referenceNotices).map(([key, notice]) => (
            <div
              key={key}
              className="rounded-[10px] border border-sky-300/15 bg-[#0b1529]/85 px-3.5 py-2.5 text-[12px] leading-5 text-sky-100/90"
            >
              <span className="font-extrabold text-[#7DD3FC]">{key}. </span>
              {notice}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
})
