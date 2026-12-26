import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from "react"
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Download,
  FileText,
  Flame,
  History,
  Home,
  Languages,
  Moon,
  Search,
  Settings,
  ShoppingBag,
  Sun,
  Trophy,
  UserRound,
  LogOut,
  X,
} from "lucide-react"
import { R2_SRC_ASSET_BASE } from "@/lib/mediaUrl"
import { QuizSetupModal, type QuizSetupValues } from "@/components/QuizSetupModal"
import { HcmChapterPickerModal } from "@/components/HcmChapterPickerModal"
import { ImageDocViewerModal } from "@/components/ImageDocViewerModal"
import { TadvPickerModal } from "@/components/TadvPickerModal"
import { DsaiPickerModal } from "@/components/DsaiPickerModal"
import { tadvPaidExamOptions } from "@/data/tadvPaidExams"
import { ToeicScopePickerModal } from "@/components/ToeicScopePickerModal"
import { getToeicScopeOption, type ToeicScope } from "@/data/toeic"
import { Card } from "@/components/ui/card"
import { Dialog } from "@/components/ui/dialog"
import { examCatalog, getSubjectById, type ExamCatalogItem, type Subject } from "@/data/subjects"
import { toMediaUrl } from "@/lib/mediaUrl"
import { cn, modalBodyClass, modalFooterClass, modalFrameClass, modalHeaderClass } from "@/lib/utils"
import { dashboardCopy as copy } from "@/shared/i18n"
import { useExamLaunch } from "@/lib/useExamLaunch"
import type { Language, Theme } from "@/shared/types/app"
import { useAuth } from "@/auth/AuthProvider"
import { COHORT_OPTIONS, SCHOOL_OR_FACULTY_OPTIONS, type Cohort, type SchoolOrFaculty } from "@/auth/profilePreferences"
import { navigate as navigateApp, appRoutes, getCurrentPath, type AppPath } from "@/app/navigation"
import { readStorage, writeStorage } from "@/lib/storage"
import { supabase } from "@/lib/supabase"
import { logActivityEvent } from "@/features/activity/lib/activityLog"
import { computeLearningStats, formatLearningDuration } from "@/lib/learningStats"
import { invalidateLeaderboardSnapshotCache } from "@/lib/leaderboard"
import { goToPractice } from "@/lib/practiceSession"
import type { PracticeHistoryItem } from "@/lib/practiceSession"
import { useSyncedHistory } from "@/features/history/api/userHistory"
import { MobileTabBar } from "@/components/MobileTabBar"
import { CatalogExamCard } from "@/components/CatalogExamCard"
import { DashboardPinnedTadvCard } from "@/components/DashboardPinnedTadvCard"
import { PaymentModal } from "@/components/PaymentModal"
import { PurchaseDetailDialog } from "@/components/PurchaseDetailDialog"
import { DashboardStatCard, dashboardStatGridClass } from "@/components/DashboardStatCard"
import { LeaderboardView } from "@/components/LeaderboardView"
import { DirectNotificationPopup } from "@/components/DirectNotificationPopup"
import { DashboardTadvModal } from "@/components/DashboardTadvModal"
import { consumePostLoginTadvModalPending, hasPendingPostLoginTadvModal } from "@/features/dashboard/lib/postLoginTadvModal"
import { formatTime } from "@/features/quiz/lib/quizHelpers"
import { createPaidCheckout, formatSubjectPrice, getAllPaidProductIds, getPaidProductId } from "@/lib/purchases"
import { loadEntitlements, markEntitlementOwned, useEntitlements } from "@/features/entitlements/useEntitlements"
import { useSubjectOverrides } from "@/hooks/useSubjectOverrides"
import { applySubjectDisplayOverrides, filterDownloadableSubjectExams, filterVisibleSubjectExams } from "@/features/admin/lib/subjectDisplay"
import type { ContactModalType } from "@/components/ContactModal"
import type { UserNotification } from "@/features/notifications/api/notifications"
import { PinnedTadvCard } from "@/features/notifications/PinnedTadvCard"
import { useNotifications } from "@/features/notifications/useNotifications"
import { loadLeaderboardVisibility, prefetchDashboardData, setCachedLeaderboardVisibility } from "@/features/dashboard/api/dashboardPrefetch"
import { DownloadPickerModal } from "@/components/DownloadPickerModal"
import { LoginRequiredModal } from "@/components/LoginRequiredModal"
import { DownloadLimitModal } from "@/components/DownloadLimitModal"
import { claimPdfDownload } from "@/features/downloads/lib/pdfQuota"
import { pdfLoginRequiredCopy } from "@/shared/i18n"

type Lang = Language
type DashboardView = "home" | "leaderboard" | "history" | "purchased" | "downloads" | "notifications" | "settings"
const paidExams = examCatalog.filter((exam) => !exam.hideFromCatalog && getPaidProductId(exam.subjectCode) !== null)
const freeExams = examCatalog.filter((exam) => !exam.hideFromCatalog && exam.subjectId !== "toeic" && getPaidProductId(exam.subjectCode) === null)

type DashboardPageProps = {
  lang: Lang
  theme: Theme
  onlineCount?: number
  onToggleLang: () => void
  onToggleTheme: () => void
  onOpenContact: (type: ContactModalType) => void
}

const navItems: Array<{
  key: DashboardView
  icon: ComponentType<{ className?: string }>
}> = [
    { key: "home", icon: SidebarHomeIcon },
    { key: "leaderboard", icon: SidebarRankingIcon },
    { key: "history", icon: SidebarHistoryIcon },
    { key: "purchased", icon: ShoppingBag },
    { key: "downloads", icon: SidebarDownloadsIcon },
    { key: "notifications", icon: Bell },
    { key: "settings", icon: SidebarSettingsIcon },
  ]

/** Các view bị ẩn khỏi điều hướng (vẫn tồn tại để modal tải PDF dùng chung). */
const hiddenDashboardViews: DashboardView[] = ["downloads"]

function SidebarSvg({ className, children }: { className?: string; children: React.ReactNode }) {
  return <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
}

function SidebarHomeIcon({ className }: { className?: string }) {
  return <SidebarSvg className={className}><path d="M20 20C20 20.5523 19.5523 21 19 21H5C4.44772 21 4 20.5523 4 20V11H1L11.3273 1.6115C11.7087 1.26475 12.2913 1.26475 12.6727 1.6115L23 11H20V20ZM11 13V19H13V13H11Z" /></SidebarSvg>
}

function SidebarRankingIcon({ className }: { className?: string }) {
  return <SidebarSvg className={className}><path d="M12 7C16.4183 7 20 10.5817 20 15C20 19.4183 16.4183 23 12 23C7.58172 23 4 19.4183 4 15C4 10.5817 7.58172 7 12 7ZM12 10.5L10.6775 13.1797L7.72025 13.6094L9.86012 15.6953L9.35497 18.6406L12 17.25L14.645 18.6406L14.1399 15.6953L16.2798 13.6094L13.3225 13.1797L12 10.5ZM13 1.99902L18 2V5L16.6366 6.13758C15.5305 5.55773 14.3025 5.17887 13.0011 5.04951L13 1.99902ZM11 1.99902L10.9997 5.04943C9.6984 5.17866 8.47046 5.55738 7.36441 6.13706L6 5V2L11 1.99902Z" /></SidebarSvg>
}

function SidebarHistoryIcon({ className }: { className?: string }) {
  return <SidebarSvg className={className}><path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C7.52232 22 3.73057 19.056 2.45404 15H4.58152C5.76829 17.9318 8.64466 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C9.099 4 6.5585 5.54489 5.15596 7.85721L8 10H2V4L3.69098 5.26797C5.52247 3.27193 8.15393 2 12 2ZM13 7V11.5858L16.2426 14.8284L14.8284 16.2426L11 12.4142V7H13Z" /></SidebarSvg>
}

function SidebarSettingsIcon({ className }: { className?: string }) {
  return <SidebarSvg className={className}><path d="M12 1L14.09 3.26L17.14 2.82L18.5 5.59L21.27 6.95L20.83 10L23.09 12L20.83 14L21.27 17.05L18.5 18.41L17.14 21.18L14.09 20.74L12 23L9.91 20.74L6.86 21.18L5.5 18.41L2.73 17.05L3.17 14L.91 12L3.17 10L2.73 6.95L5.5 5.59L6.86 2.82L9.91 3.26L12 1ZM12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8ZM12 10C13.1046 10 14 10.8954 14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10Z" /></SidebarSvg>
}

function SidebarDownloadsIcon({ className }: { className?: string }) {
  return <SidebarSvg className={className}><path d="M12 2C12 2 12 2 12 2C12 2 12 2 12 2M12 2V14M12 14L8 10M12 14L16 10M3 17V19C3 19.5523 3.44772 20 4 20H20C20.5523 20 21 19.5523 21 19V17" /></SidebarSvg>
}

const mobileNavLabels = {
  vi: {
    home: "Trang chủ",
    leaderboard: "Xếp hạng",
    history: "Lịch sử",
    settings: "Cài đặt",
    purchased: "Đã mua",
    downloads: "Tải về",
    notifications: "Thông báo",
  },
  en: {
    home: "Home",
    leaderboard: "Ranking",
    history: "History",
    settings: "Settings",
    purchased: "Purchased",
    downloads: "Downloads",
    notifications: "Notifications",
  },
} as const

const mobileNavIcons: Record<DashboardView, ComponentType<{ className?: string }>> = {
  home: Home,
  leaderboard: Trophy,
  history: History,
  settings: Settings,
  purchased: ShoppingBag,
  downloads: Download,
  notifications: Bell,
} as const

export function DashboardPage({
  lang,
  theme,
  onlineCount = 0,
  onToggleLang,
  onToggleTheme,
  onOpenContact,
}: DashboardPageProps) {
  const [activeView, setActiveView] = useState<DashboardView>(() => getDashboardView(getCurrentPath()))
  const [leaderboardComputedAt, setLeaderboardComputedAt] = useState<string | null>(null)
  const [tadvAnnouncementOpen, setTadvAnnouncementOpen] = useState(false)
  const { user: dashboardUser } = useAuth()
  const dashboardUserIdRef = useRef(dashboardUser?.id)
  dashboardUserIdRef.current = dashboardUser?.id
  useEffect(() => {
    if (!hasPendingPostLoginTadvModal()) return
    const timer = window.setTimeout(() => {
      if (consumePostLoginTadvModalPending()) {
        setTadvAnnouncementOpen(true)
      }
    }, 350)
    return () => window.clearTimeout(timer)
  }, [])
  useEffect(() => {
    if (!dashboardUser?.id) return
    const migrationKey = `quizpka:${dashboardUser.id}:leaderboard-visibility-server-v1`
    if (readStorage(migrationKey) === "true") return
    const storedVisibility = readStorage(`quizpka:${dashboardUser.id}:leaderboard-visible`)
    // Migrate the old local-only opt-out. Do not let a default "true" on a
    // second device overwrite the server's saved preference.
    if (storedVisibility !== "false") { writeStorage(migrationKey, "true"); return }
    void Promise.resolve(supabase.rpc("update_my_leaderboard_visibility", { p_visible: false })).then(({ error }) => {
      if (error) return
      writeStorage(migrationKey, "true")
      setCachedLeaderboardVisibility(dashboardUser.id, false)
      invalidateLeaderboardSnapshotCache(dashboardUser.id)
    }).catch(() => undefined)
  }, [dashboardUser?.id])
  useEffect(() => {
    const userId = dashboardUser?.id
    if (activeView !== "home" || !userId) return
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (connection?.saveData) return

    let started = false
    let timeoutId: number | undefined
    let idleId: number | undefined
    const run = () => {
      if (started || dashboardUserIdRef.current !== userId) return
      started = true
      void prefetchDashboardData(userId, dashboardUser?.created_at, () => dashboardUserIdRef.current === userId)
    }
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (idleWindow.requestIdleCallback) idleId = idleWindow.requestIdleCallback(run, { timeout: 1800 })
    else timeoutId = window.setTimeout(run, 450)
    return () => {
      if (!started && idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId)
      if (!started && timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [activeView, dashboardUser?.created_at, dashboardUser?.id])
  const { unreadCount: unreadNotificationCount } = useNotifications()
  const [payment, setPayment] = useState<{ payment: { qrUrl: string } } | null>(null)
  const [paymentProductId, setPaymentProductId] = useState("dsai101")
  const [paymentOrderId, setPaymentOrderId] = useState<string | null>(null)
  const [purchaseExam, setPurchaseExam] = useState<ExamCatalogItem | null>(null)
  const [purchaseLoading, setPurchaseLoading] = useState(false)
  const [purchaseError, setPurchaseError] = useState<string | null>(null)
  const handlePaidTryNow = async (exam: ExamCatalogItem) => {
    try {
      const productId = getPaidProductId(exam.subjectCode)
      if (!productId) return handleTryNow(exam)
      if (dashboardUser?.id && (await loadEntitlements(dashboardUser.id, [productId])).has(productId)) return handleTryNow(exam)
      setPurchaseError(null)
      setPurchaseExam(exam)
    } catch (error) { window.alert(error instanceof Error ? error.message : "Không thể tạo thanh toán. Vui lòng thử lại.") }
  }

  const confirmPurchase = async () => {
    if (!purchaseExam || purchaseLoading) return
    const productId = getPaidProductId(purchaseExam.subjectCode)
    if (!productId) return
    setPurchaseLoading(true)
    setPurchaseError(null)
    try {
      const result = await createPaidCheckout(productId)
      if (result.owned) {
        if (dashboardUser?.id) markEntitlementOwned(dashboardUser.id, productId)
        setPurchaseExam(null)
        handleTryNow(purchaseExam)
        return
      }
      if (!result.payment) throw new Error("Chưa cấu hình thông tin tài khoản thanh toán")
      setPaymentProductId(productId)
      setPaymentOrderId(result.orderId ?? null)
      setPurchaseExam(null)
      setPayment({ payment: result.payment })
      logActivityEvent(dashboardUser?.id, "purchase_start", { productId, orderId: result.orderId ?? null })
    } catch (error) {
      setPurchaseError(error instanceof Error ? error.message : "Không thể tạo thanh toán. Vui lòng thử lại.")
    } finally {
      setPurchaseLoading(false)
    }
  }

  useEffect(() => {
    logActivityEvent(dashboardUser?.id, "view_dashboard", {}, { oncePerSessionKey: `view_dashboard:${dashboardUser?.id ?? "anon"}` })
  }, [dashboardUser?.id, dashboardUser?.created_at])
  const [query, setQuery] = useState("")
  const searchTimer = useRef<number | undefined>(undefined)
  // Log distinct search terms (debounced, once per term per session) instead of
  // every keystroke, so search activity stays visible without flooding the log.
  const handleQueryChange = useCallback((value: string) => {
    setQuery(value)
    window.clearTimeout(searchTimer.current)
    const term = value.trim().toLowerCase()
    if (term.length < 2) return
    searchTimer.current = window.setTimeout(() => {
      try {
        const logged: string[] = JSON.parse(sessionStorage.getItem("quizpka-search-logged") ?? "[]")
        if (logged.includes(term)) return
        sessionStorage.setItem("quizpka-search-logged", JSON.stringify([...logged.slice(-49), term]))
      } catch {
        return
      }
      logActivityEvent(dashboardUser?.id, "search_exam", { query: value.trim().slice(0, 60) })
    }, 1500)
  }, [dashboardUser?.id])
  const [filter, setFilter] = useState<"all" | "free" | "paid" | "midterm" | "final" | "toeic">("all")
  const [toeicPickerExam, setToeicPickerExam] = useState<ExamCatalogItem | null>(null)
  const [toeicScope, setToeicScope] = useState<ToeicScope>("full")
  const [toeicSetupOpen, setToeicSetupOpen] = useState(false)
  const {
    pickerExam: hcmPickerExam,
    setupExam,
    pickerSubject,
    setupSubject,
    handlePickerSelect,
    handlePickerClose,
    imageDoc,
    handleImageDocClose,
    handleSetupClose,
    handleSetupStart,
    tadvPickerExam,
    handleTryNow,
    handleTadvSelect,
    setTadvPickerExam,
    dsaiPickerExam,
    handleDsaiSelect,
    setDsaiPickerExam,
    tadvPaidPickerExam,
    handleTadvPaidSelect,
    setTadvPaidPickerExam,
  } = useExamLaunch(lang)

  const [downloadPickerExam, setDownloadPickerExam] = useState<ExamCatalogItem | null>(null)
  const downloadPickerSubject = downloadPickerExam ? getSubjectById(downloadPickerExam.subjectId) : null
  const [pdfLoginOpen, setPdfLoginOpen] = useState(false)
  const [pdfQuotaOpen, setPdfQuotaOpen] = useState(false)
  // Khóa spam-click: mỗi cặp exam+chapter chỉ sinh 1 PDF tại 1 thời điểm.
  const downloadingRef = useRef<Set<string>>(new Set())

  const downloadExamPdf = async (exam: ExamCatalogItem, subject: Subject, chapterId: string) => {
    // Chốt chặn cứng: môn trả phí không bao giờ được tải PDF, dù UI nào gọi tới.
    if (getPaidProductId(subject.code) !== null) {
      window.alert(lang === "vi" ? "Môn trả phí không hỗ trợ tải PDF." : "Paid subjects cannot be downloaded as PDF.")
      return
    }
    // Khách vãng lai không thể tải: bắt đăng nhập trước.
    if (!dashboardUser?.id) { setPdfLoginOpen(true); return }
    // Giới hạn 10 lượt/ngày: hết lượt (hoặc bấm quá nhanh) thì báo và chặn, không sinh PDF.
    const quota = await claimPdfDownload()
    if (quota && ("rateLimited" in quota || !quota.allowed)) { setPdfQuotaOpen(true); return }
    // Chặn bấm liên tục khi file trước chưa sinh xong (đỡ tốn RPC + CPU browser).
    const inFlightKey = `${exam.id}:${chapterId}`
    if (downloadingRef.current.has(inFlightKey)) return
    downloadingRef.current.add(inFlightKey)
    try {
      logActivityEvent(dashboardUser?.id, "view_exam_detail", { examId: exam.id, chapterId, intent: "download_pdf" })
      const { fetchQuestionsForPdf } = await import("@/features/downloads/lib/fetchFreePdfData")
      const { generateFreePdf, downloadBlob, pdfFilename } = await import("@/features/downloads/lib/generateFreePdf")
      const { getChapterOptionsForSubject } = await import("@/data/subjectChapters")
      const { tadvExamOptions } = await import("@/data/tadvExams")
      // Resolve chapterLabel for cover
      let chapterLabel = chapterId === "all" ? (lang === "vi" ? "Toàn bộ" : "All") : chapterId
      const chOpts = getChapterOptionsForSubject(subject.id) ?? []
      const found = chOpts.find((c) => c.id === chapterId)
      if (found) chapterLabel = found.label[lang]
      const tadvOpt = tadvExamOptions.find((o) => o.id === chapterId)
      if (tadvOpt) chapterLabel = tadvOpt.title[lang]

      // TADV special: fetch its own banks (JSON in private Storage bucket)
      let questions
      if (tadvOpt) {
        const { downloadFreeBank } = await import("@/features/quiz/api/freeBankStorage")
        const banks = await Promise.all(
          tadvOpt.questionBanks.map((url) => downloadFreeBank(url))
        )
        const flat = banks.flatMap((b, bi) => {
          if ((b as unknown as { parts?: { questions: unknown[]; partTitle: string }[] }).parts?.length) {
            const parts = (b as unknown as { parts: { questions: { id: string | number; chapter?: string }[]; partTitle: string }[] }).parts
            return parts.flatMap((part) =>
              part.questions.map((q) => ({ ...(q as Record<string, unknown>), id: `${bi}-${String((q as { id: unknown }).id)}`, chapter: (q as { chapter?: string }).chapter ?? part.partTitle } as Record<string, unknown>))
            )
          }
          return (b.questions ?? []).map((q) => ({ ...q, id: `${bi}-${String(q.id)}` }))
        })
        questions = (flat as unknown as { question: string; options?: Record<string, string>; answer: string; explainAnswer?: string; explanation?: string; chapter?: string; imageUrl?: string; image?: string }[]).map((item, idx) => ({
          index: idx + 1,
          prompt: item.question,
          options: Object.keys(item.options ?? {}).sort().map((k) => ({ key: k, text: String(item.options?.[k] ?? "") })),
          answer: item.answer,
          explanation: (item.explainAnswer ?? item.explanation ?? (item as unknown as Record<string, string>).explain_answer ?? null) as string | null,
          chapter: (item.chapter as string) ?? null,
          imageUrl: toMediaUrl((item as unknown as Record<string, string>).imageUrl ?? (item as unknown as Record<string, string>).image) ?? null,
        }))
      } else {
        questions = await fetchQuestionsForPdf(subject, exam, chapterId)
      }

      const blob = await generateFreePdf(subject, exam, chapterLabel, questions, dashboardUser?.email ?? null)
      const filename = pdfFilename(subject, chapterId)
      downloadBlob(blob, filename)
      logActivityEvent(dashboardUser?.id, "download_pdf", {
        examId: exam.id,
        subjectId: subject.id,
        subjectCode: subject.code,
        chapterId,
        chapterLabel,
        questionCount: questions.length,
        email: dashboardUser?.email ?? null,
        filename,
      })
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e)
      window.alert(lang === "vi" ? `Không tạo được PDF: ${msg}` : `Failed to generate PDF: ${msg}`)
    } finally {
      downloadingRef.current.delete(inFlightKey)
    }
  }

  useEffect(() => {
    const syncView = () => setActiveView(getDashboardView(getCurrentPath()))
    window.addEventListener("popstate", syncView)
    return () => window.removeEventListener("popstate", syncView)
  }, [])

  const displayOverrides = useSubjectOverrides()
  const displayedCatalog = useMemo(
    () => applySubjectDisplayOverrides(filterVisibleSubjectExams(examCatalog, displayOverrides), displayOverrides),
    [displayOverrides],
  )
  const filteredExams = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(lang)
    return displayedCatalog.filter((exam) => {
      if (exam.hideFromCatalog) return false
      const isToeic = exam.subjectId === "toeic"
      if (filter === "toeic") {
        if (!isToeic) return false
      } else if (isToeic) {
        return false
      }
      const isPaid = getPaidProductId(exam.subjectCode) !== null
      const matchesFilter =
        filter === "all" || filter === "toeic"
          ? true
          : filter === "free"
            ? !isPaid
            : filter === "paid"
              ? isPaid
              : filter === "midterm"
                ? exam.type === "midterm"
                : exam.type === "final"
      const haystack = `${exam.title[lang]} ${exam.subjectName[lang]} ${exam.subjectCode}`.toLocaleLowerCase(lang)
      return matchesFilter && (!normalized || haystack.includes(normalized))
    })
  }, [displayedCatalog, filter, lang, query])

  const navigate = (view: DashboardView) => {
    setActiveView(view)
    const paths: Record<DashboardView, AppPath> = {
      home: appRoutes.dashboard,
      leaderboard: appRoutes.dashboardLeaderboard,
      history: appRoutes.dashboardHistory,
      purchased: appRoutes.dashboardPurchased,
      downloads: appRoutes.dashboardDownloads,
      notifications: appRoutes.dashboardNotifications,
      settings: appRoutes.dashboardSettings,
    }
    navigateApp(paths[view])
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleDashboardStart = (exam: ExamCatalogItem) => {
    if (exam.subjectId === "toeic") {
      setToeicScope("full")
      setToeicSetupOpen(false)
      setToeicPickerExam(exam)
      return
    }
    void handlePaidTryNow(exam)
  }

  const handleToeicPickerSelect = (scope: ToeicScope) => {
    setToeicScope(scope)
    setToeicSetupOpen(true)
  }

  const toeicScopeOption = toeicPickerExam ? getToeicScopeOption(toeicScope, toeicPickerExam.id) : null
  const toeicSetupExam: ExamCatalogItem | null = toeicPickerExam
    ? {
      ...toeicPickerExam,
      questionCount: toeicScopeOption?.count ?? toeicPickerExam.questionCount,
      durationMinutes: toeicScopeOption?.durationMinutes ?? toeicPickerExam.durationMinutes,
      title: toeicScopeOption
        ? {
          en: `${toeicPickerExam.title.en} - ${toeicScopeOption.label.en}`,
          vi: `${toeicPickerExam.title.vi} - ${toeicScopeOption.label.vi}`,
        }
        : toeicPickerExam.title,
    }
    : null
  const toeicSetupSubject = toeicPickerExam ? getSubjectById(toeicPickerExam.subjectId) : null

  const handleToeicSetupStart = (setup: QuizSetupValues) => {
    if (!toeicPickerExam) return
    goToPractice(
      {
        examId: toeicPickerExam.id,
        subjectId: toeicPickerExam.subjectId,
        setup,
        lang,
        toeicScope,
      },
    )
  }

  return (
    <div className="min-h-svh bg-[#F6F7FB] text-[#100F3E] transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <DirectNotificationPopup lang={lang} />
      <DashboardTadvModal
        open={tadvAnnouncementOpen}
        lang={lang}
        onClose={() => setTadvAnnouncementOpen(false)}
      />
      <DesktopSidebar activeView={activeView} lang={lang} unreadNotificationCount={unreadNotificationCount} onNavigate={navigate} />

      <div className="lg:pl-[200px]">
        <DashboardTopbar lang={lang} view={activeView} onlineCount={onlineCount} unreadNotificationCount={unreadNotificationCount} computedAt={leaderboardComputedAt} />

        <main className={cn("mx-auto w-full max-w-[1440px] px-3 pt-4 min-[380px]:px-4 sm:px-6 sm:pt-6 md:px-8 lg:px-8 lg:pb-12 lg:pt-8 xl:px-10", activeView === "notifications" ? "pb-[calc(24px+env(safe-area-inset-bottom))]" : "pb-[calc(108px+env(safe-area-inset-bottom))]")}>
          {activeView === "home" ? (
            <HomeDashboard
              lang={lang}
              query={query}
              filter={filter}
              filteredExams={filteredExams}
              onQueryChange={handleQueryChange}
              onFilterChange={setFilter}
              onStartExam={handleDashboardStart}
            />
          ) : null}
          {activeView === "leaderboard" ? <LeaderboardView lang={lang} onComputedAtChange={setLeaderboardComputedAt} /> : null}
          {activeView === "history" ? <EmptyView lang={lang} view="history" /> : null}
          {activeView === "purchased" ? <PurchasedView lang={lang} onStartExam={(exam) => void handlePaidTryNow(exam)} /> : null}
          {activeView === "downloads" ? <DownloadsView lang={lang} onRequestDownload={setDownloadPickerExam} /> : null}
          {activeView === "notifications" ? <NotificationsView lang={lang} /> : null}
          {activeView === "settings" ? (
            <SettingsView
              lang={lang}
              theme={theme}
              onToggleLang={onToggleLang}
              onToggleTheme={onToggleTheme}
              onOpenContact={onOpenContact}
            />
          ) : null}
        </main>
      </div>

      {activeView === "notifications" ? null : <MobileNav activeView={activeView} lang={lang} unreadNotificationCount={unreadNotificationCount} onNavigate={navigate} />}

      <HcmChapterPickerModal
        open={Boolean(hcmPickerExam)}
        lang={lang}
        exam={hcmPickerExam}
        subject={pickerSubject}
        onClose={handlePickerClose}
        onSelect={handlePickerSelect}
        onDownloadPdf={(exam, chapterId) => {
          const subject = pickerSubject ?? getSubjectById(exam.subjectId)
          if (!subject) return
          handlePickerClose()
          void downloadExamPdf(exam, subject, chapterId)
        }}
      />

      <ImageDocViewerModal
        open={Boolean(imageDoc)}
        lang={lang}
        title={imageDoc?.title ?? null}
        subjectId={imageDoc?.subjectId ?? null}
        documentId={imageDoc?.documentId ?? null}
        onClose={handleImageDocClose}
      />

      <TadvPickerModal
        open={Boolean(tadvPickerExam)}
        lang={lang}
        exam={tadvPickerExam}
        subject={tadvPickerExam ? getSubjectById(tadvPickerExam.subjectId) : null}
        onClose={() => setTadvPickerExam(null)}
        onSelect={handleTadvSelect}
      />

      <DsaiPickerModal
        open={Boolean(dsaiPickerExam)}
        lang={lang}
        exam={dsaiPickerExam}
        subject={dsaiPickerExam ? getSubjectById(dsaiPickerExam.subjectId) : null}
        onClose={() => setDsaiPickerExam(null)}
        onSelect={handleDsaiSelect}
      />

      <DsaiPickerModal
        open={Boolean(tadvPaidPickerExam)}
        lang={lang}
        exam={tadvPaidPickerExam}
        subject={tadvPaidPickerExam ? getSubjectById(tadvPaidPickerExam.subjectId) : null}
        onClose={() => setTadvPaidPickerExam(null)}
        onSelect={handleTadvPaidSelect}
        options={tadvPaidExamOptions}
      />

      <QuizSetupModal
        open={Boolean(setupExam)}
        lang={lang}
        exam={setupExam}
        subject={setupSubject}
        onClose={handleSetupClose}
        onStart={handleSetupStart}
        onDownloadPdf={(exam) => { handleSetupClose(); setDownloadPickerExam(exam) }}
      />

      <PaymentModal
        open={Boolean(payment)}
        lang={lang}
        payment={payment?.payment ?? null}
        productId={paymentProductId}
        orderId={paymentOrderId}
        userId={dashboardUser?.id}
        onClose={() => { setPayment(null); setPaymentOrderId(null) }}
        onPaid={() => {
          setPayment(null)
          setPaymentOrderId(null)
          navigate("purchased")
        }}
      />

      <PurchaseDetailDialog
        exam={purchaseExam}
        lang={lang}
        loading={purchaseLoading}
        error={purchaseError}
        onClose={() => { if (!purchaseLoading) { setPurchaseExam(null); setPurchaseError(null) } }}
        onConfirm={() => void confirmPurchase()}
      />

      <ToeicScopePickerModal
        open={Boolean(toeicPickerExam) && !toeicSetupOpen}
        lang={lang}
        examId={toeicPickerExam?.id ?? "toeic-test-01"}
        onClose={() => setToeicPickerExam(null)}
        onSelect={handleToeicPickerSelect}
      />

      <QuizSetupModal
        open={toeicSetupOpen && Boolean(toeicSetupExam)}
        lang={lang}
        exam={toeicSetupExam}
        subject={toeicSetupSubject}
        onClose={() => {
          setToeicSetupOpen(false)
          setToeicPickerExam(null)
        }}
        onStart={handleToeicSetupStart}
      />

      <DownloadPickerModal
        open={Boolean(downloadPickerExam)}
        lang={lang}
        exam={downloadPickerExam}
        subject={downloadPickerSubject}
        onClose={() => setDownloadPickerExam(null)}
        onConfirm={(chapterId) => {
          const exam = downloadPickerExam
          const subject = downloadPickerSubject
          if (!exam || !subject) return
          // Keep modal open while generating; close optimistically after start
          setDownloadPickerExam(null)
          void downloadExamPdf(exam, subject, chapterId)
        }}
      />

      <LoginRequiredModal
        open={pdfLoginOpen}
        lang={lang}
        onClose={() => setPdfLoginOpen(false)}
        title={pdfLoginRequiredCopy[lang].title}
        message={pdfLoginRequiredCopy[lang].message}
      />

      <DownloadLimitModal
        open={pdfQuotaOpen}
        lang={lang}
        onClose={() => setPdfQuotaOpen(false)}
      />
    </div>
  )
}

function getDashboardView(path: string): DashboardView {
  if (path === appRoutes.dashboardLeaderboard) return "leaderboard"
  if (path === appRoutes.dashboardHistory) return "history"
  if (path === appRoutes.dashboardPurchased) return "purchased"
  // Trang downloads đã ẩn khỏi điều hướng -> về home.
  if (path === appRoutes.dashboardDownloads) return "home"
  if (path === appRoutes.dashboardNotifications) return "notifications"
  if (path === appRoutes.dashboardSettings) return "settings"
  return "home"
}

function DownloadsView({ lang, onRequestDownload }: { lang: Lang; onRequestDownload: (exam: ExamCatalogItem) => void }) {
  const [query, setQuery] = useState("")
  const displayOverrides = useSubjectOverrides()
  const displayedFreeExams = useMemo(
    () => applySubjectDisplayOverrides(filterDownloadableSubjectExams(filterVisibleSubjectExams(freeExams, displayOverrides), displayOverrides), displayOverrides),
    [displayOverrides],
  )
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(lang)
    return displayedFreeExams.filter((exam) => {
      if (!q) return true
      const hay = `${exam.title[lang]} ${exam.subjectName[lang]} ${exam.subjectCode}`.toLocaleLowerCase(lang)
      return hay.includes(q)
    })
  }, [displayedFreeExams, query, lang])

  return (
    <section className="dashboard-reveal space-y-5">
      {/* Header intro — đồng bộ PurchasedView / HomeDashboard spacing */}
      <div className="relative overflow-hidden rounded-[16px] bg-gradient-to-br from-[#1CB0F6] via-[#1593d6] to-[#0B5ED7] px-4 py-3.5 text-white shadow-[0_4px_0_#0b6cb8] dark:shadow-[0_4px_0_rgba(0,0,0,0.45)] sm:px-5">
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -left-6 h-20 w-20 rounded-full bg-white/10" />
        <p className="relative flex items-start gap-2.5 text-[13px] font-semibold leading-5 text-white">
          <FileText className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
          <span>
            {lang === "vi"
              ? "Hiện tại, bạn có thể tải về các bộ tài liệu ôn tập miễn phí ở định dạng PDF để in ra. Mỗi tệp bao gồm cả phần Câu hỏi và Đáp án."
              : "You can now download free study materials as printable PDFs. Each file includes both Questions and Answers."}
          </span>
        </p>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block min-w-0 flex-1 sm:max-w-[420px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "vi" ? "Tìm môn, mã môn..." : "Search by subject, code..."}
            className="h-11 w-full rounded-[12px] border-2 border-[#E5E5E5] bg-white pl-10 pr-3 text-sm font-bold text-[#100F3E] shadow-[0_3px_0_#DCDCDC] outline-none transition focus:border-[#7DD3FC] dark:border-white/10 dark:bg-slate-900 dark:text-white dark:shadow-[0_3px_0_rgba(0,0,0,0.35)]"
          />
        </label>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
          {lang === "vi" ? `${filtered.length} bộ tài liệu miễn phí` : `${filtered.length} free sets`}
        </p>
        {query ? (
          <button
            type="button"
            onClick={() => { setQuery("") }}
            className="text-xs font-extrabold text-[#1CB0F6] hover:underline"
          >
            {lang === "vi" ? "Xóa lọc" : "Clear filters"}
          </button>
        ) : null}
      </div>

      {filtered.length ? (
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((exam) => (
            <CatalogExamCard
              key={exam.id}
              exam={exam}
              lang={lang}
              categoryLabel={exam.category.en === "General" ? (lang === "vi" ? "Đại cương" : "General") : (lang === "vi" ? "Chuyên ngành" : "Major")}
              questionsLabel={lang === "vi" ? "câu hỏi" : "questions"}
              footer={
                <button
                  type="button"
                  className="lp-btn lp-btn--secondary lp-btn--sm lp-btn--block mt-3 gap-1.5 px-2 text-[12px] sm:mt-5 sm:px-4 sm:text-sm"
                  onClick={() => onRequestDownload(exam)}
                >
                  <Download className="h-4 w-4" strokeWidth={2} />
                  {lang === "vi" ? "Tải PDF" : "Download PDF"}
                </button>
              }
            />
          ))}
        </div>
      ) : (
        <Card variant="dashed" className="py-14 text-center">
          <FileText className="mx-auto h-9 w-9 text-slate-300" />
          <p className="mt-3 text-sm font-bold text-slate-500">
            {lang === "vi" ? "Không tìm thấy tài liệu phù hợp." : "No matching materials found."}
          </p>
        </Card>
      )}
    </section>
  )
}

function PurchasedView({ lang, onStartExam }: { lang: Lang; onStartExam: (exam: ExamCatalogItem) => void }) {
  const { user } = useAuth()
  const displayOverrides = useSubjectOverrides()
  const displayedPaidExams = useMemo(
    () => applySubjectDisplayOverrides(filterVisibleSubjectExams(paidExams, displayOverrides), displayOverrides),
    [displayOverrides],
  )
  // One batched /purchases request for all 33 products (was N x hasProductPurchase).
  const allPaidProductIds = useMemo(() => getAllPaidProductIds(), [])
  const { owned, loading, error } = useEntitlements(user?.id, allPaidProductIds)
  const ownedIds = useMemo(
    () =>
      paidExams
        .filter((exam) => {
          const productId = getPaidProductId(exam.subjectCode)
          return productId !== null && owned.has(productId)
        })
        .map((exam) => exam.id),
    [owned],
  )

  return (
    <section className="mx-auto max-w-5xl space-y-5">
      {loading ? <Card variant="dashed" className="py-12 text-center"><p className="text-sm font-bold text-slate-500">{lang === "vi" ? "Đang kiểm tra giao dịch…" : "Checking purchases…"}</p></Card> : null}
      {!loading && error ? <Card variant="dashed" className="py-12 text-center"><p className="text-sm font-bold text-red-500">{lang === "vi" ? "Không thể tải danh sách tài liệu đã mua." : "Could not load purchased materials."}</p></Card> : null}
      {!loading && !error && ownedIds.length ? displayedPaidExams.filter((exam) => ownedIds.includes(exam.id)).map((purchasedExam) => (
        <article key={purchasedExam.id} className="group relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#1CB0F6] via-[#1593d6] to-[#0B5ED7] text-white shadow-[0_4px_0_#0b6cb8] transition-transform hover:-translate-y-0.5 dark:shadow-[0_4px_0_rgba(0,0,0,0.45)]">
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-8 -bottom-10 h-28 w-28 rounded-full bg-white/10" />
          <div className="relative p-4 pl-5 sm:p-6 sm:pl-7">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-white/15 text-white sm:h-12 sm:w-12">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0">
                    <span className="inline-flex rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.06em] text-white">{lang === "vi" ? "Đã mở khóa" : "Unlocked"}</span>
                    <p className="mt-1 hidden text-[11px] font-extrabold uppercase tracking-[0.08em] text-white/80">{purchasedExam.subjectCode}</p>
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-black leading-7 tracking-[-0.02em] text-white sm:text-xl">{purchasedExam.subjectName[lang]}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm font-semibold leading-6 text-white/75">{purchasedExam.description[lang]}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-white/15 px-3 py-2 text-xs font-extrabold text-white">
                    <FileText className="h-3.5 w-3.5" />{purchasedExam.questionCount} {lang === "vi" ? "câu hỏi" : "questions"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-white/15 px-3 py-2 text-xs font-extrabold text-white">
                    <Clock3 className="h-3.5 w-3.5" />{purchasedExam.durationMinutes} {lang === "vi" ? "phút" : "minutes"}
                  </span>
                </div>
              </div>
              <div className="md:w-44 md:shrink-0">
                <button type="button" className="lp-btn lp-btn--secondary lp-btn--block min-h-11 shadow-[0_3px_0_rgba(0,0,0,0.25)] md:w-full" onClick={() => onStartExam(purchasedExam)}>
                  {lang === "vi" ? "Ôn tập ngay" : "Practice now"}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <p className="mt-2 hidden text-center text-[10px] font-bold text-white/70 md:block">{lang === "vi" ? "Truy cập không giới hạn" : "Unlimited access"}</p>
              </div>
            </div>
          </div>
        </article>
      )) : null}
      {!loading && !error && !ownedIds.length ? <Card variant="dashed" className="py-12 text-center"><ShoppingBag className="mx-auto h-9 w-9 text-slate-300" /><p className="mt-3 text-sm font-bold text-slate-500">{lang === "vi" ? "Bạn chưa mua tài liệu nào." : "You have not purchased any materials yet."}</p></Card> : null}
    </section>
  )
}

function NotificationsView({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const { user } = useAuth()
  const [filter, setFilter] = useState<"all" | "unread">("all")
  const { page, unreadCount: unread, error: syncError, mutationError, mutating, refresh, loadMore, markRead, markAllRead } = useNotifications(filter)
  const { items: visibleItems, loading, error } = page
  useEffect(() => {
    logActivityEvent(user?.id, "view_notifications", {})
  }, [user?.id])
  const markAll = () => {
    logActivityEvent(user?.id, "read_notification", { mode: "all", count: unread })
    void markAllRead().catch(() => { /* Rendered through shared mutationError below. */ })
  }
  const read = (id: number) => {
    logActivityEvent(user?.id, "read_notification", { notificationId: id })
    void markRead(id).catch(() => { /* Rendered through shared mutationError below. */ })
  }
  const reload = () => { void refresh() }

  return (
    <section className="dashboard-reveal mx-auto max-w-4xl">
      <PinnedTadvCard lang={lang} />
      <div className="mb-4 flex flex-nowrap items-center justify-between gap-1.5 sm:gap-3">
        <div className="flex min-w-0 gap-1.5 sm:gap-2">
          <button type="button" className={cn("lp-chip min-w-0 shrink px-2 text-[11px] sm:px-3 sm:text-[13px]", filter === "all" && "is-active")} onClick={() => setFilter("all")}>{t.allNotifications}</button>
          <button type="button" className={cn("lp-chip min-w-0 shrink px-2 text-[11px] sm:px-3 sm:text-[13px]", filter === "unread" && "is-active")} onClick={() => setFilter("unread")}>{t.unreadNotifications}{unread ? ` (${unread})` : ""}</button>
        </div>
        {unread > 0 ? <button type="button" disabled={mutating} className="lp-btn lp-btn--secondary lp-btn--sm shrink-0 gap-1 px-2 text-[11px] sm:gap-2 sm:px-[18px] sm:text-[13px]" onClick={markAll}><CheckCircle2 className="h-4 w-4" /><span className="sm:hidden">{lang === "vi" ? "Đã đọc tất cả" : "Mark all read"}</span><span className="hidden sm:inline">{t.markAllRead}</span></button> : null}
      </div>

      {mutationError || syncError ? <p role="alert" className="mb-4 text-sm font-bold text-red-500">{mutationError ?? syncError}</p> : null}
      {loading && !visibleItems.length ? <div className="space-y-3" aria-busy="true"><NotificationSkeleton /><NotificationSkeleton /><NotificationSkeleton /></div> : null}
      {!loading && error ? <Card variant="dashed" className="py-12 text-center"><Bell className="mx-auto h-9 w-9 text-slate-300" /><p className="mt-3 text-sm font-bold text-red-500">{t.notificationLoadError}</p><button type="button" className="lp-btn lp-btn--secondary lp-btn--sm mt-4" onClick={reload}>{lang === "vi" ? "Thử lại" : "Try again"}</button></Card> : null}
      {!loading && !error && !visibleItems.length ? <Card variant="dashed" className="py-14 text-center"><Bell className="mx-auto h-9 w-9 text-slate-300" /><p className="mt-3 text-sm font-bold text-slate-500">{filter === "unread" ? (lang === "vi" ? "Bạn đã đọc tất cả thông báo." : "You have read all notifications.") : t.noNotifications}</p></Card> : null}
      {visibleItems.length ? <div className="space-y-3" aria-busy={loading}>{visibleItems.map((item) => <NotificationCard key={item.id} item={item} lang={lang} disabled={mutating || Boolean(item.readAt)} onRead={() => read(item.id)} />)}</div> : null}
      {page.hasMore ? <div className="mt-5 text-center"><button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" disabled={loading || mutating} onClick={() => void loadMore()}>{loading ? (lang === "vi" ? "Đang tải…" : "Loading…") : (lang === "vi" ? "Xem thêm" : "Load more")}</button></div> : null}
    </section>
  )
}

function NotificationSkeleton() {
  return <div className="h-[116px] animate-pulse rounded-[16px] border-2 border-slate-100 bg-white p-5 dark:border-white/5 dark:bg-slate-900"><div className="h-4 w-2/5 rounded bg-slate-100 dark:bg-white/10" /><div className="mt-3 h-3 w-full rounded bg-slate-100 dark:bg-white/10" /><div className="mt-2 h-3 w-4/5 rounded bg-slate-100 dark:bg-white/10" /></div>
}

function NotificationCard({ item, lang, onRead, disabled }: { item: UserNotification; lang: Lang; onRead: () => void; disabled: boolean }) {
  const date = new Date(item.createdAt)
  const formattedDate = Number.isNaN(date.getTime()) ? "" : date.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { dateStyle: "medium", timeStyle: "short" })
  return <article className={cn("relative overflow-hidden rounded-[16px] border-2 bg-white p-4 shadow-[0_3px_0_#DCDCDC] transition-shadow hover:shadow-[0_5px_0_#DCDCDC] dark:bg-slate-900 dark:shadow-none sm:p-5", item.readAt ? "border-slate-200 dark:border-white/10" : "border-sky-200 bg-sky-50/40 dark:border-sky-500/30 dark:bg-sky-500/5")}>
    {!item.readAt ? <span className="absolute inset-y-0 left-0 w-1 bg-[#1CB0F6]" /> : null}
    <button type="button" disabled={disabled} className="block w-full text-left" onClick={onRead} aria-label={lang === "vi" ? `Đánh dấu đã đọc: ${item.title}` : `Mark as read: ${item.title}`}>
      <div className="flex items-start gap-3">
        <span className={cn("mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", item.isDirect ? "bg-violet-50 text-violet-500 dark:bg-violet-500/10 dark:text-violet-300" : "bg-sky-50 text-sky-500 dark:bg-sky-500/10 dark:text-sky-300")}><Bell className="h-4 w-4" /></span>
        <div className="min-w-0 flex-1"><div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4"><h2 className="text-sm font-black leading-5 text-[#100F3E] dark:text-white sm:text-base">{item.title}</h2>{!item.readAt ? <span className="w-fit shrink-0 rounded-full bg-sky-100 px-2 py-1 text-[10px] font-black uppercase tracking-wide text-sky-600 dark:bg-sky-500/10 dark:text-sky-300">{lang === "vi" ? "Mới" : "New"}</span> : null}</div><p className="mt-2 whitespace-pre-wrap text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">{item.message}</p><p className="mt-3 text-xs font-bold text-slate-400">{formattedDate}{item.isDirect ? ` · ${lang === "vi" ? "Thông báo riêng" : "Personal notification"}` : ""}</p></div>
      </div>
    </button>
  </article>
}

function DesktopSidebar({
  activeView,
  lang,
  unreadNotificationCount,
  onNavigate,
}: {
  activeView: DashboardView
  lang: Lang
  unreadNotificationCount: number
  onNavigate: (view: DashboardView) => void
}) {
  const t = copy[lang]
  const { profile, signOut } = useAuth()
  const handleSignOut = () => { void signOut().then(() => navigateApp(appRoutes.home, { replace: true })) }
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[200px] border-r border-slate-200 bg-white px-4 py-5 dark:border-white/10 dark:bg-slate-900 lg:flex lg:flex-col">
      <a href="/" className="flex h-12 items-center px-3" aria-label="Quizpka">
        <img src={`${R2_SRC_ASSET_BASE}/logo.webp`} alt="Quizpka" className="h-8 w-auto object-contain" />
      </a>

      <nav className="mt-7 flex flex-1 flex-col gap-1.5" aria-label="Dashboard">
        {navItems.filter((item) => !hiddenDashboardViews.includes(item.key)).map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigate(item.key)}
              className={cn(
                "group relative flex w-full items-center gap-3.5 rounded-[var(--radius-sm)] px-[14px] py-[10px] text-left text-[12px] font-bold leading-5 text-[var(--gray-text)] transition-all duration-200",
                isActive
                  ? "bg-sky-50 text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300"
                  : "hover:bg-slate-50 hover:text-[#18181B] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
              )}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                <Icon className="h-[19px] w-[19px]" />
              </span>
              {item.key === "notifications" && unreadNotificationCount > 0 ? <span className="absolute right-2 top-1 min-w-5 rounded-full bg-red-500 px-1 text-center text-[10px] font-black leading-5 text-white shadow-sm ring-2 ring-white dark:ring-slate-900">{unreadNotificationCount > 99 ? "99+" : unreadNotificationCount}</span> : null}
              <span className="sidebar-label font-bold">{t.nav[item.key]}</span>
            </button>
          )
        })}
      </nav>

      <div className="border-t border-slate-200 pt-4 dark:border-white/10">
        <div className="mb-3 flex items-center gap-3 px-2">
          {profile?.avatar_url ? <img src={profile.avatar_url} alt="" className="h-9 w-9 rounded-xl object-cover" /> : <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-500 dark:bg-sky-500/10"><UserRound className="h-4 w-4" /></div>}
          <div className="min-w-0"><p className="truncate text-sm font-extrabold text-[#100F3E] dark:text-white">{profile?.display_name ?? profile?.email}</p><p className="truncate text-[11px] font-semibold text-slate-400">{profile?.email}</p></div>
        </div>
        <button type="button" className="lp-btn lp-btn--secondary lp-btn--sm lp-btn--block" onClick={handleSignOut}><LogOut className="h-4 w-4" />{lang === "vi" ? "Đăng xuất" : "Sign out"}</button>
      </div>
    </aside>
  )
}

function DashboardTopbar({ lang, view, onlineCount = 0, unreadNotificationCount = 0, computedAt }: Pick<DashboardPageProps, "lang" | "onlineCount"> & { view: DashboardView; unreadNotificationCount?: number; computedAt: string | null }) {
  const [showRankInfo, setShowRankInfo] = useState(false)
  const t = copy[lang]
  const topbarTitle =
    view === "leaderboard"
      ? t.leaderboardTitle
      : view === "history"
        ? t.historyTitle
        : view === "notifications"
          ? t.notificationsTitle
          : view === "settings"
            ? t.settingsTitle
            : view === "purchased"
              ? t.purchasedTitle
              : view === "downloads"
                ? lang === "vi" ? "Tải tài liệu miễn phí" : "Free Downloads"
                : lang === "vi" ? "Quiz dành cho PKAers" : "Quiz for PKAers"
  const pageMeta =
    view === "leaderboard"
      ? { icon: Trophy, title: t.leaderboardTitle }
      : view === "history"
        ? { icon: History, title: t.historyTitle }
        : view === "downloads"
          ? { icon: Download, title: lang === "vi" ? "Tải tài liệu miễn phí" : "Free Downloads" }
          : view === "notifications"
            ? { icon: Bell, title: t.notificationsTitle }
            : view === "settings"
              ? { icon: Settings, title: t.settingsTitle }
              : view === "purchased"
                ? { icon: ShoppingBag, title: lang === "vi" ? "Quiz đã mua" : "Purchased quizzes" }
                : null
  const PageIcon = pageMeta?.icon
  // Mobile: ẩn cụm chuông/Live và căn giữa tiêu đề ở 5 trang này.
  const hideMobileActions =
    view === "leaderboard" ||
    view === "history" ||
    view === "purchased" ||
    view === "downloads" ||
    view === "settings"
  const mobileTitleClass = "flex flex-1 items-center justify-center text-center text-[27px] lg:hidden"
  return (
    <header className="sticky top-0 z-30 bg-white/80 pt-[env(safe-area-inset-top)] backdrop-blur-2xl dark:bg-[#18191A]/80">
      <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between px-3 sm:h-16 sm:px-6 md:px-8 lg:h-[72px] lg:px-8 xl:px-10">
        {pageMeta && PageIcon ? (
          view === "leaderboard" ? (
            <div className="flex min-w-0 flex-1 items-center lg:hidden">
              <a href="/" className="flex min-w-0 flex-1 items-center justify-center text-center text-[27px]" aria-label={pageMeta.title}>
                <span className="name-logo">{pageMeta.title}</span>
              </a>
              <button
                type="button"
                onClick={() => setShowRankInfo(true)}
                aria-label={lang === "vi" ? "Thông tin cách tính điểm" : "Score information"}
                title={lang === "vi" ? "Thông tin cách tính điểm" : "Score information"}
                aria-haspopup="dialog"
                aria-expanded={showRankInfo}
                className="relative ml-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0F2F5] text-[#050505] transition-colors hover:bg-[#E4E6EB] active:scale-95 dark:bg-[#3A3B3C] dark:text-[#E4E6EB] dark:hover:bg-[#4E4F50]"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[19px] w-[19px]"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8V12" />
                    <path d="M12.125 15.75H12M12.25 15.75C12.25 15.8881 12.1381 16 12 16C11.8619 16 11.75 15.8881 11.75 15.75C11.75 15.6119 11.8619 15.5 12 15.5C12.1381 15.5 12.25 15.6119 12.25 15.75Z" />
                  </svg>
                </span>
              </button>
            </div>
          ) : view === "history" ? (
            <a href="/" className={mobileTitleClass} aria-label={lang === "vi" ? "Lịch sử làm quiz" : pageMeta.title}>
              <span className="name-logo">{lang === "vi" ? "Lịch sử" : pageMeta.title}</span>
            </a>
          ) : view === "purchased" ? (
            <a href="/" className={mobileTitleClass} aria-label={pageMeta.title}>
              <span className="name-logo">{lang === "vi" ? "Đã mua" : pageMeta.title}</span>
            </a>
          ) : view === "notifications" ? (
            <div className="flex min-w-0 flex-1 items-center gap-1 lg:hidden">
              <button
                type="button"
                onClick={() => navigateApp(appRoutes.dashboard)}
                aria-label={lang === "vi" ? "Quay lại dashboard" : "Back to dashboard"}
                title={lang === "vi" ? "Quay lại" : "Back"}
                className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0F2F5] text-[#050505] transition-colors hover:bg-[#E4E6EB] active:scale-95 dark:bg-[#3A3B3C] dark:text-[#E4E6EB] dark:hover:bg-[#4E4F50]"
              >
                <ArrowLeft className="h-5 w-5" strokeWidth={2} />
              </button>
              <a href="/" className="flex flex-1 items-center justify-center text-[27px]" aria-label={pageMeta.title}>
                <span className="name-logo">{pageMeta.title}</span>
              </a>
            </div>
          ) : view === "downloads" ? (
            <a href="/" className={mobileTitleClass} aria-label={pageMeta.title}>
              <span className="name-logo">{lang === "vi" ? "Tài liệu miễn phí" : pageMeta.title}</span>
            </a>
          ) : view === "settings" ? (
            <a href="/" className={mobileTitleClass} aria-label={pageMeta.title}>
              <span className="name-logo">{pageMeta.title}</span>
            </a>
          ) : (
            <div className="flex min-w-0 items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-[#E8F7FE] text-[#1CB0F6] sm:h-14 sm:w-14 sm:rounded-[16px] dark:bg-sky-500/10">
                <PageIcon className="h-5 w-5 sm:h-7 sm:w-7" />
              </div>
              <h2 className="truncate text-[22px] font-black leading-7 tracking-[-0.03em] text-[#100F3E] sm:text-[28px] dark:text-white">
                {pageMeta.title}
              </h2>
            </div>
          )
        ) : (
          <a href="/" className="flex items-center text-[27px] lg:hidden" aria-label={lang === "vi" ? "Quiz dành cho PKAers" : "Quiz for PKAers"}>
            <span className="name-logo">{lang === "vi" ? "Quiz dành cho PKAers" : "Quiz for PKAers"}</span>
          </a>
        )}

        <a href="/" className="hidden min-w-0 flex-1 lg:block" aria-label={topbarTitle}>
          <h2 className="truncate bg-gradient-to-r from-[#7DD3FC] via-[#1CB0F6] to-[#0A4FD6] bg-clip-text text-2xl font-black tracking-[-0.025em] text-transparent sm:text-[32px] lg:text-[36px]">{topbarTitle}</h2>
        </a>

        <div className={view === "notifications" || hideMobileActions ? "ml-auto hidden lg:block" : "ml-auto"}>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigateApp(appRoutes.dashboardNotifications)}
              aria-label={lang === "vi" ? "Thông báo" : "Notifications"}
              title={lang === "vi" ? "Thông báo" : "Notifications"}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F0F2F5] text-[#050505] transition-colors hover:bg-[#E4E6EB] active:scale-95 lg:hidden dark:bg-[#3A3B3C] dark:text-[#E4E6EB] dark:hover:bg-[#4E4F50]"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                <Bell className="h-[19px] w-[19px]" aria-hidden="true" />
              </span>
              {unreadNotificationCount > 0 ? <span className="absolute right-0.5 top-0.5 min-w-4 rounded-full bg-red-500 px-1 text-center text-[10px] font-black leading-4 text-white ring-2 ring-white dark:ring-slate-900">{unreadNotificationCount > 99 ? "99+" : unreadNotificationCount}</span> : null}
            </button>
            <span className="hidden items-center gap-1.5 rounded-full bg-[#F0F2F5] px-2.5 py-1 text-[11px] font-semibold text-emerald-600 lg:inline-flex dark:bg-[#3A3B3C] dark:text-emerald-300" title={lang === "vi" ? "Số người đang truy cập website" : "People currently visiting the website"}>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live</span>
              <span className="font-black tabular-nums text-slate-700 dark:text-slate-200">{onlineCount}</span>
            </span>
          </div>
        </div>
      </div>
      <Dialog
        open={showRankInfo && view === "leaderboard"}
        onClose={() => setShowRankInfo(false)}
        title={lang === "vi" ? "Thông tin điểm xếp hạng" : "Ranking score information"}
        closeLabel={lang === "vi" ? "Đóng" : "Close"}
        className="z-[85]"
        panelClassName="flex max-h-[calc(100dvh-2rem)] w-full max-w-[560px] flex-col overflow-hidden rounded-[20px] border-2 border-[#E5E5E5] bg-white shadow-[0_7px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-none"
      >
        <header className="flex min-h-[86px] shrink-0 items-start justify-between gap-4 border-b border-slate-100 px-4 py-3 sm:px-6 sm:py-5 dark:border-white/10">
          <div className="min-w-0">
            <p className="hidden text-[10px] font-black uppercase tracking-[0.12em] text-[#129BDC] sm:block">Quiz for PKAers</p>
            <h2 className="mt-1 text-lg font-black leading-6 text-[#100F3E] dark:text-white sm:text-2xl sm:leading-7">
              {lang === "vi" ? "Thông tin điểm xếp hạng" : "Ranking score information"}
            </h2>
          </div>
          <button type="button" className="lp-btn lp-btn--secondary lp-btn--icon shrink-0" onClick={() => setShowRankInfo(false)} aria-label={lang === "vi" ? "Đóng" : "Close"}>
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="space-y-3 overflow-y-auto p-4 sm:p-6">
          <div className="rounded-[16px] border border-sky-100 bg-[#F4FBFF] p-4 dark:border-sky-500/15 dark:bg-sky-500/[0.06]">
            <p className="text-xs font-black uppercase tracking-[0.08em] text-slate-400">{lang === "vi" ? "Công thức điểm" : "Score formula"}</p>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">{t.leaderboardFormula}</p>
          </div>
          <div className="rounded-[16px] border border-slate-100 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
            <p className="text-xs font-black uppercase tracking-[0.08em] text-slate-400">{lang === "vi" ? "Cập nhật" : "Updated"}</p>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">
              {computedAt ? new Date(computedAt).toLocaleString(lang === "vi" ? "vi-VN" : "en-US") : "—"}
            </p>
          </div>
        </div>
      </Dialog>
    </header>
  )
}

function LearningStatsGrid({ lang, className }: { lang: Lang; className?: string }) {
  const t = copy[lang]
  const { user } = useAuth()
  const { history } = useSyncedHistory(user?.id, user?.created_at)
  const stats = useMemo(() => computeLearningStats(history, "all"), [history])

  return (
    <section className={cn(dashboardStatGridClass, className)} aria-label="Statistics">
      <DashboardStatCard icon={Flame} value={String(stats.subjectsReviewed)} label={t.streak} tone="orange" />
      <DashboardStatCard icon={CheckCircle2} value={String(stats.attempts)} label={t.completed} tone="green" />
      <DashboardStatCard icon={BarChart3} value={`${stats.averageAccuracy}%`} label={t.accuracy} tone="blue" />
      <DashboardStatCard icon={Clock3} value={formatLearningDuration(stats.totalDurationSeconds)} label={t.studyTime} tone="violet" />
    </section>
  )
}

function HomeDashboard({
  lang,
  query,
  filter,
  filteredExams,
  onQueryChange,
  onFilterChange,
  onStartExam,
}: {
  lang: Lang
  query: string
  filter: "all" | "free" | "paid" | "midterm" | "final" | "toeic"
  filteredExams: ExamCatalogItem[]
  onQueryChange: (value: string) => void
  onFilterChange: (value: "all" | "free" | "paid" | "midterm" | "final" | "toeic") => void
  onStartExam: (exam: ExamCatalogItem) => void
}) {
  const t = copy[lang]

  return (
    <div className="space-y-6 dashboard-reveal sm:space-y-8">
      <LearningStatsGrid lang={lang} className="hidden sm:grid" />

      <section id="dashboard-documents" className="scroll-mt-24">
        <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:gap-4">
          <div className="flex flex-row items-center gap-2 sm:gap-3">
            <label className="relative block min-w-0 flex-[3] sm:flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder={t.search}
                className="h-11 w-full rounded-[12px] border-2 border-[#E5E5E5] bg-white pl-10 pr-3 text-sm font-bold text-[#100F3E] shadow-[0_3px_0_#DCDCDC] outline-none transition focus:border-[#7DD3FC] dark:border-white/10 dark:bg-slate-900 dark:text-white dark:shadow-[0_3px_0_rgba(0,0,0,0.35)]"
              />
            </label>
            <label className="relative block min-w-0 flex-[1] sm:hidden">
              <span className="sr-only">{lang === "vi" ? "Lọc bộ đề" : "Filter exam sets"}</span>
              <select
                value={filter}
                onChange={(event) => onFilterChange(event.target.value as "all" | "free" | "paid" | "midterm" | "final" | "toeic")}
                className="h-11 w-full appearance-none rounded-[12px] border-2 border-[#E5E5E5] bg-white pl-3 pr-10 text-sm font-bold text-[#100F3E] shadow-[0_3px_0_#DCDCDC] outline-none transition focus:border-[#7DD3FC] dark:border-white/10 dark:bg-slate-900 dark:text-white dark:shadow-[0_3px_0_rgba(0,0,0,0.35)]"
              >
                {(["all", "free", "paid", "midterm", "final", "toeic"] as const).map((item) => (
                  <option key={item} value={item}>{t[item]}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </label>
            <div className="hidden w-full grid-cols-3 gap-2 sm:grid sm:w-auto sm:grid-cols-none sm:grid-flow-col">
              {(["all", "free", "paid", "midterm", "final", "toeic"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onFilterChange(item)}
                  className={cn("lp-chip min-h-10 min-w-0 justify-center whitespace-nowrap px-2 text-xs sm:px-4 sm:text-sm", filter === item && "is-active")}
                >
                  {t[item]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredExams.length ? (
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {filteredExams.map((exam) =>
              exam.id === "tadv-sample" ? (
                <DashboardPinnedTadvCard key={exam.id} lang={lang} />
              ) : (
                <CatalogExamCard
                  key={exam.id}
                  exam={exam}
                  lang={lang}
                  categoryLabel={exam.subjectId === "toeic" ? "TOEIC" : exam.category.en === "General" ? t.general : t.major}
                  questionsLabel={t.questions}
                  hideHeaderOnMobile
                  footer={
                    <button type="button" className="lp-btn lp-btn--primary lp-btn--sm lp-btn--block mt-3 px-2 text-[12px] sm:mt-5 sm:px-4 sm:text-sm" onClick={() => onStartExam(exam)}>
                      {formatSubjectPrice(exam.subjectCode) ?? t.free}
                      <ArrowRight className="hidden h-4 w-4 sm:inline" />
                    </button>
                  }
                />
              ),
            )}
          </div>
        ) : (
          <Card variant="dashed" className="py-14 text-center">
            <FileText className="mx-auto h-9 w-9 text-slate-300" />
            <p className="mt-3 text-sm font-bold text-slate-500">{t.empty}</p>
          </Card>
        )}
      </section>

    </div>
  )
}

function EmptyView({ lang, view }: { lang: Lang; view: "history" }) {
  const t = copy[lang]
  const { user } = useAuth()
  const userId = user?.id
  const { history, loading, error } = useSyncedHistory(userId, user?.created_at)
  const [detailItemId, setDetailItemId] = useState<string | null>(null)
  const [wrongListItemId, setWrongListItemId] = useState<string | null>(null)
  const detailItem = history.find((item) => item.id === detailItemId)
  const wrongListItem = history.find((item) => item.id === wrongListItemId)

  useEffect(() => {
    setDetailItemId(null)
    setWrongListItemId(null)
  }, [userId])

  const retryWrong = (item: (typeof history)[number]) => {
    const ids = item.wrongQuestions?.map((question) => question.id) ?? []
    if (!ids.length) return
    goToPractice({
      examId: item.examId,
      subjectId: item.subjectId,
      setup: { ...item.setup, mode: "practice" },
      lang: item.lang,
      chapterId: item.chapterId,
      toeicScope: item.toeicScope,
      questionIds: ids,
      retryOfHistoryId: item.retryOfHistoryId ?? item.id,
      retryNumber: (item.retryNumber ?? 0) + 1,
    })
  }
  return (
    <section className="dashboard-reveal mx-auto max-w-4xl">
      <LearningStatsGrid lang={lang} className="mb-4 sm:hidden" />
      {error ? (
        <p role="alert" className="mb-3 rounded-[12px] border-2 border-amber-200 bg-amber-50 px-4 py-3 text-[13px] font-bold text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200">Không tải được lịch sử từ tài khoản, đang hiện bản lưu trên thiết bị này.</p>
      ) : null}
      {loading && !history.length ? (
        <p className="mb-3 text-sm font-bold text-slate-400">Đang tải lịch sử từ tài khoản…</p>
      ) : null}
      {history.length ? (
        <div className="overflow-hidden rounded-[16px] border-2 border-[#E5E5E5] bg-white shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-none sm:rounded-[20px]">
          <div className="overflow-x-auto">
            <table className="w-full table-fixed text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90 text-[10px] font-black uppercase tracking-[0.08em] text-slate-400 dark:border-white/10 dark:bg-white/5 sm:text-[11px]">
                  <th className="px-3 py-3 sm:px-4">{lang === "vi" ? "Bộ đề" : "Exam"}</th>
                  <th className="hidden w-28 px-3 py-3 sm:table-cell">{lang === "vi" ? "Loại bài" : "Mode"}</th>
                  <th className="hidden w-44 px-3 py-3 md:table-cell">{lang === "vi" ? "Hoàn thành" : "Completed"}</th>
                  <th className="hidden w-28 px-3 py-3 lg:table-cell">{lang === "vi" ? "Lượt làm" : "Attempt"}</th>
                  <th className="w-16 px-2 py-3 text-right sm:w-20 sm:px-3">{lang === "vi" ? "Điểm" : "Score"}</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item) => (
                  <HistoryAttemptRow
                    key={item.id}
                    item={item}
                    lang={lang}
                    onOpen={() => setDetailItemId(item.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : <div className="flex min-h-[360px] flex-col items-center justify-center rounded-[20px] border-2 border-dashed border-slate-200 bg-white/70 p-8 text-center dark:border-white/10 dark:bg-slate-900/60">
        <div className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#E8F7FE] text-[#1CB0F6] dark:bg-sky-500/10">
          {view === "history" ? <CalendarDays className="h-8 w-8" /> : null}
        </div>
        <p className="mt-5 max-w-md text-sm font-bold leading-6 text-slate-500 dark:text-slate-400">{t.activityEmpty}</p>
      </div>}
      <HistoryAttemptDialog
        item={detailItem}
        lang={lang}
        onClose={() => setDetailItemId(null)}
        onShowWrong={() => {
          if (!detailItem) return
          setWrongListItemId(detailItem.id)
          setDetailItemId(null)
        }}
        onRetry={() => { if (detailItem) retryWrong(detailItem) }}
      />
      <WrongAnswersDialog
        item={wrongListItem}
        lang={lang}
        onClose={() => setWrongListItemId(null)}
        onRetry={() => {
          if (wrongListItem) retryWrong(wrongListItem)
        }}
      />
    </section>
  )
}

type HistoryItem = PracticeHistoryItem

function HistoryAttemptRow({ item, lang, onOpen }: {
  item: HistoryItem
  lang: Lang
  onOpen: () => void
}) {
  const completedAt = new Date(item.completedAt).toLocaleString(lang === "vi" ? "vi-VN" : "en-US")
  const mode = item.mode === "exam"
    ? lang === "vi" ? "Thi thử" : "Exam"
    : lang === "vi" ? "Luyện tập" : "Practice"
  const retry = item.retryNumber
    ? lang === "vi" ? `Làm lại lần ${item.retryNumber}` : `Retry ${item.retryNumber}`
    : lang === "vi" ? "Lần đầu" : "First attempt"
  return (
    <tr
      role="button"
      tabIndex={0}
      aria-label={lang === "vi" ? `Xem chi tiết ${item.title}` : `View details for ${item.title}`}
      onClick={onOpen}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onOpen() } }}
      className="group cursor-pointer border-b border-slate-100 transition-colors last:border-b-0 hover:bg-sky-50/70 focus-visible:bg-sky-50/70 focus-visible:outline-none dark:border-white/5 dark:hover:bg-sky-500/10 dark:focus-visible:bg-sky-500/10"
    >
      <td className="px-3 py-3 sm:px-4 sm:py-4">
        <div className="block w-full text-left">
          <span className="line-clamp-2 font-extrabold leading-5 text-[#100F3E] dark:text-white sm:text-[15px]">{item.title}</span>
          <span className="mt-1 block truncate text-[10px] font-bold text-slate-400 sm:text-xs md:hidden">
            {completedAt}<span className="sm:hidden"> · {mode}</span>
          </span>
          <span className="mt-1 block truncate text-[10px] font-extrabold text-[#129BDC] dark:text-sky-300 sm:text-xs lg:hidden">{retry}</span>
        </div>
      </td>
      <td className="hidden px-3 py-3 sm:table-cell">
        <span className={cn("inline-flex rounded-full px-2.5 py-1 text-[11px] font-extrabold", item.mode === "exam" ? "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300" : "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300")}>{mode}</span>
      </td>
      <td className="hidden px-3 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 md:table-cell">{completedAt}</td>
      <td className="hidden px-3 py-3 lg:table-cell"><span className="inline-flex rounded-full bg-[#E8F7FE] px-2.5 py-1 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">{retry}</span></td>
      <td className="px-2 py-3 text-right sm:px-3"><span className="whitespace-nowrap text-sm font-black text-[#1CB0F6] sm:text-base">{item.score.toFixed(1)}<span className="text-[10px] text-slate-400 sm:text-xs">/10</span></span></td>
    </tr>
  )
}

function HistoryAttemptDialog({ item, lang, onClose, onShowWrong, onRetry }: {
  item?: HistoryItem
  lang: Lang
  onClose: () => void
  onShowWrong: () => void
  onRetry: () => void
}) {
  const wrong = item?.wrongQuestions ?? []
  const mode = item?.mode === "exam"
    ? lang === "vi" ? "Thi thử" : "Exam"
    : lang === "vi" ? "Luyện tập" : "Practice"
  const retry = item?.retryNumber
    ? lang === "vi" ? `Làm lại lần ${item.retryNumber}` : `Retry ${item.retryNumber}`
    : lang === "vi" ? "Lần đầu" : "First attempt"
  return <Dialog
    open={Boolean(item)}
    onClose={onClose}
    title={lang === "vi" ? "Chi tiết lần làm bài" : "Attempt details"}
    closeLabel={lang === "vi" ? "Đóng" : "Close"}
    className="z-[90]"
    panelClassName="w-full max-w-[640px] overflow-hidden rounded-[20px] border-2 border-[#E5E5E5] bg-white shadow-[0_6px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-none"
  >
    <div className="flex min-h-[100px] items-start justify-between gap-4 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5 dark:border-white/10">
      <div className="min-w-0">
        <p className="hidden text-[10px] font-black uppercase tracking-[0.12em] text-[#129BDC] sm:block">{lang === "vi" ? "Chi tiết lần làm bài" : "Attempt details"}</p>
        <h2 className="mt-1 line-clamp-2 text-lg font-black leading-6 text-[#100F3E] dark:text-white sm:text-xl">{item?.title}</h2>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-400">
          <span>{item ? new Date(item.completedAt).toLocaleString(lang === "vi" ? "vi-VN" : "en-US") : ""}</span>
          <span aria-hidden="true">·</span><span>{mode}</span><span aria-hidden="true">·</span><span>{retry}</span>
        </div>
      </div>
      <button type="button" className="lp-btn lp-btn--secondary lp-btn--icon shrink-0" onClick={onClose} aria-label={lang === "vi" ? "Đóng" : "Close"}><X className="h-4 w-4" /></button>
    </div>
    <div className="max-h-[min(65dvh,360px)] overflow-y-auto p-4 sm:p-6">
      <div className="rounded-[16px] bg-gradient-to-br from-[#E8F7FE] to-white p-4 dark:from-sky-500/10 dark:to-slate-900">
        <p className="text-xs font-black uppercase tracking-wide text-slate-400">{lang === "vi" ? "Điểm số" : "Score"}</p>
        <p className="mt-1 text-4xl font-black text-[#1CB0F6]">{item?.score.toFixed(1)}<span className="text-lg text-slate-400">/10</span></p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5 text-center sm:grid-cols-4 sm:gap-3">
        <HistoryMetric label={lang === "vi" ? "Đúng" : "Correct"} value={String(item?.correct ?? 0)} />
        <HistoryMetric label={lang === "vi" ? "Sai / chưa làm" : "Wrong / skipped"} value={String(wrong.length)} />
        <HistoryMetric label={lang === "vi" ? "Độ chính xác" : "Accuracy"} value={`${item?.accuracy ?? 0}%`} />
        <HistoryMetric label={lang === "vi" ? "Thời gian" : "Duration"} value={formatTime(item?.durationSeconds ?? 0)} />
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2 border-t border-slate-100 p-4 sm:flex sm:justify-end sm:px-6 dark:border-white/10">
      <button type="button" className="lp-btn lp-btn--secondary lp-btn--sm min-w-0 px-2 text-xs sm:px-[18px] sm:text-[13px]" disabled={!wrong.length} onClick={onShowWrong}>{lang === "vi" ? "Xem các câu sai" : "View wrong answers"}</button>
      <button type="button" className="lp-btn lp-btn--primary lp-btn--sm min-w-0 px-2 text-xs sm:px-[18px] sm:text-[13px]" disabled={!wrong.length} onClick={onRetry}>{lang === "vi" ? "Làm lại câu sai" : "Retry wrong answers"}</button>
    </div>
  </Dialog>
}

function WrongAnswersDialog({ item, lang, onClose, onRetry }: {
  item?: HistoryItem
  lang: Lang
  onClose: () => void
  onRetry: () => void
}) {
  const wrong = item?.wrongQuestions ?? []
  return (
    <Dialog
      open={Boolean(item)}
      onClose={onClose}
      title={lang === "vi" ? "Danh sách câu sai" : "Wrong answers"}
      closeLabel={lang === "vi" ? "Đóng" : "Close"}
      className="z-[100]"
      panelClassName={cn("max-w-[720px] rounded-[18px] border-2 border-[#E5E5E5] bg-white shadow-[0_6px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-none", modalFrameClass)}
    >
      <div className={modalHeaderClass}>
        <div className="min-w-0">
          <h2 className="text-lg font-black text-[#100F3E] dark:text-white">{lang === "vi" ? "Danh sách câu sai" : "Wrong answers"}</h2>
          <p className="mt-1 truncate text-sm font-semibold text-slate-500 dark:text-slate-400">{item?.title}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-extrabold text-rose-600 dark:bg-rose-500/10 dark:text-rose-300">{wrong.length} {lang === "vi" ? "câu" : "questions"}</span>
          <button type="button" className="lp-btn lp-btn--secondary lp-btn--icon" onClick={onClose} aria-label={lang === "vi" ? "Đóng" : "Close"}>
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
      <div className={cn(modalBodyClass, "space-y-3")}>
        {wrong.map((question, index) => <div key={question.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-white/5">
          <div className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-black text-[#129BDC] shadow-sm dark:bg-slate-800">{index + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
                <p className="w-full min-w-0 text-sm font-bold leading-5 text-[#100F3E] dark:text-white sm:flex-1">{question.prompt}</p>
                {question.wasSkipped ? <span className="shrink-0 rounded-full bg-amber-100 px-2 py-1 text-[11px] font-extrabold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">{lang === "vi" ? "Chưa làm" : "Skipped"}</span> : null}
              </div>
              <p className="mt-2 text-xs font-semibold leading-5 text-emerald-600">{lang === "vi" ? "Đáp án đúng" : "Correct answer"}: {question.correctAnswer}</p>
            </div>
          </div>
        </div>)}
      </div>
      <div className={modalFooterClass}>
        <button type="button" className="lp-btn lp-btn--secondary lp-btn--sm" onClick={onClose}>{lang === "vi" ? "Đóng" : "Close"}</button>
        <button type="button" className="lp-btn lp-btn--primary lp-btn--sm" disabled={!wrong.length} onClick={onRetry}>{lang === "vi" ? "Làm lại câu sai" : "Retry wrong answers"}</button>
      </div>
    </Dialog>
  )
}

function HistoryMetric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-white/5"><p className="text-lg font-black text-[#100F3E] dark:text-white">{value}</p><p className="text-xs font-bold text-slate-400">{label}</p></div>
}

function SettingsView({ lang, theme, onToggleLang, onToggleTheme, onOpenContact }: DashboardPageProps) {
  const t = copy[lang]
  const { profile, updateAccountPreferences, signOut, user } = useAuth()
  const [displayName, setDisplayName] = useState(profile?.display_name ?? "")
  const [school, setSchool] = useState(profile?.school_or_faculty ?? "")
  const [cohort, setCohort] = useState(profile?.cohort ?? "")
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState(false)
  const [preferencesSaving, setPreferencesSaving] = useState(false)
  const [preferencesSaveError, setPreferencesSaveError] = useState(false)
  const [visibilitySaveError, setVisibilitySaveError] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(profile?.sound_enabled ?? (readStorage(`quizpka:${user?.id ?? "anonymous"}:sound-enabled`) !== "false"))
  const [leaderboardVisible, setLeaderboardVisible] = useState(() => readStorage(`quizpka:${user?.id ?? "anonymous"}:leaderboard-visible`) !== "false")
  const [visibilitySaving, setVisibilitySaving] = useState(false)
  const [emailUpdates, setEmailUpdates] = useState(profile?.email_updates_enabled ?? (readStorage(`quizpka:${user?.id ?? "anonymous"}:email-updates`) === "true"))

  useEffect(() => { setDisplayName(profile?.display_name ?? "") }, [profile?.display_name])
  useEffect(() => { setSchool(profile?.school_or_faculty ?? "") }, [profile?.school_or_faculty])
  useEffect(() => { setCohort(profile?.cohort ?? "") }, [profile?.cohort])
  useEffect(() => { if (profile?.sound_enabled !== null && profile?.sound_enabled !== undefined) setSoundEnabled(profile.sound_enabled) }, [profile?.sound_enabled])
  useEffect(() => { if (profile?.email_updates_enabled !== null && profile?.email_updates_enabled !== undefined) setEmailUpdates(profile.email_updates_enabled) }, [profile?.email_updates_enabled])
  useEffect(() => {
    if (!user?.id) return
    let cancelled = false
    void loadLeaderboardVisibility(user.id).then((visible) => {
      if (cancelled) return
      setLeaderboardVisible(visible)
      writeStorage(`quizpka:${user.id}:leaderboard-visible`, String(visible))
      setVisibilitySaveError(false)
    }).catch(() => { if (!cancelled) setVisibilitySaveError(true) })
    return () => { cancelled = true }
  }, [user?.id])
  const saveProfile = async () => {
    setSaving(true); setSaved(false); setSaveError(false)
    try {
      await updateAccountPreferences({ display_name: displayName.trim() || null, school_or_faculty: (school || null) as SchoolOrFaculty | null, cohort: (cohort || null) as Cohort | null })
      setSaved(true)
    } catch { setSaveError(true) } finally { setSaving(false) }
  }

  const savePreference = async (key: "sound_enabled" | "email_updates_enabled", value: boolean) => {
    if (preferencesSaving) return
    setPreferencesSaving(true)
    setPreferencesSaveError(false)
    try {
      await updateAccountPreferences({ [key]: value })
      if (key === "sound_enabled") setSoundEnabled(value)
      else setEmailUpdates(value)
    } catch {
      setPreferencesSaveError(true)
    } finally {
      setPreferencesSaving(false)
    }
  }

  const saveLeaderboardVisibility = async (nextValue: boolean) => {
    if (!user?.id || visibilitySaving) return
    setVisibilitySaving(true)
    setVisibilitySaveError(false)
    try {
      const { error } = await supabase.rpc("update_my_leaderboard_visibility", { p_visible: nextValue })
      if (error) throw error
      setLeaderboardVisible(nextValue)
      setCachedLeaderboardVisibility(user.id, nextValue)
      writeStorage(`quizpka:${user.id}:leaderboard-visible`, String(nextValue))
      invalidateLeaderboardSnapshotCache(user.id)
    } catch {
      setVisibilitySaveError(true)
    } finally {
      setVisibilitySaving(false)
    }
  }

  return (
    <section className="dashboard-reveal mx-auto max-w-5xl">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-[16px] border border-slate-200 bg-white p-4 shadow-[0_3px_0_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_3px_0_rgba(0,0,0,0.3)] sm:rounded-[20px] sm:p-6 sm:shadow-[0_4px_0_rgba(15,23,42,0.06)] dark:sm:shadow-[0_4px_0_rgba(0,0,0,0.3)] lg:col-span-2">
          <div><h3 className="text-lg font-black text-[#100F3E] dark:text-white sm:text-xl">{lang === "vi" ? "Thông tin cá nhân" : "Profile"}</h3><p className="mt-1 text-[13px] font-semibold text-slate-500 dark:text-slate-400 sm:text-sm">{lang === "vi" ? "Thông tin tài khoản Google" : "Your Google account"}</p></div>
          <div className="mt-6 grid gap-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-8">
            <div className="flex flex-col items-center justify-center border-b border-slate-100 pb-6 md:border-b-0 md:border-r md:pb-0 md:pr-8 dark:border-white/10">{profile?.avatar_url ? <img src={profile.avatar_url} alt="" className="h-20 w-20 rounded-[20px] object-cover shadow-md sm:h-24 sm:w-24 sm:rounded-3xl" /> : <div className="flex h-20 w-20 items-center justify-center rounded-[20px] bg-sky-50 text-sky-500 dark:bg-sky-500/10 sm:h-24 sm:w-24 sm:rounded-3xl"><UserRound className="h-8 w-8 sm:h-9 sm:w-9" /></div>}<p className="mt-3 text-xs font-bold text-slate-400 sm:mt-4">Email</p><p className="mt-1 max-w-full truncate text-center text-sm font-bold text-slate-700 dark:text-slate-200">{profile?.email}</p></div>
            <div className="min-w-0 self-center">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-extrabold text-slate-600 dark:text-slate-300 sm:col-span-2">{lang === "vi" ? "Tên hiển thị" : "Display name"}<input value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100 dark:border-white/10 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-700 dark:focus:ring-sky-500/10" maxLength={80} /></label>
                <label className="block text-sm font-extrabold text-slate-600 dark:text-slate-300">{lang === "vi" ? "Trường/Khoa" : "School/Faculty"}<select value={school} onChange={(e) => setSchool(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-slate-800 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100 dark:border-white/10 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-700 dark:focus:ring-sky-500/10"><option value="">{lang === "vi" ? "Chưa cập nhật" : "Not set"}</option>{SCHOOL_OR_FACULTY_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
                <label className="block text-sm font-extrabold text-slate-600 dark:text-slate-300">{lang === "vi" ? "Khóa" : "Cohort"}<select value={cohort} onChange={(e) => setCohort(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-slate-800 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100 dark:border-white/10 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-700 dark:focus:ring-sky-500/10"><option value="">{lang === "vi" ? "Chưa cập nhật" : "Not set"}</option>{COHORT_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
              </div>
              <button type="button" className="lp-btn lp-btn--primary lp-btn--sm mt-4 w-full sm:w-auto" disabled={saving} onClick={() => void saveProfile()}>{saving ? (lang === "vi" ? "Đang lưu…" : "Saving…") : saved ? (lang === "vi" ? "Đã lưu" : "Saved") : (lang === "vi" ? "Lưu thay đổi" : "Save changes")}</button>
            </div>
          </div>
          {saveError && <p role="alert" className="mt-3 text-sm font-semibold text-red-600">{lang === "vi" ? "Không thể lưu thay đổi. Vui lòng thử lại." : "Could not save changes. Please try again."}</p>}
        </div>
        <SettingRow icon={Languages} title={t.language}>
          <button type="button" className="lp-chip is-active min-w-[112px] justify-center" onClick={onToggleLang}>{lang === "vi" ? t.vietnamese : t.english}</button>
        </SettingRow>
        <SettingRow icon={theme === "light" ? Sun : Moon} title={t.appearance}>
          <button type="button" className="lp-chip is-active min-w-[112px] justify-center" onClick={onToggleTheme}>{theme === "light" ? t.light : t.dark}</button>
        </SettingRow>
        <div className="flex flex-col gap-4 rounded-[20px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)] md:col-span-2 md:flex-row md:items-center md:justify-between md:gap-6 md:p-6">
          <div className="min-w-0">
            <h3 className="text-lg font-black text-[#100F3E] dark:text-white">{t.supportTitle}</h3>
          </div>
          <div className="grid w-full shrink-0 grid-cols-1 gap-2 sm:grid-cols-2 md:w-auto md:min-w-[540px]">
            <button type="button" className="lp-btn lp-btn--secondary lp-btn--sm w-full whitespace-normal text-center" onClick={() => onOpenContact("Support")}>{t.support}</button>
            <button type="button" className="lp-btn lp-btn--primary lp-btn--sm w-full whitespace-normal text-center" onClick={() => onOpenContact("Report")}>Báo lỗi</button>
          </div>
        </div>
        <div className="space-y-3 rounded-[20px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)] md:col-span-2">
          <h3 className="text-lg font-black text-[#100F3E] dark:text-white">{lang === "vi" ? "Thiết lập" : "Settings"}</h3>
          <ToggleRow label={lang === "vi" ? "Bật âm thanh mặc định" : "Enable sound by default"} checked={soundEnabled} disabled={preferencesSaving} onChange={(value) => void savePreference("sound_enabled", value)} />
          <ToggleRow label={lang === "vi" ? "Cho phép hiển thị trên bảng xếp hạng" : "Show me on the leaderboard"} checked={leaderboardVisible} onChange={(value) => void saveLeaderboardVisibility(value)} />
          {visibilitySaveError ? <p role="alert" className="text-sm font-semibold text-red-600">{lang === "vi" ? "Không thể đồng bộ trạng thái bảng xếp hạng. Vui lòng thử bật/tắt lại." : "Could not sync leaderboard visibility. Please toggle again."}</p> : null}
          <ToggleRow label={lang === "vi" ? "Nhận thông báo qua email" : "Receive email updates"} checked={emailUpdates} disabled={preferencesSaving} onChange={(value) => void savePreference("email_updates_enabled", value)} />
          {preferencesSaveError ? <p role="alert" className="text-sm font-semibold text-red-600">{lang === "vi" ? "Không thể lưu tùy chọn. Vui lòng thử lại." : "Could not save your preference. Please try again."}</p> : null}
        </div>
        <div className="rounded-[20px] border-2 border-red-100 bg-red-50/60 p-5 dark:border-red-500/20 dark:bg-red-500/5 md:col-span-2 lg:hidden">
          <h3 className="text-lg font-black text-red-700 dark:text-red-300">{lang === "vi" ? "Tài khoản" : "Account"}</h3>
          <button type="button" className="lp-btn lp-btn--secondary lp-btn--sm lp-btn--block mt-4" onClick={() => void signOut().then(() => navigateApp(appRoutes.home, { replace: true }))}><LogOut className="h-4 w-4" />{lang === "vi" ? "Đăng xuất" : "Sign out"}</button>
        </div>
      </div>
    </section>
  )
}

function ToggleRow({ label, checked, onChange, disabled = false }: { label: string; checked: boolean; onChange: (value: boolean) => void; disabled?: boolean }) {
  return <label className={cn("flex min-h-14 items-center justify-between gap-4 rounded-xl border border-slate-100 px-3.5 py-3 text-sm font-bold text-slate-600 transition-colors dark:border-white/10 dark:text-slate-300", disabled ? "cursor-wait opacity-60" : "cursor-pointer hover:border-sky-200 dark:hover:border-sky-400/30")}><span className="max-w-[80%] leading-5">{label}</span><span className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", checked ? "bg-sky-500" : "bg-slate-200 dark:bg-slate-700")}><input type="checkbox" role="switch" aria-checked={checked} checked={checked} disabled={disabled} onChange={(event) => onChange(event.target.checked)} className="peer sr-only" /><span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" /></span></label>
}

function SettingRow({ icon: Icon, title, children }: { icon: ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[16px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-slate-100 text-slate-500 dark:bg-white/5"><Icon className="h-5 w-5" /></div><span className="font-extrabold text-[#100F3E] dark:text-white">{title}</span></div>
      {children}
    </div>
  )
}

function MobileNav({ activeView, lang, unreadNotificationCount, onNavigate }: { activeView: DashboardView; lang: Lang; unreadNotificationCount: number; onNavigate: (view: DashboardView) => void }) {
  return (
    <MobileTabBar
      ariaLabel="Mobile dashboard"
      activeKey={activeView}
      onNavigate={onNavigate}
        items={navItems.filter((item) => item.key !== "notifications" && !hiddenDashboardViews.includes(item.key)).map((item) => ({
        key: item.key,
        icon: mobileNavIcons[item.key],
        label: mobileNavLabels[lang][item.key as keyof typeof mobileNavLabels["vi"]],
        badge: item.key === "notifications" ? unreadNotificationCount : undefined,
      }))}
    />
  )
}
