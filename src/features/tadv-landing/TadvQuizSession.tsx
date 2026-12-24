import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Play,
  RotateCcw,
} from "lucide-react"
import {
  getExamTitle,
  type ExamPaper,
  type Subject,
} from "@/data/subjects"
import { parseTadvPaidPartNumber } from "@/data/tadvPaidExams"
import type { QuizSetupValues, QuizUiVariant } from "@/components/QuizSetupModal"
import { quizCopy as copy, toeicResultCopy } from "@/shared/i18n"
import type { AnswerValue, Question } from "@/features/quiz/model/quiz.types"
import { shuffle, formatTime, isAnswerCorrect } from "@/features/quiz/lib/quizHelpers"
import { guardQuizContentCopy } from "@/features/quiz/lib/copyGuard"
import {
  clearQuestionsSnapshot,
  clearQuizProgress,
  hasResumableProgress,
  isMatchingProgress,
  isProgressExpired,
  loadQuestionsSnapshot,
  loadQuizProgress,
  progressStorageKeyString,
  resumeElapsedSeconds,
  saveQuestionsSnapshot,
  saveQuizProgress,
  sortedQuestionIds,
  type QuizProgress,
  type QuizProgressKey,
} from "@/features/quiz/lib/quizProgress"
import type { ToeicScope } from "@/data/toeic"
import { getAnsweredCount, getIncorrectQuestions, getQuizStats } from "@/features/quiz/lib/quizSelectors"
import { useQuizQuestions } from "@/features/quiz/hooks/useQuizQuestions"
import { useQuizTimer } from "@/features/quiz/hooks/useQuizTimer"
import { useRetryHistory } from "@/features/quiz/hooks/useRetryHistory"
import { applyCorrect, applyWrong, buildHardQueue } from "@/features/quiz/lib/quizHard"
import { formatPromptText } from "@/features/quiz/lib/formatPrompt"
import {
  buildPartNavigationItems,
  buildPartStartIndices,
  buildQuestionNumberMap,
  buildToeicGroups,
  buildToeicTwoLevelData,
  getCurrentPartStartIndex,
  getPartKey,
  getPartQuestions,
  shouldShowPartNavigation,
  stripPart6GroupSuffix,
  type ToeicGroup,
} from "@/features/quiz/lib/quizGrouping"
import { QuizQuestionBlock } from "@/features/quiz/ui/QuizQuestionBlock"
import { QuizSidebar } from "@/features/quiz/ui/QuizSidebar"
import { QuizV2View } from "@/features/quiz/ui/QuizV2View"
import { QuizV2ResultView } from "@/features/quiz/ui/QuizV2ResultView"
import { ReviewPanel } from "@/features/quiz/ui/ReviewPanel"
import { ToeicResultPanel } from "@/features/quiz/ui/toeic-result/ToeicResultPanel"
import { StatCard } from "@/features/quiz/ui/StatCard"
import { CenterCard } from "@/features/quiz/ui/CenterCard"
import { ResultStamp } from "@/features/quiz/ui/ResultStamp"
import { Dialog } from "@/components/ui/dialog"
import { useAuth } from "@/auth/AuthProvider"
import { appRoutes } from "@/app/navigation"
import { savePracticeHistory } from "@/lib/practiceSession"
import { clearMirroredPayload, mirrorPracticePayload } from "@/lib/practiceSession"
import { endAttemptSession, logActivityEvent, submitClientReportedAttempt } from "@/features/activity/lib/activityLog"
import { invalidateSyncedHistoryCache } from "@/features/history/api/userHistory"
import { invalidateLeaderboardSnapshotCache } from "@/lib/leaderboard"
import { incrementSubjectAttempt } from "@/lib/subjectAttemptStats"
import { playAnswerFeedback } from "@/features/quiz/lib/answerFeedbackSound"
import { quizKeyAction } from "@/features/quiz/lib/quizKeyboard"

type Lang = "en" | "vi"

type QuizSessionProps = {  lang: Lang
  subject: Subject
  exam: ExamPaper
  setup: QuizSetupValues
  uiVariant?: QuizUiVariant
  chapterId?: string
  toeicScope?: ToeicScope
  questionIds?: string[]
  retryOfHistoryId?: string
  retryNumber?: number
  onExit: () => void
}

// TEMP-DEBUG-PROGRESS: bật bằng `localStorage.__quizpkaDebugProgress = '1'`
// rồi reproduce để xem autosave/restore chạy ra sao. Tắt mặc định.
function dbgProgressLog(...args: unknown[]) {
  try {
    if (typeof window !== "undefined" && window.localStorage?.getItem("__quizpkaDebugProgress") === "1") {
      console.log("[dbg-progress]", ...args)
    }
  } catch { /* noop */ }
}

export function TadvQuizSession({ lang, subject, exam, setup, uiVariant = "basic", chapterId, toeicScope, questionIds, retryOfHistoryId, retryNumber, onExit }: QuizSessionProps) {
  const t = copy[lang]
  const { user } = useAuth()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({})
  const [finished, setFinished] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [reviewQuestionId, setReviewQuestionId] = useState<string | undefined>(undefined)
  const [reviewFilteredIds, setReviewFilteredIds] = useState<string[] | undefined>(undefined)
  const [transitionKey, setTransitionKey] = useState(0)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  // Accordion for per-question details on the part screen: only one open at a time.
  const [openDetailId, setOpenDetailId] = useState<string | null>(null)
  const [forcePractice, setForcePractice] = useState(false)
  const [hardQueue, setHardQueue] = useState<Question[]>([])
  const [hardPos, setHardPos] = useState(0)
  const [hardMastered, setHardMastered] = useState(0)
  const [hardWrongCounts, setHardWrongCounts] = useState<Record<string, number>>({})
  const [hardSelected, setHardSelected] = useState<AnswerValue | undefined>(undefined)
  const [hardFinalAnswers, setHardFinalAnswers] = useState<Record<string, AnswerValue>>({})
  const [activeRetryNumber, setActiveRetryNumber] = useState(retryNumber)
  const historySaved = useRef(false)
  const [syncError, setSyncError] = useState<string | null>(null)
  const retryRootHistoryId = useRef(retryOfHistoryId)
  const lastSavedHistoryId = useRef<string | undefined>(undefined)
  const retryStorageKey = `quiz-retry-${exam.id}-${chapterId ?? "all"}-${toeicScope ?? "noscope"}`
  const { questions, setQuestions, loading, error, reload } = useQuizQuestions({ subject, exam, setup, chapterId, toeicScope, questionIds })
  const { history: retryHistory, setHistory: setRetryHistory, clear: clearRetryHistory } = useRetryHistory(retryStorageKey)
  const handleTimeout = useCallback(() => setFinished(true), [])
  const [timerOffset, setTimerOffset] = useState(0)
  /** True once the user interacts with the current question set — their input wins over restore. */
  const [touched, setTouched] = useState(false)
  const { secondsLeft, elapsedSeconds, reset: resetTimer } = useQuizTimer({
    isRunning: !finished && !loading && !error && questions.length > 0,
    timed: setup.timed,
    durationMinutes: setup.durationMinutes,
    onTimeout: handleTimeout,
    initialElapsedSeconds: timerOffset,
  })
  const isHard = setup.mode === "hard"

  // Autosave identity: same quiz + mode share one progress slot (per user).
  // Survives reload/closed tab via localStorage; cleared on submit or exit.
  const progressKey = useMemo<QuizProgressKey>(() => ({
    userId: user?.id ?? "guest",
    subjectId: subject.id,
    examId: exam.id,
    chapterId,
    toeicScope,
    mode: setup.mode,
  }), [user?.id, subject.id, exam.id, chapterId, toeicScope, setup.mode])

  // New quiz identity (other exam/user/mode...): full reset — unless the user
  // already interacted (e.g. auth resolving guest→user mid-quiz), in which
  // case their in-memory input wins and only the storage namespace switches.
  // A same-quiz refetch must NOT wipe answers/timer.
  useEffect(() => {
    if (touched) return
    setCurrentIndex(0)
    setAnswers({})
    setFinished(false)
    setReviewOpen(false)
    setConfirmOpen(false)
    setReviewQuestionId(undefined)
    setReviewFilteredIds(undefined)
    setForcePractice(false)
    resetTimer()
    setTimerOffset(0)
    setOpenDetailId(null)
    setHardQueue([])
    setHardPos(0)
    setHardMastered(0)
    setHardWrongCounts({})
    setHardSelected(undefined)
    setHardFinalAnswers({})
    setActiveRetryNumber(retryNumber)
    setSyncError(null)
    setLightboxImage(null)
    historySaved.current = false
    lastSavedHistoryId.current = undefined
    retryRootHistoryId.current = retryOfHistoryId
    setTouched(false)
  }, [progressKey, resetTimer, retryNumber, retryOfHistoryId, touched])

  useEffect(() => {
    if (!loading) return
    clearRetryHistory()
  }, [clearRetryHistory, loading])

  // Build the Practice Hard queue once the question set is ready.
  useEffect(() => {
    if (!isHard || loading || questions.length === 0 || finished) return
    if (hardQueue.length === 0 && hardMastered === 0) {
      setHardQueue(buildHardQueue(questions, setup.questionOrder === "random"))
    }
  }, [finished, hardMastered, hardQueue.length, isHard, loading, questions, setup.questionOrder])

  const current = questions[currentIndex]
  const answeredCount = useMemo(() => getAnsweredCount(questions, answers), [answers, questions])
  const progress = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0
  const stats = useMemo(() => getQuizStats(questions, answers), [answers, questions])
  const wrongQuestions = useMemo(() => getIncorrectQuestions(questions, answers), [questions, answers])
  const questionById = useMemo(() => new Map(questions.map((question) => [question.id, question])), [questions])

  // Derived navigation data is memoized (and hoisted above the early returns) so the
  // sidebar tiles and question blocks can skip re-rendering while the timer ticks.
  const questionNumberMap = useMemo(() => buildQuestionNumberMap(questions), [questions])
  const currentPartKey = useMemo(() => (current ? getPartKey(current) : ""), [current])
  const partQuestions = useMemo(() => getPartQuestions(questions, currentPartKey), [currentPartKey, questions])
  const partQuestionIds = useMemo(() => new Set(partQuestions.map((question) => question.id)), [partQuestions])
  // Show a question's image inside its own block, but only at its first
  // occurrence: banks sharing one image across a part (e.g. TADV reading)
  // keep a single image, while per-question images (e.g. TA1 Part 5 signs)
  // each render with their own question.
  const partImageVisibility = useMemo(() => {
    const seen = new Set<string>()
    const visibility = new Map<string, boolean>()
    for (const question of partQuestions) {
      const url = question.imageUrl
      visibility.set(question.id, !url || !seen.has(url))
      if (url) seen.add(url)
    }
    return visibility
  }, [partQuestions])
  const partStartIndices = useMemo(() => buildPartStartIndices(questions), [questions])
  const currentPartStartIndex = useMemo(() => getCurrentPartStartIndex(questions, partQuestions), [partQuestions, questions])
  const currentPartIndex = partStartIndices.indexOf(currentPartStartIndex)
  const previousPartIndex = currentPartIndex > 0 ? partStartIndices[currentPartIndex - 1] : undefined
  const nextPartIndex = currentPartIndex < partStartIndices.length - 1 ? partStartIndices[currentPartIndex + 1] : undefined
  const showPartNavigation = shouldShowPartNavigation(subject.code, questions)
  const mergedPartNum = parseTadvPaidPartNumber(exam.id)
  const partNavigationItems = useMemo(() => {
    if (mergedPartNum !== null) {
      return partStartIndices.map((startIndex, index) => {
        const title = questions[startIndex]?.partTitle ?? ""
        const setMatch = /Đề\s+(\d+)/i.exec(title)
        const setNum = setMatch ? setMatch[1] : String(index + 1)
        const label =
          lang === "vi"
            ? `Đề ${setNum} - Part ${mergedPartNum}`
            : `Set ${setNum} - Part ${mergedPartNum}`
        return { startIndex, label }
      })
    }
    return buildPartNavigationItems(questions, partStartIndices)
  }, [lang, mergedPartNum, partStartIndices, questions])

  const isToeic = subject.code === "TOEIC01"
  const isSinglePartToeic = isToeic && !!toeicScope && /^part[1-7]$/.test(toeicScope)
  const isTwoLevelToeic = isToeic && !!toeicScope && ["full", "listening", "reading"].includes(toeicScope)
  const toeicGroups = useMemo<ToeicGroup[]>(() => (isToeic ? buildToeicGroups(questions, partStartIndices) : []), [isToeic, partStartIndices, questions])
  const toeicTwoLevelData = useMemo(() => (isTwoLevelToeic ? buildToeicTwoLevelData(toeicGroups, currentIndex) : null), [currentIndex, isTwoLevelToeic, toeicGroups])

  const isPractice = setup.mode === "practice" || forcePractice

  // Practice Hard derived state.
  const hardCurrent = hardQueue[hardPos]
  const hardAnswered = hardSelected !== undefined
  const hardTotalWrong = useMemo(() => Object.values(hardWrongCounts).reduce((sum, count) => sum + count, 0), [hardWrongCounts])
  const hardTotalAnswers = hardMastered + hardTotalWrong
  const hardWeakQuestions = useMemo(() => questions.filter((q) => (hardWrongCounts[q.id] ?? 0) > 2), [hardWrongCounts, questions])
  const hardProgress = questions.length ? Math.round((hardMastered / questions.length) * 100) : 0
  const hardCompletedAll = hardMastered === questions.length

  // ---- In-progress autosave (localStorage): F5/closed tab/offline resume ----
  const snapshotRef = useRef<Question[] | null>(null)
  const snapshotIdsRef = useRef("")
  /** (question set + storage identity) pairs already restore-checked. */
  const seenRef = useRef<{ set: string; key: string } | null>(null)
  const liveRef = useRef({ answers, currentIndex, elapsedSeconds, questions, hardQueue, hardPos, hardMastered, hardWrongCounts, hardFinalAnswers, hardSelected })
  // Mirror latest state for pagehide/interval flushes (passive effect, not render).
  useEffect(() => {
    liveRef.current = { answers, currentIndex, elapsedSeconds, questions, hardQueue, hardPos, hardMastered, hardWrongCounts, hardFinalAnswers, hardSelected }
  })

  const persistNow = useCallback(() => {
    const s = liveRef.current
    if (s.questions.length === 0) return
    const answerCount = Object.keys(s.answers).length
    // Never clobber a non-empty record with an empty one for the same set
    // (reload wipes / refetch gaps must not destroy saved answers).
    const prev = loadQuizProgress(progressKey)
    if (prev && isMatchingProgress(prev, s.questions) && Object.keys(prev.answers).length > 0 && answerCount === 0) {
      dbgProgressLog("persist skipped (would clobber non-empty record)")
      return
    }
    dbgProgressLog("persist", progressKey.examId, progressKey.mode, "answers =", answerCount, "index =", s.currentIndex)
    saveQuizProgress(progressKey, {
      answers: s.answers,
      currentIndex: s.currentIndex,
      elapsedSeconds: s.elapsedSeconds,
      timed: setup.timed,
      orderedIds: s.questions.map((q) => q.id),
      sortedIds: sortedQuestionIds(s.questions),
      ...(isHard
        ? {
          hard: {
            queueIds: s.hardQueue.map((q) => q.id),
            pos: s.hardPos,
            mastered: s.hardMastered,
            wrongCounts: s.hardWrongCounts,
            finalAnswers: s.hardFinalAnswers,
            pendingId: s.hardSelected !== undefined ? s.hardQueue[s.hardPos]?.id : undefined,
            pendingAnswer: s.hardSelected,
          },
        }
        : {}),
    })
  }, [progressKey, isHard, setup.timed])

  // Snapshot the question set once (offline reload fallback). Snapshot only —
  // it must never touch the progress record (restore reads that record next).
  useEffect(() => {
    if (loading || questions.length === 0) return
    const ids = sortedQuestionIds(questions).join("|")
    if (snapshotIdsRef.current === ids) return
    snapshotIdsRef.current = ids
    snapshotRef.current = questions
    saveQuestionsSnapshot(progressKey, questions)
    dbgProgressLog("snapshot saved", questions.length, "questions")
  }, [questions, loading, progressKey])

  // Autosave on every change (debounced) + periodic flush for idle timed exams.
  useEffect(() => {
    if (loading || finished || questions.length === 0) return
    const timer = window.setTimeout(() => persistNow(), 400)
    return () => window.clearTimeout(timer)
  }, [answers, currentIndex, questions, hardQueue, hardPos, hardMastered, hardWrongCounts, hardFinalAnswers, hardSelected, loading, finished, persistNow])

  useEffect(() => {
    if (finished || loading || questions.length === 0) return
    const timer = window.setInterval(() => persistNow(), 15000)
    return () => window.clearInterval(timer)
  }, [finished, loading, questions.length, persistNow])

  // Flush on tab close / reload / navigation so elapsed time is fresh.
  useEffect(() => {
    const flush = () => persistNow()
    window.addEventListener("pagehide", flush)
    return () => window.removeEventListener("pagehide", flush)
  }, [persistNow])

  // Mirror the payload so a closed + reopened tab lands back on /practice.
  useEffect(() => {
    mirrorPracticePayload({
      examId: exam.id,
      subjectId: subject.id,
      setup,
      lang,
      chapterId,
      toeicScope,
      questionIds,
      retryOfHistoryId,
      retryNumber,
    })
  }, [exam.id, subject.id, setup, lang, chapterId, toeicScope, questionIds, retryOfHistoryId, retryNumber])

  // Restore a matching saved session when a new question set arrives and the
  // user hasn't interacted with it yet (fresh load, remount, offline snapshot).
  // Tracked per (question set + storage identity): an auth guest→user flip must
  // still restore the user's own record afterwards.
  useEffect(() => {
    if (loading) return
    const setKey = questions.length ? sortedQuestionIds(questions).join("|") : ""
    const storageKey = progressStorageKeyString(progressKey)
    dbgProgressLog("restore check", { loading, error: error?.message ?? null, questions: questions.length, touched, who: progressKey.userId.slice(0, 8), key: `${progressKey.subjectId}/${progressKey.examId}/${progressKey.mode}` })
    if (error) {
      const saved = loadQuizProgress(progressKey)
      const snapshot = loadQuestionsSnapshot(progressKey)
      dbgProgressLog("restore via offline snapshot", "saved =", saved ? `${Object.keys(saved.answers).length} answers` : "none", "match =", saved && snapshot ? isMatchingProgress(saved, snapshot) : false)
      seenRef.current = { set: setKey, key: storageKey }
      if (saved && snapshot && isMatchingProgress(saved, snapshot)) {
        applyRestore(saved, snapshot)
      }
      return
    }
    if (questions.length === 0) return
    if (touched) {
      seenRef.current = { set: setKey, key: storageKey }
      return
    }
    if (seenRef.current?.set === setKey && seenRef.current?.key === storageKey) return
    seenRef.current = { set: setKey, key: storageKey }
    const saved = loadQuizProgress(progressKey)
    dbgProgressLog("restore normal", "saved =", saved ? `${Object.keys(saved.answers).length} answers @${saved.currentIndex}` : "none", "match =", saved ? isMatchingProgress(saved, questions) : false)
    if (saved && isMatchingProgress(saved, questions)) applyRestore(saved, questions)
    function applyRestore(saved: QuizProgress, qs: Question[]) {
      // Never resume a timed attempt that already ran out with no progress:
      // the timer would fire instantly and drop the user on an empty result
      // screen the moment they press Start. Discard it and begin fresh.
      if (isProgressExpired(saved, setup.durationMinutes) && !hasResumableProgress(saved)) {
        clearQuizProgress(progressKey)
        clearQuestionsSnapshot(progressKey)
        dbgProgressLog("restore discarded (expired empty attempt)")
        return
      }
      const byId = new Map(qs.map((q) => [q.id, q]))
      const ordered = saved.orderedIds.map((id) => byId.get(id)).filter((q): q is Question => Boolean(q))
      if (ordered.length === qs.length) setQuestions(ordered)
      const validIds = new Set(qs.map((q) => q.id))
      const restoredAnswers: Record<string, AnswerValue> = {}
      for (const [id, answer] of Object.entries(saved.answers)) {
        if (validIds.has(id)) restoredAnswers[id] = answer
      }
      setAnswers(restoredAnswers)
      setCurrentIndex(Math.min(Math.max(0, saved.currentIndex), qs.length - 1))
      setTimerOffset(resumeElapsedSeconds(saved))
      if (isHard && saved.hard) {
        const queue = saved.hard.queueIds.map((id) => byId.get(id)).filter((q): q is Question => Boolean(q))
        if (queue.length > 0) {
          const pos = Math.min(Math.max(0, saved.hard.pos), queue.length - 1)
          setHardQueue(queue)
          setHardPos(pos)
          setHardMastered(Math.min(saved.hard.mastered, queue.length))
          setHardWrongCounts(saved.hard.wrongCounts ?? {})
          setHardFinalAnswers(saved.hard.finalAnswers ?? {})
          const currentHard = queue[pos]
          if (saved.hard.pendingId === currentHard?.id && saved.hard.pendingAnswer !== undefined) {
            setHardSelected(saved.hard.pendingAnswer)
          }
        }
      }
    }
  }, [loading, error, questions, progressKey, isHard, setQuestions, touched, setup.durationMinutes])

  useEffect(() => {
    if (!finished) return
    // Attempt is over: drop the autosaved progress (and the tab-reopen mirror).
    clearQuizProgress(progressKey)
    clearQuestionsSnapshot(progressKey)
    clearMirroredPayload()
    window.history.replaceState(null, "", appRoutes.tadvPractice)
    if (historySaved.current) return
    historySaved.current = true
    void incrementSubjectAttempt(subject.id)
    if (!user) return
    const wrong = isHard ? questions.filter((question) => (hardWrongCounts[question.id] ?? 0) > 0) : wrongQuestions
    const historyId = `${exam.id}-${Date.now()}`
    const correct = isHard ? hardMastered : stats.correct
    lastSavedHistoryId.current = historyId
    const accuracy = questions.length ? Math.round((correct / questions.length) * 100) : 0
    const historyItem = {
      id: historyId,
      examId: exam.id,
      subjectId: subject.id,
      title: getExamTitle(exam, lang),
      mode: setup.mode,
      score: stats.score10,
      correct,
      total: questions.length,
      accuracy,
      durationSeconds: elapsedSeconds,
      completedAt: new Date().toISOString(),
      setup,
      lang,
      chapterId,
      toeicScope,
      retryOfHistoryId: activeRetryNumber ? retryRootHistoryId.current : undefined,
      retryNumber: activeRetryNumber,
      wrongQuestions: wrong.map((question) => ({
        id: question.id,
        prompt: question.prompt,
        correctAnswer: question.correctIndex === undefined
          ? question.acceptedAnswers?.join(" / ") ?? ""
          : `${String.fromCharCode(65 + question.correctIndex)}. ${question.options[question.correctIndex]}`,
        wasSkipped: !isHard && answers[question.id] === undefined,
      })),
    }
    savePracticeHistory(historyItem, user.id)
    invalidateSyncedHistoryCache(user.id)
    logActivityEvent(user.id, activeRetryNumber ? "retry_wrong" : "submit_attempt", {
      historyId,
      examId: exam.id,
      subjectId: subject.id,
      mode: setup.mode,
      score: stats.score10,
      accuracy,
      durationSeconds: elapsedSeconds,
      total: questions.length,
      retryNumber: activeRetryNumber ?? null,
      sessionId: endAttemptSession(exam.id),
    })
    // Bắt buộc online mới cho nộp bài: lịch sử server là nguồn thật cho mọi thiết bị.
    // Local chỉ là cache hiển thị tức thì, không thay thế server.
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setSyncError("Bạn đang offline. Hãy bật mạng rồi nộp lại để lưu lịch sử đa thiết bị.")
      return
    }
    void (async () => {
      try {
        await submitClientReportedAttempt({
          historyId,
          examId: exam.id,
          subjectId: subject.id,
          title: getExamTitle(exam, lang),
          mode: setup.mode,
          score: stats.score10,
          correct,
          total: questions.length,
          accuracy,
          durationSeconds: elapsedSeconds,
          retryOf: activeRetryNumber ? retryRootHistoryId.current : undefined,
          retryNumber: activeRetryNumber,
          setup: setup as unknown as Record<string, unknown>,
          lang,
          chapterId,
          toeicScope,
          wrongQuestions: historyItem.wrongQuestions as unknown as Array<Record<string, unknown>>,
        })
        invalidateSyncedHistoryCache(user.id)
        invalidateLeaderboardSnapshotCache(user.id)
        setSyncError(null)
      } catch (submitError) {
        setSyncError(submitError instanceof Error ? submitError.message : "Không đồng bộ được lịch sử. Hãy kiểm tra mạng rồi nộp lại.")
      }
    })()
  }, [activeRetryNumber, answers, chapterId, elapsedSeconds, exam, finished, hardMastered, hardProgress, hardWrongCounts, isHard, lang, questions, setup, stats.correct, stats.score10, subject.id, toeicScope, uiVariant, user, wrongQuestions, progressKey])

  const handleAnswer = useCallback((questionId: string, answer: AnswerValue) => {
    setTouched(true)
    const question = questionById.get(questionId)
    if (isPractice && question && typeof answer === "number") {
      playAnswerFeedback(isAnswerCorrect(question, answer))
    }
    setAnswers((currentAnswers) => ({ ...currentAnswers, [questionId]: answer }))
  }, [isPractice, questionById])

  const goToQuestion = useCallback((index: number) => {
    setTouched(true)
    setCurrentIndex(index)
    setOpenDetailId(null)
    setTransitionKey((value) => value + 1)
  }, [])

  const handleFinish = useCallback(() => setConfirmOpen(true), [])
  const handleToggleDetail = useCallback((questionId: string) => {
    setOpenDetailId((prev) => (prev === questionId ? null : questionId))
  }, [])
  const handleZoomImage = useCallback((url: string) => setLightboxImage(url), [])

  const handleRetryWrong = useCallback(() => {
    if (wrongQuestions.length === 0) return
    historySaved.current = false
    retryRootHistoryId.current ??= lastSavedHistoryId.current
    setActiveRetryNumber((current) => (current ?? 0) + 1)
    window.history.replaceState(null, "", appRoutes.tadvPractice)
    setRetryHistory((prev) => [...prev, { correct: stats.correct, total: questions.length, accuracy: stats.accuracy }])
    const subset = wrongQuestions.length === questions.length ? shuffle([...wrongQuestions]) : wrongQuestions
    setQuestions(subset)
    setAnswers({})
    setCurrentIndex(0)
    setFinished(false)
    setReviewOpen(false)
    setConfirmOpen(false)
    resetTimer()
    setTransitionKey((value) => value + 1)
    setForcePractice(true)
  }, [questions, resetTimer, setQuestions, setRetryHistory, stats, uiVariant, wrongQuestions])

  const handleOpenReview = useCallback((questionId?: string) => {
    setReviewQuestionId(questionId)
    setReviewFilteredIds(undefined)
    setReviewOpen(true)
  }, [])

  const handleOpenQuestionList = useCallback((questionIds: string[]) => {
    setReviewFilteredIds(questionIds)
    setReviewQuestionId(undefined)
    setReviewOpen(true)
  }, [])

  const handleHardAnswer = useCallback((_questionId: string, answer: AnswerValue) => {
    setTouched(true)
    if (hardSelected === undefined && hardCurrent) {
      playAnswerFeedback(isAnswerCorrect(hardCurrent, answer))
    }
    setHardSelected((previous) => (previous === undefined ? answer : previous))
  }, [hardCurrent, hardSelected])

  const handleHardNext = useCallback(() => {
    const currentHardQuestion = hardQueue[hardPos]
    if (!currentHardQuestion || hardSelected === undefined) return
    const correct = isAnswerCorrect(currentHardQuestion, hardSelected)
    if (correct) {
      const { queue: nextQueue, pos: nextPos, done } = applyCorrect(hardQueue, hardPos)
      setHardMastered((count) => count + 1)
      setHardFinalAnswers((previous) => ({ ...previous, [currentHardQuestion.id]: hardSelected }))
      setHardQueue(nextQueue)
      setHardSelected(undefined)
      setTransitionKey((value) => value + 1)
      if (done) {
        setFinished(true)
        return
      }
      setHardPos(nextPos)
    } else {
      setHardWrongCounts((previous) => ({ ...previous, [currentHardQuestion.id]: (previous[currentHardQuestion.id] ?? 0) + 1 }))
      const { queue: nextQueue, pos: nextPos } = applyWrong(hardQueue, hardPos)
      setHardQueue(nextQueue)
      setHardPos(nextPos)
      setHardSelected(undefined)
      setTransitionKey((value) => value + 1)
    }
  }, [hardPos, hardQueue, hardSelected])

  useEffect(() => {
    if (finished || loading || questions.length === 0) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target) || document.querySelector("[role='dialog']")) return
      const action = quizKeyAction(event)
      if (!action) return
      if (action.type === "answer") {
        const question = isHard ? hardCurrent : questionForKeyboard(partQuestions)
        if (!question || question.options.length <= action.optionIndex) return
        if (isHard && hardSelected !== undefined) return
        event.preventDefault()
        if (isHard) handleHardAnswer(question.id, action.optionIndex)
        else handleAnswer(question.id, action.optionIndex)
        return
      }
      if (isHard) {
        if (action.type !== "next" || hardSelected === undefined) return
        event.preventDefault()
        handleHardNext()
        return
      }
      const index = action.type === "previous" ? previousPartIndex : nextPartIndex
      if (index === undefined) return
      event.preventDefault()
      goToQuestion(index)
      requestAnimationFrame(() => {
        document.querySelector(".quiz-question-panel")?.scrollIntoView({ block: "start" })
      })
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [finished, goToQuestion, handleAnswer, handleHardAnswer, handleHardNext, hardCurrent, hardSelected, isHard, loading, nextPartIndex, partQuestions, previousPartIndex, questions.length])

  const handleHardRestart = useCallback(() => {
    historySaved.current = false
    setHardQueue(buildHardQueue(questions, setup.questionOrder === "random"))
    setHardPos(0)
    setHardMastered(0)
    setHardWrongCounts({})
    setHardSelected(undefined)
    setHardFinalAnswers({})
    setFinished(false)
    setReviewOpen(false)
    setConfirmOpen(false)
    resetTimer()
    setTransitionKey((value) => value + 1)
  }, [questions, resetTimer, setup.questionOrder])

  const handleHardContinue = useCallback(() => {
    setFinished(false)
    setReviewOpen(false)
    resetTimer()
  }, [resetTimer])

  // Leaving before submitting counts as abandoning the attempt. Finished
  // screens reuse the same buttons, but finished=true skips the log row.
  // Explicit exit drops the autosaved progress (reload keeps it).
  const handleExit = useCallback(() => {
    if (!finished) {
      logActivityEvent(user?.id, "abandon_attempt", {
        examId: exam.id,
        subjectId: subject.id,
        mode: setup.mode,
        answered: answeredCount,
        total: questions.length,
        progress,
      })
    }
    clearQuizProgress(progressKey)
    clearQuestionsSnapshot(progressKey)
    onExit()
  }, [answeredCount, exam.id, finished, onExit, progress, questions.length, setup.mode, subject.id, user?.id, progressKey])

  if (loading) return (<CenterCard><p className="lp-modal-desc text-[15px]">{t.loading}</p></CenterCard>)
  if (error || questions.length === 0) return (
    <CenterCard>
      <p className="lp-modal-desc text-[15px]">{t.loadError}</p>
      {error ? (
        <p className="mx-auto mt-3 max-w-full break-words rounded-[12px] bg-slate-100 px-4 py-3 text-left font-mono text-[12px] font-semibold leading-5 text-slate-600 dark:bg-white/5 dark:text-slate-300">{error.message}</p>
      ) : null}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" onClick={handleExit}>{t.backDocs}</button>
        <button type="button" className="lp-btn lp-btn--primary lp-btn--sm" onClick={reload}>{t.retry}</button>
      </div>
    </CenterCard>
  )
  if (finished) {
    if (uiVariant === "v2") {
      const v2ModeLabel = isHard
        ? t.modeHard
        : setup.mode === "practice" || forcePractice
          ? t.modePractice
          : t.modeExam
      const v2ResultTitle = isHard
        ? hardCompletedAll
          ? t.resultTitleHard
          : t.resultTitleTimeOut
        : setup.mode === "practice" || forcePractice
          ? t.resultTitlePractice
          : t.resultTitleExam
      return (
        <>
          <QuizV2ResultView
            t={t}
            examTitle={getExamTitle(exam, lang)}
            subjectCode={subject.code}
            modeLabel={v2ModeLabel}
            resultTitle={v2ResultTitle}
            isHard={isHard}
            showStamp={setup.mode === "exam" || forcePractice}
            showReview={setup.mode === "practice" || forcePractice}
            elapsedSeconds={elapsedSeconds}
            totalQuestions={questions.length}
            score10={stats.score10}
            correct={stats.correct}
            wrong={stats.wrong}
            skipped={stats.skipped}
            accuracy={stats.accuracy}
            progress={progress}
            wrongCount={wrongQuestions.length}
            retryHistory={retryHistory}
            hardMastered={hardMastered}
            hardCompletedAll={hardCompletedAll}
            hardTotalWrong={hardTotalWrong}
            hardTotalAnswers={hardTotalAnswers}
            hardProgress={hardProgress}
            hardWeakQuestions={hardWeakQuestions}
            hardWrongCounts={hardWrongCounts}
            syncError={syncError}
            onExit={handleExit}
            onRetryWrong={handleRetryWrong}
            onReview={() => setReviewOpen(true)}
            onHardRestart={handleHardRestart}
            onHardContinue={handleHardContinue}
          />
          {reviewOpen ? (
            <ReviewPanel
              t={t}
              questions={questions}
              answers={isHard ? hardFinalAnswers : answers}
              variant="v2"
              onClose={() => setReviewOpen(false)}
            />
          ) : null}
        </>
      )
    }
    if (isHard) {
      return (
        <div className="mx-auto flex w-full max-w-[860px] flex-1 flex-col px-6 py-8 lg:px-8">
          <div className="quiz-result-card rounded-[16px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1 text-center sm:text-left">
                <p className="lp-label text-[12px] uppercase tracking-[0.12em]">{t.modeHard}</p>
                <h1 className="lp-section-heading mt-2 text-[28px]">{hardCompletedAll ? t.resultTitleHard : t.resultTitleTimeOut}</h1>
                <p className="lp-modal-desc mt-2">{getExamTitle(exam, lang)}</p>
                {!hardCompletedAll ? <p className="lp-modal-desc mt-2 font-semibold text-[#1CB0F6]">{questions.length - hardMastered} {t.hardRemaining}</p> : null}
              </div>
              <div className="mx-auto flex min-h-[112px] w-full max-w-[220px] flex-col items-center justify-center rounded-[16px] bg-[#F6F7FB] px-5 py-4 text-center dark:bg-white/5 sm:mx-0">
                <p className="lp-label text-[12px]">{t.mastered}</p>
                <p className="mt-1 text-[36px] font-extrabold tracking-[-0.04em] text-[#100F3E] dark:text-white">
                  {hardMastered}
                  <span className="text-[18px] font-bold text-[#777777]">/{questions.length}</span>
                </p>
              </div>
            </div>
            <div className="relative mt-6">
              <div className="grid grid-cols-2 grid-rows-2 gap-3">
                <StatCard label={t.wrongCount} value={`${hardTotalWrong}`} />
                <StatCard label={t.totalAnswers} value={`${hardTotalAnswers}`} />
                <StatCard label={t.duration} value={formatTime(elapsedSeconds)} />
                <StatCard label={t.progress} value={`${hardProgress}%`} />
              </div>
            </div>
            {hardWeakQuestions.length > 0 ? (
              <div className="mt-6 rounded-[12px] border-2 border-[#F2C94C] bg-[#FDE9C8] p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
                <p className="lp-label mb-2 font-extrabold text-[#B45309] dark:text-amber-300">{t.hardWeakTitle}</p>
                <div className="space-y-3">
                  {hardWeakQuestions.map((q) => (
                    <div key={q.id} className="rounded-[10px] border border-[#EECB8A] bg-white px-3 py-2.5 dark:border-amber-500/20 dark:bg-slate-900">
                      <p className="whitespace-pre-line text-[13px] font-bold leading-5 text-[#100F3E] dark:text-white">{formatPromptText(q.prompt)}</p>
                      <p className="mt-1 text-[12px] font-semibold text-emerald-700 dark:text-emerald-300">
                        <span className="font-extrabold">{t.rightAnswer}:</span>{" "}
                        {q.correctIndex === undefined ? q.acceptedAnswers?.join(" / ") : `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`}
                      </p>
                      <p className="mt-0.5 text-[12px] font-semibold text-[#B45309] dark:text-amber-300">{t.wrongCount}: {hardWrongCounts[q.id]}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          {syncError ? (
            <p role="alert" className="mt-4 rounded-[12px] border-2 border-amber-200 bg-amber-50 px-4 py-3 text-[13px] font-bold text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200">{syncError}</p>
          ) : null}
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" onClick={handleExit}>{t.backDocs}</button>
              {hardCompletedAll ? (
                <>
                  <button type="button" className="lp-btn lp-btn--primary lp-btn--sm" onClick={() => setReviewOpen(true)}>{t.review}</button>
                  <button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" onClick={handleHardRestart}>
                    <RotateCcw className="h-4 w-4" strokeWidth={2} />
                    {t.retry}
                  </button>
                </>
              ) : (
                <button type="button" className="lp-btn lp-btn--primary lp-btn--sm" onClick={handleHardContinue}>
                  <Play className="h-4 w-4" strokeWidth={2} />
                  {t.continue}
                </button>
              )}
            </div>
          </div>
          {reviewOpen ? <ReviewPanel t={t} questions={questions} answers={hardFinalAnswers} onClose={() => setReviewOpen(false)} /> : null}
        </div>
      )
    }
    if (isTwoLevelToeic) {
      const isExam = setup.mode === "exam" || forcePractice
      const modeLabel = setup.mode === "practice" || forcePractice ? t.modePractice : t.modeExam
      const resultTitle = setup.mode === "practice" || forcePractice ? t.resultTitlePractice : t.resultTitleExam
      const wrongCount = wrongQuestions.length
      return (
        <>
          <ToeicResultPanel
            questions={questions}
            answers={answers}
            elapsedSeconds={elapsedSeconds}
            toeicScope={toeicScope}
            questionNumberMap={questionNumberMap}
            t={toeicResultCopy[lang]}
            lang={lang}
            score10={stats.score10}
            isExam={isExam}
            modeLabel={modeLabel}
            resultTitle={resultTitle}
            examTitle={getExamTitle(exam, lang)}
            exitLabel={t.backDocs}
            reviewLabel={t.review}
            retryWrongLabel={wrongCount > 0 ? `${t.retryWrong} (${wrongCount})` : t.retryWrong}
            retryWrongDisabled={wrongCount === 0}
            onExit={handleExit}
            onRetryWrong={handleRetryWrong}
            onReview={handleOpenReview}
            onOpenQuestionList={handleOpenQuestionList}
          />
          {reviewOpen ? (
            <ReviewPanel
              t={t}
              questions={questions}
              answers={answers}
              initialQuestionId={reviewQuestionId}
              filteredQuestionIds={reviewFilteredIds}
              numberMap={questionNumberMap}
              onClose={() => setReviewOpen(false)}
            />
          ) : null}
        </>
      )
    }
    return (
      <div className="mx-auto flex w-full max-w-[860px] flex-1 flex-col px-6 py-8 lg:px-8">
        <div className="quiz-result-card rounded-[16px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1 text-center sm:text-left">
              <p className="lp-label text-[12px] uppercase tracking-[0.12em]">{setup.mode === "practice" || forcePractice ? t.modePractice : t.modeExam}</p>
              <h1 className="lp-section-heading mt-2 text-[28px]">{setup.mode === "practice" || forcePractice ? t.resultTitlePractice : t.resultTitleExam}</h1>
              <p className="lp-modal-desc mt-2">{getExamTitle(exam, lang)}</p>
            </div>
            <div className="mx-auto flex min-h-[112px] w-full max-w-[220px] flex-col items-center justify-center rounded-[16px] bg-[#F6F7FB] px-5 py-4 text-center dark:bg-white/5 sm:mx-0">
              <p className="lp-label text-[12px]">{t.score}</p>
              <p className="mt-1 text-[36px] font-extrabold tracking-[-0.04em] text-[#100F3E] dark:text-white">
                {stats.score10.toFixed(1)}
                <span className="text-[18px] font-bold text-[#777777]">/10</span>
              </p>
            </div>
          </div>
          <div className="relative mt-6">
            <div className="grid grid-cols-2 grid-rows-3 gap-3">
              <StatCard label={t.correct} value={`${stats.correct}`} />
              <StatCard label={t.wrong} value={`${stats.wrong}`} />
              <StatCard label={t.skipped} value={`${stats.skipped}`} />
              <StatCard label={t.accuracy} value={`${stats.accuracy}%`} />
              <StatCard label={t.duration} value={formatTime(elapsedSeconds)} />
              <StatCard label={t.progress} value={`${progress}%`} />
            </div>
            {(setup.mode === "exam" || forcePractice) && <ResultStamp score={stats.score10} />}
          </div>
          {subject.code !== "TADV01" && retryHistory.length > 0 ? (
            <div className="mt-6 rounded-[12px] border-2 border-[#B3E5FC] bg-[#E8F7FE] p-4 dark:border-sky-500/20 dark:bg-sky-500/10">
              <p className="lp-label mb-2 text-[#129BDC]">{t.progress}</p>
              <div className="space-y-1 text-[13px] font-semibold leading-5 text-[#100F3E] dark:text-sky-100">
                {retryHistory.map((h, i) => (
                  <div key={i} className="flex justify-between">
                    <span>{t.attempt} {i + 1}</span>
                    <span>{h.correct}/{h.total} ({h.accuracy}%)</span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-[#B3E5FC] pt-2 font-extrabold text-[#1CB0F6] dark:border-sky-500/20">
                  <span>{t.current}</span>
                  <span>{stats.correct}/{questions.length} ({stats.accuracy}%)</span>
                </div>
              </div>
            </div>
          ) : null}
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" onClick={handleExit}>{t.backDocs}</button>
            {subject.code !== "TADV01" ? (
              wrongQuestions.length > 0 ? (
                <button type="button" className="lp-btn lp-btn--primary lp-btn--sm" onClick={handleRetryWrong}>
                  {t.retryWrong} ({wrongQuestions.length})
                </button>
              ) : (
                <button type="button" className="lp-btn lp-btn--primary lp-btn--sm opacity-50" disabled title={t.allCorrect}>
                  {t.retryWrong}
                </button>
              )
            ) : null}
            {setup.mode === "practice" || forcePractice ? (<button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" onClick={() => setReviewOpen(true)}>{t.review}</button>) : null}
          </div>
        </div>
          {reviewOpen ? <ReviewPanel t={t} questions={questions} answers={answers} onClose={() => setReviewOpen(false)} /> : null}
      </div>
    )
  }
  if (uiVariant === "v2") {
    if (isHard && !hardCurrent) return (<CenterCard><p className="lp-modal-desc text-[15px]">{t.loading}</p></CenterCard>)
    return (
      <>
        <QuizV2View
          lang={lang}
          t={t}
          examTitle={getExamTitle(exam, lang)}
          subjectName={subject.name[lang]}
          modeLabel={isHard ? t.modeHard : setup.mode === "practice" || forcePractice ? t.modePractice : t.modeExam}
          signedIn={Boolean(user)}
          isHard={isHard}
          isPractice={isPractice}
          timed={setup.timed}
          secondsLeft={secondsLeft}
          answeredCount={answeredCount}
          progress={isHard ? hardProgress : progress}
          totalQuestions={questions.length}
          transitionKey={transitionKey}
          questions={questions}
          partQuestions={partQuestions}
          partImageVisibility={partImageVisibility}
          questionNumberMap={questionNumberMap}
          answers={answers}
          partQuestionIds={partQuestionIds}
          hardCurrent={hardCurrent}
          hardSelected={hardSelected}
          hardMastered={hardMastered}
          hardQueueLength={hardQueue.length}
          previousPartIndex={previousPartIndex}
          nextPartIndex={nextPartIndex}
          showPartNavigation={showPartNavigation}
          partNavigationItems={partNavigationItems}
          currentPartStartIndex={currentPartStartIndex}
          isToeic={isToeic}
          isSinglePartToeic={isSinglePartToeic}
          isTwoLevelToeic={isTwoLevelToeic}
          toeicGroups={toeicGroups}
          toeicTwoLevelData={toeicTwoLevelData}
          showQuestionGrid={subject.id !== "tieng-anh-dau-vao" && parseTadvPaidPartNumber(exam.id) === null}
          openDetailId={openDetailId}
          onToggleDetail={handleToggleDetail}
          onAnswer={handleAnswer}
          onHardAnswer={handleHardAnswer}
          onHardNext={handleHardNext}
          onGoToQuestion={goToQuestion}
          onFinish={handleFinish}
          onExit={handleExit}
          onZoomImage={handleZoomImage}
        />

        {confirmOpen ? (
          <Dialog open onClose={() => setConfirmOpen(false)} title={t.confirmTitle} closeLabel={t.confirmNo} className="z-[95]" panelClassName="max-h-[calc(100dvh_-_2rem)] w-full max-w-[420px] rounded-[16px] border border-sky-300/20 bg-[#0c162a] p-5 text-white shadow-2xl sm:p-6">
            <h3 className="text-[20px] font-extrabold text-white">{t.confirmTitle}</h3>
            <p className="mt-2 text-[14px] text-sky-100/80">{t.confirmDesc}</p>
            {typeof navigator !== "undefined" && navigator.onLine === false ? (
              <p role="alert" className="mt-3 rounded-[12px] border border-amber-400/30 bg-amber-500/15 px-3 py-2 text-[13px] font-bold text-amber-200">Bạn đang offline. Cần có mạng mới nộp được để lưu lịch sử đa thiết bị.</p>
            ) : null}
            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" className="qv2-pill-btn px-4 py-2" onClick={() => setConfirmOpen(false)}>{t.confirmNo}</button>
              <button type="button" className="qv2-pill-btn qv2-pill-btn--primary px-4 py-2" onClick={() => { setConfirmOpen(false); setFinished(true) }}>{t.confirmYes}</button>
            </div>
          </Dialog>
        ) : null}

        {lightboxImage ? (
          <Dialog open onClose={() => setLightboxImage(null)} title={t.imagePreviewTitle} closeLabel={t.confirmNo} className="z-[100] bg-black/80 backdrop-blur-sm" panelClassName="max-h-[90dvh] max-w-[95vw]">
            <img src={lightboxImage} alt={t.imagePreviewTitle} className="max-h-[90dvh] max-w-[95vw] rounded-lg object-contain shadow-2xl" />
          </Dialog>
        ) : null}
      </>
    )
  }
  if (isHard) {
    if (!hardCurrent) return (<CenterCard><p className="lp-modal-desc text-[15px]">{t.loading}</p></CenterCard>)
    return (
      <div className="mx-auto flex w-full max-w-[860px] flex-1 flex-col px-4 pb-10 pt-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={handleExit} className="lp-btn lp-btn--secondary lp-btn--sm"><ArrowLeft className="h-4 w-4" strokeWidth={2} />{t.exit}</button>
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#E5E5E5] bg-white px-3 py-2 text-[13px] font-extrabold text-[#100F3E] shadow-[0_3px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:text-white">
            <Clock3 className="h-4 w-4 text-[#1CB0F6]" strokeWidth={2} />
            {setup.timed ? `${t.timeLeft}: ${formatTime(secondsLeft)}` : t.unlimited}
          </div>
        </div>

        <div className="mb-4 rounded-[16px] border-2 border-[#E5E5E5] bg-white p-4 shadow-[0_3px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 sm:p-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="lp-label text-[12px] uppercase tracking-[0.12em]">{t.modeHard}</p>
            <p className="lp-card-meta">{getExamTitle(exam, lang)}</p>
          </div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="lp-label">{t.mastered} {hardMastered} {t.of} {questions.length}</span>
            <span className="lp-label text-[#1CB0F6]">{t.progress}: {hardProgress}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#F1F5F9] dark:bg-white/10">
            <div className="h-full rounded-full bg-[#1CB0F6] transition-all duration-500 ease-out" style={{ width: `${hardProgress}%` }} />
          </div>
        </div>

        <div key={transitionKey} className="quiz-question-panel select-none rounded-[16px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 sm:p-6" onCopy={guardQuizContentCopy} onCut={guardQuizContentCopy} onDragStart={guardQuizContentCopy}>
          <QuestionMedia question={hardCurrent} t={t} lang={lang} />
          <QuizQuestionBlock
            question={hardCurrent}
            questionNumber={hardMastered + 1}
            selected={hardSelected}
            isPractice
            locked={hardAnswered}
            t={t}
            onAnswer={handleHardAnswer}
            onZoomImage={(url) => setLightboxImage(url)}
            report={{ examTitle: getExamTitle(exam, lang), subjectName: subject.name[lang], signedIn: Boolean(user) }}
          />
          <div className="mt-8 flex flex-row gap-3 sm:justify-end">
            <button
              type="button"
              className="lp-btn lp-btn--primary lp-btn--sm w-full min-w-0 flex-1 disabled:opacity-50 sm:w-auto sm:flex-none"
              disabled={!hardAnswered}
              onClick={handleHardNext}
            >
              {hardQueue.length === 1 ? t.complete : t.next}
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>

        {lightboxImage ? (
        <Dialog open onClose={() => setLightboxImage(null)} title={t.imagePreviewTitle} closeLabel={t.confirmNo} className="z-[100] bg-black/80 backdrop-blur-sm" panelClassName="max-h-[90dvh] max-w-[95vw]">
          <img src={lightboxImage} alt={t.imagePreviewTitle} className="max-h-[90dvh] max-w-[95vw] rounded-lg object-contain shadow-2xl" />
          </Dialog>
        ) : null}
      </div>
    )
  }
  return (
    <div className="mx-auto flex w-full max-w-[980px] flex-1 flex-col px-4 pb-10 pt-4 sm:px-6 lg:px-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={handleExit} className="lp-btn lp-btn--secondary lp-btn--sm"><ArrowLeft className="h-4 w-4" strokeWidth={2} />{t.exit}</button>
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#E5E5E5] bg-white px-3 py-2 text-[13px] font-extrabold text-[#100F3E] shadow-[0_3px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:text-white">
          <Clock3 className="h-4 w-4 text-[#1CB0F6]" strokeWidth={2} />
          {setup.timed ? `${t.timeLeft}: ${formatTime(secondsLeft)}` : t.unlimited}
        </div>
      </div>

      <div className="mb-4 rounded-[16px] border-2 border-[#E5E5E5] bg-white p-4 shadow-[0_3px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className="lp-label text-[12px] uppercase tracking-[0.12em]">{setup.mode === "practice" || forcePractice ? t.modePractice : t.modeExam}</p>
          <p className="lp-card-meta">{getExamTitle(exam, lang)}</p>
        </div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="lp-label">{t.question} {currentIndex + 1} {t.of} {questions.length}</span>
          <span className="lp-label text-[#1CB0F6]">{t.progress}: {progress}%</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-[#F1F5F9] dark:bg-white/10">
          <div className="h-full rounded-full bg-[#1CB0F6] transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_230px] lg:grid-cols-[minmax(0,1fr)_minmax(250px,270px)]">
        <div key={transitionKey} className="quiz-question-panel select-none rounded-[16px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 sm:p-6" onCopy={guardQuizContentCopy} onCut={guardQuizContentCopy} onDragStart={guardQuizContentCopy}>
          <QuestionMedia question={current} t={t} lang={lang} />
          <div className="space-y-5">
            {partQuestions.map((question) => (
              <QuizQuestionBlock
                key={question.id}
                question={question}
                questionNumber={questionNumberMap.get(question.id) ?? 0}
                selected={answers[question.id]}
                isPractice={isPractice}
                compact
                showImage={partImageVisibility.get(question.id) ?? true}
                t={t}
                onAnswer={handleAnswer}
                onZoomImage={(url) => setLightboxImage(url)}
                detailOpen={openDetailId === question.id}
                onToggleDetail={() => setOpenDetailId((prev) => (prev === question.id ? null : question.id))}
                report={{ examTitle: getExamTitle(exam, lang), subjectName: subject.name[lang], signedIn: Boolean(user) }}
              />
            ))}
          </div>
          <div className="mt-8 flex flex-row gap-3 sm:justify-between">
            <button
              type="button"
              className="lp-btn lp-btn--secondary lp-btn--sm w-1/2 min-w-0 flex-1 disabled:opacity-50 sm:w-auto sm:flex-none"
              disabled={previousPartIndex === undefined}
              onClick={() => previousPartIndex !== undefined && goToQuestion(previousPartIndex)}
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
              {t.previous}
            </button>
            {nextPartIndex === undefined ? (
              <button
                type="button"
                className="lp-btn lp-btn--primary lp-btn--sm w-1/2 min-w-0 flex-1 sm:w-auto sm:flex-none"
                onClick={() => setConfirmOpen(true)}
              >
                {t.finish}
              </button>
            ) : (
              <button
                type="button"
                className="lp-btn lp-btn--primary lp-btn--sm w-1/2 min-w-0 flex-1 sm:w-auto sm:flex-none"
                onClick={() => nextPartIndex !== undefined && goToQuestion(nextPartIndex)}
              >
                {t.next}
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </button>
            )}
          </div>
        </div>

        <div className="md:sticky md:top-4 md:self-start">
          <QuizSidebar
            showPartNavigation={showPartNavigation}
            partNavigationItems={partNavigationItems}
            currentPartStartIndex={currentPartStartIndex}
            isToeic={isToeic}
            isSinglePartToeic={isSinglePartToeic}
            isTwoLevelToeic={isTwoLevelToeic}
            toeicGroups={toeicGroups}
            toeicTwoLevelData={toeicTwoLevelData}
            questions={questions}
            answers={answers}
            partQuestionIds={partQuestionIds}
            showQuestionGrid={subject.id !== "tieng-anh-dau-vao" && parseTadvPaidPartNumber(exam.id) === null}
            t={t}
            onJump={goToQuestion}
            onFinish={handleFinish}
          />
        </div>
      </div>

      {confirmOpen ? (
        <Dialog open onClose={() => setConfirmOpen(false)} title={t.confirmTitle} closeLabel={t.confirmNo} className="z-[95]" panelClassName="max-h-[calc(100dvh_-_2rem)] w-full max-w-[420px] rounded-[16px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 sm:p-6">
            <h3 className="lp-modal-title text-[20px]">{t.confirmTitle}</h3>
            <p className="lp-modal-desc mt-2">{t.confirmDesc}</p>
            {typeof navigator !== "undefined" && navigator.onLine === false ? (
              <p role="alert" className="mt-3 rounded-[12px] border-2 border-amber-200 bg-amber-50 px-3 py-2 text-[13px] font-bold text-amber-800">Bạn đang offline. Cần có mạng mới nộp được để lưu lịch sử đa thiết bị.</p>
            ) : null}
            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" onClick={() => setConfirmOpen(false)}>{t.confirmNo}</button>
              <button type="button" className="lp-btn lp-btn--primary lp-btn--sm" onClick={() => { setConfirmOpen(false); setFinished(true) }}>{t.confirmYes}</button>
            </div>
        </Dialog>
      ) : null}

      {lightboxImage ? (
        <Dialog open onClose={() => setLightboxImage(null)} title={t.imagePreviewTitle} closeLabel={t.confirmNo} className="z-[100] bg-black/80 backdrop-blur-sm" panelClassName="max-h-[90dvh] max-w-[95vw]">
          <img src={lightboxImage} alt={t.imagePreviewTitle} className="max-h-[90dvh] max-w-[95vw] rounded-lg object-contain shadow-2xl" />
        </Dialog>
      ) : null}
    </div>
  )
}

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  const tag = target.tagName
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT"
}

function questionForKeyboard(partQuestions: Question[]): Question | undefined {
  if (partQuestions.length === 0) return undefined
  if (partQuestions.length === 1) return partQuestions[0]
  const allowed = new Set(partQuestions.map((question) => question.id))
  let bestId: string | undefined
  let bestTop = Infinity
  for (const node of document.querySelectorAll<HTMLElement>("[data-quiz-question]")) {
    const id = node.dataset.quizQuestion
    if (!id || !allowed.has(id)) continue
    const rect = node.getBoundingClientRect()
    if (rect.bottom <= 0 || rect.top >= window.innerHeight) continue
    if (rect.top < bestTop) {
      bestTop = rect.top
      bestId = id
    }
  }
  return partQuestions.find((question) => question.id === (bestId ?? partQuestions[0].id))
}

function QuestionMedia({ question, t, lang }: {
  question: Question
  t: (typeof copy)["en" | "vi"]
  lang: Lang
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const displayPartTitle = question.partTitle ? stripPart6GroupSuffix(question.partTitle) : undefined
  return (
    <>
      {question.partTitle || question.instruction ? (
        <div className="mb-5 rounded-[12px] border-2 border-[#B3E5FC] bg-[#E8F7FE] px-4 py-3 text-[13px] leading-6 text-[#100F3E] dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-100">
          {displayPartTitle ? <p className="font-extrabold text-[#129BDC]">{displayPartTitle}</p> : null}
          {question.instruction ? <p className={question.partTitle ? "mt-1" : ""}>{question.instruction}</p> : null}
        </div>
      ) : null}
      {question.audioUrl ? (
        <div className="mb-5 rounded-[12px] border-2 border-[#E5E5E5] bg-[#F6F7FB] p-3 dark:border-white/10 dark:bg-white/5">
          <div className="mb-2 flex items-center justify-between gap-2 text-[12px] font-extrabold text-[#129BDC]"><span>{t.listeningAudio}</span>{question.audioTimestamp ? <span>{question.audioTimestamp}</span> : null}</div>
          <div className="flex flex-col gap-2 md:flex-row md:items-center">
            <audio ref={audioRef} controls preload="metadata" className="w-full min-w-0 rounded-full border border-[#D1D5DB] md:flex-1 dark:border-white/15" src={question.audioUrl}>Your browser does not support audio playback.</audio>
            <div className="flex justify-end gap-2 md:shrink-0">
              <button type="button" title={lang === "vi" ? "Lùi 5 giây" : "Back 5 seconds"} aria-label={lang === "vi" ? "Lùi 5 giây" : "Back 5 seconds"} onClick={() => { const audio = audioRef.current; if (audio) audio.currentTime = Math.max(0, audio.currentTime - 5) }} className="rounded-full border border-[#D1D5DB] bg-[#F0F2F5] px-3 py-1.5 text-xs font-bold text-[#050505] transition-colors hover:bg-[#E4E6EB] active:scale-95 md:h-[54px] dark:border-white/15 dark:bg-[#3A3B3C] dark:text-[#E4E6EB] dark:hover:bg-[#4E4F50]">- 5s</button>
              <button type="button" title={lang === "vi" ? "Tiến 5 giây" : "Forward 5 seconds"} aria-label={lang === "vi" ? "Tiến 5 giây" : "Forward 5 seconds"} onClick={() => { const audio = audioRef.current; if (audio) audio.currentTime = Math.min(Number.isFinite(audio.duration) ? audio.duration : audio.currentTime + 5, audio.currentTime + 5) }} className="rounded-full border border-[#D1D5DB] bg-[#F0F2F5] px-3 py-1.5 text-xs font-bold text-[#050505] transition-colors hover:bg-[#E4E6EB] active:scale-95 md:h-[54px] dark:border-white/15 dark:bg-[#3A3B3C] dark:text-[#E4E6EB] dark:hover:bg-[#4E4F50]">+ 5s</button>
            </div>
          </div>
        </div>
      ) : null}
      {!question.imageUrl && question.passage && !question.passage.trim().startsWith("Transcript:") ? <p className="mb-5 whitespace-pre-line rounded-[12px] border-2 border-[#E5E5E5] bg-[#F6F7FB] px-4 py-3 text-[13px] leading-6 text-[#4B4B4B] dark:border-white/10 dark:bg-white/5 dark:text-slate-200">{question.passage}</p> : null}
      {!question.imageUrl && question.referenceNotices ? <div className="mb-5 grid gap-2 sm:grid-cols-2">{Object.entries(question.referenceNotices).map(([key, notice]) => <div key={key} className="rounded-[10px] border border-[#E5E5E5] bg-[#F6F7FB] px-3 py-2 text-[12px] leading-5 text-[#4B4B4B] dark:border-white/10 dark:bg-white/5 dark:text-slate-200"><span className="font-extrabold text-[#129BDC]">{key}. </span>{notice}</div>)}</div> : null}
    </>
  )
}
