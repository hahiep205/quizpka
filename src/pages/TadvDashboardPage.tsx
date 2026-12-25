import { useCallback, useEffect, useMemo, useState } from "react"
import { appRoutes, navigate, useAppPath } from "@/app/navigation"
import { useAuth } from "@/auth/AuthProvider"
import type { ContactModalType } from "@/components/ContactModal"
import { DsaiPickerModal } from "@/components/DsaiPickerModal"
import { PaymentModal } from "@/components/PaymentModal"
import { PurchaseDetailDialog } from "@/components/PurchaseDetailDialog"
import { examCatalog, getSubjectById, type ExamCatalogItem } from "@/data/subjects"
import {
  computeConsecutiveStreak,
  computeTadvXp,
  getTodayDateKey,
  readTadvStudyState,
  recordStudyActivityToday,
  writeTadvStudyState,
  type TadvStudyState,
} from "@/data/tadvFlashcards"
import { tadvExamOptions } from "@/data/tadvExams"
import { tadvPaidExamOptions, tadvPaidPartExamOptions } from "@/data/tadvPaidExams"
import {
  readTadvCompletedStages,
  tadvRoadmapStages,
  writeTadvCompletedStages,
} from "@/data/tadvRoadmap"
import { markEntitlementOwned, useEntitlements } from "@/features/entitlements/useEntitlements"
import { tadvCopy } from "@/features/tadv-landing/tadvCopy"
import { TadvHistoryView } from "@/features/tadv-landing/TadvHistoryView"
import { TadvHomeView } from "@/features/tadv-landing/TadvHomeView"
import { TadvQuizSetupModal } from "@/features/tadv-landing/TadvQuizSetupModal"
import { TadvRoadmapExperience } from "@/features/tadv-landing/TadvRoadmapExperience"
import { TadvSampleIntroModal } from "@/features/tadv-landing/TadvSampleIntroModal"
import { TadvTestsView } from "@/features/tadv-landing/TadvTestsView"
import { TadvTheoryHub } from "@/features/tadv-landing/TadvTheoryHub"
import { TadvTopbar, type TadvNavKey } from "@/features/tadv-landing/TadvTopbar"
import "@/features/tadv-landing/tadvFonts.css"
import { goToPractice, readPracticeHistory, type PracticeHistoryItem } from "@/lib/practiceSession"
import { createPaidCheckout, formatSubjectPrice, getPaidProductId } from "@/lib/purchases"
import { useExamLaunch } from "@/lib/useExamLaunch"
import { cn } from "@/lib/utils"
import type { Language, Theme } from "@/shared/types/app"

type TadvDashboardView = "home" | "roadmap" | "theory" | "tests" | "history"

type TadvDashboardPageProps = {
  lang: Language
  theme: Theme
  onlineCount?: number
  onToggleLang: () => void
  onToggleTheme: () => void
  onOpenContact: (type: ContactModalType) => void
}

const TADV_SUBJECT_IDS = new Set(["tieng-anh-dau-vao", "tadv-traphi"])
const TADV_PAID_PRODUCT_ID = getPaidProductId("TADV02") ?? "tadv02"
const TADV_PAID_PRODUCTS = [TADV_PAID_PRODUCT_ID]

function getTadvDashboardView(pathname: string): TadvDashboardView {
  if (pathname === appRoutes.tadvRoadmap) return "roadmap"
  if (pathname === appRoutes.tadvTheory) return "theory"
  if (pathname === appRoutes.tadvTests) return "tests"
  if (pathname === appRoutes.tadvHistory) return "history"
  return "home"
}

function viewToRoute(view: TadvDashboardView) {
  if (view === "roadmap") return appRoutes.tadvRoadmap
  if (view === "theory") return appRoutes.tadvTheory
  if (view === "tests") return appRoutes.tadvTests
  if (view === "history") return appRoutes.tadvHistory
  return appRoutes.tadv
}

export function TadvDashboardPage({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onOpenContact,
}: TadvDashboardPageProps) {
  const pathname = useAppPath()
  const view = getTadvDashboardView(pathname)
  const t = tadvCopy[lang]
  const { user, profile, signOut } = useAuth()
  const userId = user?.id
  const userCreatedAt = user?.created_at

  useEffect(() => {
    const prevTitle = document.title
    document.title = lang === "vi" ? "TADV — Quizpka" : "TADV — Quizpka"
    return () => {
      document.title = prevTitle
    }
  }, [lang])

  const sampleExam = useMemo(
    () => examCatalog.find((e) => e.subjectId === "tieng-anh-dau-vao" && !e.hideFromCatalog) ?? null,
    [],
  )
  const paidExam = useMemo(
    () => examCatalog.find((e) => e.subjectId === "tadv-traphi" && !e.hideFromCatalog) ?? null,
    [],
  )

  const { owned } = useEntitlements(userId, TADV_PAID_PRODUCTS)
  const hasPaidAccess = Boolean(owned.has(TADV_PAID_PRODUCT_ID) || profile?.role === "admin")

  // Roadmap completion checklist
  const [completedStages, setCompletedStages] = useState<string[]>(() =>
    readTadvCompletedStages(userId),
  )
  useEffect(() => {
    setCompletedStages(readTadvCompletedStages(userId))
  }, [userId])

  // Study State (stars, streak, scratchpad, fontSize)
  const [studyState, setStudyState] = useState<TadvStudyState>(() => readTadvStudyState(userId))
  useEffect(() => {
    setStudyState(readTadvStudyState(userId))
  }, [userId])

  const updateStudyState = useCallback(
    (updater: (prev: TadvStudyState) => TadvStudyState) => {
      setStudyState((prev) => {
        const next = updater(prev)
        writeTadvStudyState(next, userId)
        return next
      })
    },
    [userId],
  )

  const toggleStageComplete = useCallback(
    (stageId: string) => {
      setCompletedStages((prev) => {
        const adding = !prev.includes(stageId)
        const next = adding ? [...prev, stageId] : prev.filter((id) => id !== stageId)
        writeTadvCompletedStages(next, userId)
        if (adding) {
          updateStudyState((s) => ({
            ...s,
            stageStars: { ...s.stageStars, [stageId]: 3 },
            streakDays: recordStudyActivityToday(s.streakDays),
          }))
        }
        return next
      })
    },
    [updateStudyState, userId],
  )

  const handleEarnStars = useCallback(
    (stageId: string, minStars: number) => {
      updateStudyState((s) => {
        const current = s.stageStars[stageId] ?? 0
        if (current >= minStars && s.streakDays.includes(getTodayDateKey())) return s
        return {
          ...s,
          stageStars: { ...s.stageStars, [stageId]: Math.max(current, minStars) },
          streakDays: recordStudyActivityToday(s.streakDays),
        }
      })
    },
    [updateStudyState],
  )

  // Shared Exam Launch & Payment Flow
  const {
    tadvPickerExam,
    tadvPaidPickerExam,
    setupExam,
    setupSubject,
    handleTryNow,
    handleTadvSelect,
    handleTadvPaidSelect,
    handleSetupClose,
    handleSetupStart,
    setTadvPickerExam,
    setTadvPaidPickerExam,
    setSetupExam,
  } = useExamLaunch(lang)

  const [purchaseExam, setPurchaseExam] = useState<ExamCatalogItem | null>(null)
  const [purchaseLoading, setPurchaseLoading] = useState(false)
  const [purchaseError, setPurchaseError] = useState<string | null>(null)
  const [payment, setPayment] = useState<{ qrUrl: string } | null>(null)
  const [paymentOrderId, setPaymentOrderId] = useState<string | null>(null)

  const openSampleFlow = useCallback(() => {
    if (sampleExam) handleTryNow(sampleExam)
  }, [handleTryNow, sampleExam])

  // Mobile: trang giới thiệu đề mẫu đã thay hộp thoại, nên vào thẳng cấu hình quiz.
  const startSampleSetup = useCallback(() => {
    if (!sampleExam) return
    const { id, questionBanks } = tadvExamOptions[0]
    setSetupExam({ ...sampleExam, id, questionBanks })
  }, [sampleExam, setSetupExam])

  // Nút back của máy đóng luôn bảng cấu hình cùng với trang bên dưới.
  const setupOpen = setupExam !== null
  useEffect(() => {
    if (!setupOpen) return
    const closeSetup = () => setSetupExam(null)
    window.addEventListener("popstate", closeSetup)
    return () => window.removeEventListener("popstate", closeSetup)
  }, [setSetupExam, setupOpen])

  const paidPriceLabel = (paidExam ? formatSubjectPrice(paidExam.subjectCode) : null) ?? t.tests.paidCta

  const openPaidFlow = useCallback(() => {
    if (!paidExam) return
    if (hasPaidAccess) {
      handleTryNow(paidExam)
    } else {
      setPurchaseError(null)
      setPurchaseExam(paidExam)
    }
  }, [handleTryNow, hasPaidAccess, paidExam])

  const openDirectPaidSet = useCallback(
    (optionId: string) => {
      if (!paidExam) return
      if (!hasPaidAccess) {
        setPurchaseError(null)
        setPurchaseExam(paidExam)
        return
      }
      const opt = tadvPaidExamOptions.find((o) => o.id === optionId)
      if (!opt) return
      setSetupExam({
        ...paidExam,
        id: opt.id,
        title: opt.title,
        description: opt.description,
        questionCount: opt.questionCount,
        durationMinutes: opt.durationMinutes,
      })
    },
    [hasPaidAccess, paidExam, setSetupExam],
  )

  const openPartPractice = useCallback(
    (partNumber: 1 | 2 | 3 | 4 | 5 | 6) => {
      if (!paidExam) return
      if (!hasPaidAccess) {
        setPurchaseError(null)
        setPurchaseExam(paidExam)
        return
      }
      const opt = tadvPaidPartExamOptions.find((o) => o.partNumber === partNumber)
      if (!opt) return
      setSetupExam({
        ...paidExam,
        id: opt.id,
        title: opt.title,
        description: opt.description,
        questionCount: opt.questionCount,
        durationMinutes: opt.durationMinutes,
      })
    },
    [hasPaidAccess, paidExam, setSetupExam],
  )

  const handlePracticeTarget = useCallback(
    (target: "sample" | "paid") => {
      if (target === "sample") openSampleFlow()
      else openPaidFlow()
    },
    [openPaidFlow, openSampleFlow],
  )

  const confirmPurchase = async () => {
    if (!purchaseExam || !user) return
    const productId = getPaidProductId(purchaseExam.subjectCode)
    if (!productId) return
    setPurchaseLoading(true)
    setPurchaseError(null)
    try {
      const res = await createPaidCheckout(productId)
      if (res.owned) {
        markEntitlementOwned(user.id, productId)
        setPurchaseExam(null)
        handleTryNow(purchaseExam)
        return
      }
      if (res.payment?.qrUrl) {
        setPurchaseExam(null)
        setPaymentOrderId(res.orderId ?? null)
        setPayment({ qrUrl: res.payment.qrUrl })
        return
      }
      setPurchaseError(
        lang === "vi"
          ? "Không tạo được đơn thanh toán. Vui lòng thử lại."
          : "Could not start checkout. Please try again.",
      )
    } catch (err) {
      setPurchaseError(err instanceof Error ? err.message : "Error")
    } finally {
      setPurchaseLoading(false)
    }
  }

  // TADV History & Live XP/Streak
  const tadvHistory = useMemo<PracticeHistoryItem[]>(() => {
    if (!userId) return []
    return readPracticeHistory(userId, userCreatedAt).filter((item) =>
      TADV_SUBJECT_IDS.has(item.subjectId),
    )
  }, [userCreatedAt, userId])

  const totalStars = useMemo(
    () =>
      tadvRoadmapStages.reduce((sum, s) => {
        const star = completedStages.includes(s.id) ? 3 : (studyState.stageStars[s.id] ?? 0)
        return sum + star
      }, 0),
    [completedStages, studyState.stageStars],
  )

  const xpInfo = useMemo(
    () =>
      computeTadvXp({
        completedStagesCount: completedStages.length,
        totalStars,
        masteredCardsCount: 0,
        attemptsCount: tadvHistory.length,
      }),
    [completedStages.length, tadvHistory.length, totalStars],
  )

  const streakCount = useMemo(
    () => computeConsecutiveStreak(studyState.streakDays),
    [studyState.streakDays],
  )

  const goView = (next: TadvDashboardView) => {
    navigate(viewToRoute(next))
  }

  const openTheoryTopic = (topicId: string) => {
    navigate(appRoutes.tadvTheory, { search: `?topic=${encodeURIComponent(topicId)}` })
    window.scrollTo({ top: 0 })
  }

  // Mobile page menu (roadmap, theory). Browser back/forward to another view closes it.
  const [menuView, setMenuView] = useState<TadvDashboardView | null>(null)
  if (menuView !== null && menuView !== view) setMenuView(null)
  const pageMenuOpen = menuView === view
  const closePageMenu = useCallback(() => setMenuView(null), [])

  const handleSelectNav = (key: TadvNavKey) => {
    goView(key)
  }

  const displayName =
    profile?.display_name?.trim() ||
    (user?.user_metadata?.full_name as string | undefined) ||
    user?.email?.split("@")[0] ||
    "Student"

  const handleSignOut = () => {
    void signOut().then(() => navigate(appRoutes.home, { replace: true }))
  }

  const handleRetryWrongItem = (item: PracticeHistoryItem) => {
    const wrongIds = item.wrongQuestions?.map((q) => q.id).filter(Boolean)
    if (!wrongIds || wrongIds.length === 0) return
    goToPractice({
      examId: item.examId,
      subjectId: item.subjectId,
      setup: { ...item.setup, mode: "practice" },
      lang: item.lang,
      chapterId: item.chapterId,
      questionIds: wrongIds,
      retryOfHistoryId: item.retryOfHistoryId ?? item.id,
      retryNumber: (item.retryNumber ?? 0) + 1,
    })
  }

  const handleRetakeHistoryItem = (item: PracticeHistoryItem) => {
    if (item.subjectId === "tieng-anh-dau-vao") {
      openSampleFlow()
      return
    }
    if (item.subjectId === "tadv-traphi") {
      const matched = tadvPaidExamOptions.find((o) => o.id === item.examId)
      if (matched) {
        openDirectPaidSet(matched.id)
        return
      }
      const matchedPart = tadvPaidPartExamOptions.find((o) => o.id === item.examId)
      if (matchedPart) {
        openPartPractice(matchedPart.partNumber)
        return
      }
      openPaidFlow()
      return
    }
    goView("tests")
  }

  const fontScaleClass =
    studyState.fontSize === "sm"
      ? "text-[14px]"
      : studyState.fontSize === "lg"
        ? "text-[17px]"
        : "text-[15px]"

  return (
    <div
      className={cn(
        "tadv-font-scope tadv-canvas min-h-svh text-[#100F3E] dark:text-slate-100",
        fontScaleClass,
      )}
    >
      {/* Unified ForumFlash-identical Top Header */}
      <TadvTopbar
        lang={lang}
        theme={theme}
        t={t}
        activeKey={view}
        onSelectNav={handleSelectNav}
        fontSize={studyState.fontSize}
        onChangeFontSize={(size) => updateStudyState((s) => ({ ...s, fontSize: size }))}
        onSetTheme={(next) => {
          if (next !== theme) onToggleTheme()
        }}
        onSetLang={(next) => {
          if (next !== lang) onToggleLang()
        }}
        authenticated
        xpInfo={xpInfo}
        streakCount={streakCount}
        studyDays={studyState.streakDays}
        userDisplayName={displayName}
        userEmail={user?.email ?? undefined}
        userAvatarUrl={profile?.avatar_url}
        onOpenSupport={() => onOpenContact("Support")}
        onOpenReport={() => onOpenContact("Report")}
        onSignOut={handleSignOut}
        onOpenPageMenu={
          view === "roadmap" || view === "theory" ? () => setMenuView(view) : undefined
        }
        pageMenuOpen={pageMenuOpen}
      />

      <main
        id="tadv-main"
        className="mx-auto w-full max-w-[1440px] px-3 pb-24 pt-4 min-[380px]:px-4 sm:px-6 sm:pt-6 md:px-8 md:pb-14 lg:pt-8 xl:px-10"
      >
        {/* ================================================================
            VIEW 1: TRANG CHỦ (/tadv)
           ================================================================ */}
        {view === "home" ? (
          <TadvHomeView
            paidPriceLabel={paidPriceLabel}
            lang={lang}
            t={t}
            authenticated
            hasPaidAccess={hasPaidAccess}
            xpInfo={xpInfo}
            streakCount={streakCount}
            streakDays={studyState.streakDays}
            completedStages={completedStages}
            onOpenRoadmap={() => goView("roadmap")}
            onOpenPart={(partNumber) => {
              navigate(appRoutes.tadvRoadmap, { search: `?part=${partNumber}` })
              window.scrollTo({ top: 0 })
            }}
            onOpenTheory={() => goView("theory")}
            onOpenTheoryTopic={openTheoryTopic}
            onOpenSample={openSampleFlow}
            onStartSample={startSampleSetup}
            onOpenPaidOrTests={() => goView("tests")}
            onPrimaryAction={() => goView("roadmap")}
          />
        ) : null}

        {/* ================================================================
            VIEW 2: LỘ TRÌNH 8 CHẶNG (/tadv/roadmap)
           ================================================================ */}
        {view === "roadmap" ? (
          <TadvRoadmapExperience
            lang={lang}
            t={t}
            completedStages={completedStages}
            onToggleComplete={toggleStageComplete}
            onEarnStars={handleEarnStars}
            onPractice={handlePracticeTarget}
            stageStars={studyState.stageStars}
            onOpenTheoryTopic={openTheoryTopic}
            menuOpen={pageMenuOpen}
            onCloseMenu={closePageMenu}
          />
        ) : null}

        {/* ================================================================
            VIEW 3: LÝ THUYẾT TRỌNG TÂM (/tadv/theory)
           ================================================================ */}
        {view === "theory" ? (
          <TadvTheoryHub
            lang={lang}
            userId={userId}
            onOpenRoadmap={() => goView("roadmap")}
            onOpenTests={() => goView("tests")}
            menuOpen={pageMenuOpen}
            onCloseMenu={closePageMenu}
          />
        ) : null}

        {/* ================================================================
            VIEW 3: ĐỀ THI (/tadv/tests)
           ================================================================ */}
        {view === "tests" ? (
          <TadvTestsView
            lang={lang}
            hasPaidAccess={hasPaidAccess}
            paidPriceLabel={paidPriceLabel}
            sampleCtaLabel={t.tests.sampleCta}
            paidOwnedCtaLabel={t.tests.paidOwnedCta}
            history={tadvHistory}
            onOpenSample={openSampleFlow}
            onOpenPaid={openPaidFlow}
            onOpenDirectPaidSet={openDirectPaidSet}
            onOpenPartPractice={openPartPractice}
          />
        ) : null}

        {/* ================================================================
            VIEW 4: LỊCH SỬ (/tadv/history)
           ================================================================ */}
        {view === "history" ? (
          <TadvHistoryView
            lang={lang}
            items={tadvHistory}
            onGoToTests={() => goView("tests")}
            onOpenSample={openSampleFlow}
            onRetakeItem={handleRetakeHistoryItem}
            onRetryWrongItem={handleRetryWrongItem}
          />
        ) : null}
      </main>

      {/* TADV-Dedicated Quiz Launch & Payment Modals */}
      <TadvSampleIntroModal
        open={Boolean(tadvPickerExam)}
        lang={lang}
        exam={tadvPickerExam}
        subject={tadvPickerExam ? getSubjectById(tadvPickerExam.subjectId) : null}
        onClose={() => setTadvPickerExam(null)}
        onSelect={handleTadvSelect}
      />

      <DsaiPickerModal
        open={Boolean(tadvPaidPickerExam)}
        lang={lang}
        exam={tadvPaidPickerExam}
        subject={tadvPaidPickerExam ? getSubjectById(tadvPaidPickerExam.subjectId) : null}
        options={tadvPaidExamOptions}
        onClose={() => setTadvPaidPickerExam(null)}
        onSelect={handleTadvPaidSelect}
      />

      <TadvQuizSetupModal
        open={Boolean(setupExam)}
        lang={lang}
        exam={setupExam}
        subject={setupSubject}
        onClose={handleSetupClose}
        onStart={handleSetupStart}
      />

      <PurchaseDetailDialog
        exam={purchaseExam}
        lang={lang}
        loading={purchaseLoading}
        error={purchaseError}
        onClose={() => {
          if (purchaseLoading) return
          setPurchaseExam(null)
          setPurchaseError(null)
        }}
        onConfirm={confirmPurchase}
      />

      <PaymentModal
        open={Boolean(payment)}
        lang={lang}
        payment={payment}
        productId={TADV_PAID_PRODUCT_ID}
        orderId={paymentOrderId}
        userId={user?.id}
        onClose={() => {
          setPayment(null)
          setPaymentOrderId(null)
        }}
        onPaid={() => {
          if (user) markEntitlementOwned(user.id, TADV_PAID_PRODUCT_ID)
          setPayment(null)
          setPaymentOrderId(null)
          if (paidExam) handleTryNow(paidExam)
        }}
      />
    </div>
  )
}
