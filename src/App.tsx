import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { appRoutes, isTadvSubdomain, isToeicSubdomain, navigate, useAppPath } from "@/app/navigation"
import type { ContactModalType } from "@/components/ContactModal"
import { appTranslations as translations } from "@/shared/i18n"
import { useGlobalSecurity } from "@/hooks/useGlobalSecurity"
import { SiteHeader } from "@/app/layout/SiteHeader"
import { HeroSection } from "@/features/landing/HeroSection"
import { SiteFooter } from "@/app/layout/SiteFooter"
import type { Language, Theme } from "@/shared/types/app"
import { readStorage, writeStorage } from "@/lib/storage"
import { AuthCallbackPage } from "@/pages/AuthCallbackPage"
import { WelcomeNewUserPage } from "@/pages/WelcomeNewUserPage"
import { useAuth } from "@/auth/AuthProvider"
import { useOnlinePresence } from "@/hooks/useOnlinePresence"

const ContactModal = lazy(() => import("@/components/ContactModal").then(({ ContactModal: component }) => ({ default: component })))
const LoginModal = lazy(() => import("@/components/LoginModal").then(({ LoginModal: component }) => ({ default: component })))
const ToeicAnnouncementModal = lazy(() => import("@/components/ToeicAnnouncementModal").then(({ ToeicAnnouncementModal: component }) => ({ default: component })))
const DashboardPage = lazy(() => import("@/pages/DashboardPage").then(({ DashboardPage: component }) => ({ default: component })))
const AdminPage = lazy(() => import("@/pages/AdminPage").then(({ AdminPage: component }) => ({ default: component })))
const PracticePage = lazy(() => import("@/pages/PracticePage").then(({ PracticePage: component }) => ({ default: component })))
const PolicyPage = lazy(() => import("@/pages/PolicyPage").then(({ PolicyPage: component }) => ({ default: component })))
const QuizDetailPage = lazy(() => import("@/pages/QuizDetailPage").then(({ QuizDetailPage: component }) => ({ default: component })))
const TestPage = lazy(() => import("@/pages/TestPage").then(({ TestPage: component }) => ({ default: component })))
const ToeicSubdomainPage = lazy(() => import("@/pages/ToeicSubdomainPage").then(({ ToeicSubdomainPage: component }) => ({ default: component })))
const TadvSubdomainPage = lazy(() => import("@/pages/TadvSubdomainPage").then(({ TadvSubdomainPage: component }) => ({ default: component })))
const TadvDashboardPage = lazy(() => import("@/pages/TadvDashboardPage").then(({ TadvDashboardPage: component }) => ({ default: component })))
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage").then(({ NotFoundPage: component }) => ({ default: component })))

function getTodayKey(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

export default function App() {
  const pathname = useAppPath()
  const { status, signOut, profile, user, updateAccountPreferences } = useAuth()
  const onlineCount = useOnlinePresence(user?.id)
  const [contactOpen, setContactOpen] = useState(false)
  const [contactType, setContactType] = useState<ContactModalType | null>(null)
  const [loginOpen, setLoginOpen] = useState(false)
  const [announcementOpen, setAnnouncementOpen] = useState(false)
  const [lang, setLang] = useState<Language>(() => {
    const saved = readStorage("quizpka-lang")
    return saved === "vi" || saved === "en" ? saved : "vi"
  })
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = readStorage("quizpka-theme")
    if (saved === "light" || saved === "dark") return saved
    return "light"
  })

  const t = useMemo(() => translations[lang], [lang])
  const testT = useMemo(
    () => ({ ...translations[lang], documents: lang === "vi" ? "Chức năng" : "Features", features: lang === "vi" ? "Bắt đầu" : "Start" }),
    [lang],
  )
  const testNavHrefs = useMemo(() => ({ documents: "/#features", features: "/#starts" }), [])

  useGlobalSecurity()

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
    root.style.colorScheme = theme
    writeStorage("quizpka-theme", theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    writeStorage("quizpka-lang", lang)
  }, [lang])

  useEffect(() => {
    if (status === "authenticated" && profile?.preferred_language) {
      setLang(profile.preferred_language)
    }
  }, [status, profile?.preferred_language, user?.id])

  const handleToggleLang = useCallback(() => {
    const previous = lang
    const next = lang === "en" ? "vi" : "en"
    setLang(next)
    if (status === "authenticated" && profile?.welcome_completed) {
      void updateAccountPreferences({ preferred_language: next }).catch(() => setLang(previous))
    }
  }, [lang, profile?.welcome_completed, status, updateAccountPreferences])

  // Login announcement: show after 1s on homepage for guests, "don't show today" persists per day
  useEffect(() => {
    if (pathname !== appRoutes.home) return
    if (status === "authenticated") return
    if (readStorage("quizpka-login-announcement-dismissed-v2") === getTodayKey()) return
    const timer = window.setTimeout(() => setAnnouncementOpen(true), 1000)
    return () => window.clearTimeout(timer)
  }, [pathname, status])

  // Guest guard: cho phép xem trang chủ, /test (bản thử responsive), và /policy;
  // các route khác được đưa về trang chủ. /auth/callback là mốc kỹ thuật OAuth.
  const guestBlocked =
    status === "anonymous" &&
    pathname !== appRoutes.home &&
    pathname !== appRoutes.test &&
    pathname !== appRoutes.toeic &&
    pathname !== appRoutes.tadv &&
    pathname !== appRoutes.policy &&
    pathname !== appRoutes.authCallback
  useEffect(() => {
    if (guestBlocked) navigate(appRoutes.home, { replace: true })
  }, [guestBlocked])

  const adminPath = pathname === appRoutes.admin || pathname.startsWith(`${appRoutes.admin}/`)
  const adminAccessBlocked = adminPath && status !== "loading" && profile?.role !== "admin"
  useEffect(() => {
    if (adminAccessBlocked) navigate(appRoutes.home, { replace: true })
  }, [adminAccessBlocked])

  const openContact = (type: ContactModalType) => {
    setContactType(type)
    setContactOpen(true)
  }

  const closeContact = () => {
    setContactOpen(false)
    setContactType(null)
  }

  const openLogin = () => {
    setLoginOpen(true)
  }

  const closeLogin = () => {
    setLoginOpen(false)
  }

  const closeAnnouncement = () => setAnnouncementOpen(false)
  const handleDontShowToday = () => {
    writeStorage("quizpka-login-announcement-dismissed-v2", getTodayKey())
    setAnnouncementOpen(false)
  }
  const handleFeedback = () => {
    setAnnouncementOpen(false)
    openContact("Support")
  }
  const handleShare = () => {
    setAnnouncementOpen(false)
    openContact("Report")
  }

  const shellClassName =
    "relative min-h-svh bg-slate-50 transition-colors duration-300 dark:bg-slate-950"

  if (pathname === appRoutes.authCallback) return <AuthCallbackPage />
  if (pathname === appRoutes.welcomeNewUser) return <WelcomeNewUserPage />

  if (adminAccessBlocked) return <RouteLoading />

  if (status === "blocked") return <BlockedAccountScreen reason={profile?.blocked_reason ?? null} onSignOut={() => { void signOut().then(() => navigate(appRoutes.home, { replace: true })) }} />

  if (guestBlocked) return <RouteLoading />

  if (adminPath) {
    if (status === "loading") return <RouteLoading />
    return (
      <Suspense fallback={<RouteLoading />}><AdminPage lang={lang} /></Suspense>
    )
  }

  if ([appRoutes.practice, appRoutes.practiceV2, appRoutes.result, appRoutes.resultV2, appRoutes.tadvPractice].includes(pathname as typeof appRoutes.practice)) {
    // Làm quiz bắt buộc đăng nhập (guest đã bị chặn ở guard trên trang);
    // các URL *4guest cũ đã bị xoá hẳn (rơi vào NotFoundPage).
    if (status === "loading") return <RouteLoading />
    if (pathname === appRoutes.tadvPractice) {
      return (
        <div className={shellClassName}>
          <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#ffffff_0%,_rgba(248,250,252,0.55)_45%,_#f8fafc_100%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(30,58,138,0.25)_0%,_rgba(2,6,23,0.2)_45%,_#020617_100%)]" />
          <Suspense fallback={<RouteLoading />}><PracticePage lang={lang} uiVariant="tadv" /></Suspense>
        </div>
      )
    }
    const isPracticeV2 = pathname === appRoutes.practiceV2 || pathname === appRoutes.resultV2
    if (isPracticeV2) {
      return (
        <div className="relative min-h-svh bg-[#0B162C]">
          <Suspense fallback={<RouteLoading />}><PracticePage lang={lang} uiVariant="v2" /></Suspense>
        </div>
      )
    }
    return (
      <div className={shellClassName}>
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#ffffff_0%,_rgba(248,250,252,0.55)_45%,_#f8fafc_100%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(30,58,138,0.25)_0%,_rgba(2,6,23,0.2)_45%,_#020617_100%)]" />
        <Suspense fallback={<RouteLoading />}><PracticePage lang={lang} /></Suspense>
      </div>
    )
  }

  const isTadvAppRoute =
    pathname === appRoutes.tadv ||
    pathname.startsWith(`${appRoutes.tadv}/`) ||
    (isTadvSubdomain() && pathname === appRoutes.home)

  if (isTadvAppRoute && status === "authenticated") {
    return (
      <>
        <Suspense fallback={<RouteLoading />}><TadvDashboardPage
          lang={lang}
          theme={theme}
          onlineCount={onlineCount}
          onToggleLang={handleToggleLang}
          onToggleTheme={() =>
            setTheme((current) => (current === "light" ? "dark" : "light"))
          }
          onOpenContact={openContact}
        /></Suspense>
        <Suspense fallback={null}><ContactModal
          open={contactOpen}
          type={contactType}
          onClose={closeContact}
          lang={lang}
        /></Suspense>
      </>
    )
  }

  if (pathname.startsWith(`${appRoutes.tadv}/`) && status === "loading") {
    return <RouteLoading />
  }

  if (pathname === appRoutes.dashboard || pathname.startsWith(`${appRoutes.dashboard}/`)) {
    if (status === "loading") return <RouteLoading />
    return (
      <>
        <Suspense fallback={<RouteLoading />}><DashboardPage
          lang={lang}
          theme={theme}
          onlineCount={onlineCount}
          onToggleLang={handleToggleLang}
          onToggleTheme={() =>
            setTheme((current) => (current === "light" ? "dark" : "light"))
          }
          onOpenContact={openContact}
        /></Suspense>
        <Suspense fallback={null}><ContactModal
          open={contactOpen}
          type={contactType}
          onClose={closeContact}
          lang={lang}
        /></Suspense>
      </>
    )
  }

  if (pathname === appRoutes.policy) {
    return (
      <div className={shellClassName}>
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#ffffff_0%,_rgba(248,250,252,0.55)_45%,_#f8fafc_100%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(30,58,138,0.25)_0%,_rgba(2,6,23,0.2)_45%,_#020617_100%)]" />
        <div className="relative flex min-h-svh flex-col">
          <SiteHeader
            lang={lang}
            theme={theme}
            t={testT}
            onToggleLang={handleToggleLang}
            onToggleTheme={() =>
              setTheme((current) => (current === "light" ? "dark" : "light"))
            }
            onOpenLogin={openLogin}
            navHrefs={testNavHrefs}
          />
          <Suspense fallback={<RouteLoading />}><PolicyPage lang={lang} /></Suspense>
          <SiteFooter t={t} />
        </div>

        <Suspense fallback={null}><ContactModal
          open={contactOpen}
          type={contactType}
          onClose={closeContact}
          lang={lang}
        /></Suspense>

        <Suspense fallback={null}><LoginModal open={loginOpen} onClose={closeLogin} lang={lang} /></Suspense>
      </div>
    )
  }

  if (pathname === appRoutes.quiz || pathname.startsWith(`${appRoutes.quiz}/`)) {
    const slug = pathname === appRoutes.quiz ? "" : pathname.slice(appRoutes.quiz.length + 1)
    return (
      <div className={shellClassName}>
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#ffffff_0%,_rgba(248,250,252,0.55)_45%,_#f8fafc_100%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(30,58,138,0.25)_0%,_rgba(2,6,23,0.2)_45%,_#020617_100%)]" />
        <div className="relative flex min-h-svh flex-col">
          <SiteHeader
            lang={lang}
            theme={theme}
            t={t}
            onToggleLang={handleToggleLang}
            onToggleTheme={() =>
              setTheme((current) => (current === "light" ? "dark" : "light"))
            }
            onOpenLogin={openLogin}
          />
          <Suspense fallback={<RouteLoading />}>{slug ? <QuizDetailPage lang={lang} slug={slug} /> : <NotFoundPage lang={lang} />}</Suspense>
          <SiteFooter t={t} />
        </div>

        <Suspense fallback={null}><ContactModal
          open={contactOpen}
          type={contactType}
          onClose={closeContact}
          lang={lang}
        /></Suspense>

        <Suspense fallback={null}><LoginModal open={loginOpen} onClose={closeLogin} lang={lang} /></Suspense>
      </div>
    )
  }

  if (pathname === appRoutes.tadv || (isTadvSubdomain() && pathname === appRoutes.home)) {
    return (
      <div className={shellClassName}>
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#ffffff_0%,_rgba(248,250,252,0.55)_45%,_#f8fafc_100%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(30,58,138,0.25)_0%,_rgba(2,6,23,0.2)_45%,_#020617_100%)]" />
        <Suspense fallback={<RouteLoading />}>
          <TadvSubdomainPage
            lang={lang}
            theme={theme}
            onToggleLang={handleToggleLang}
            onToggleTheme={() =>
              setTheme((current) => (current === "light" ? "dark" : "light"))
            }
            onOpenLogin={openLogin}
            onOpenDashboard={() => navigate(appRoutes.tadv)}
            authenticated={status === "authenticated"}
          />
        </Suspense>
        <Suspense fallback={null}><ContactModal
          open={contactOpen}
          type={contactType}
          onClose={closeContact}
          lang={lang}
        /></Suspense>
        <Suspense fallback={null}><LoginModal open={loginOpen} onClose={closeLogin} lang={lang} /></Suspense>
      </div>
    )
  }

  if (pathname === appRoutes.toeic || (isToeicSubdomain() && pathname === appRoutes.home)) {
    return (
      <div className={shellClassName}>
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#ffffff_0%,_rgba(248,250,252,0.55)_45%,_#f8fafc_100%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(30,58,138,0.25)_0%,_rgba(2,6,23,0.2)_45%,_#020617_100%)]" />
        <Suspense fallback={<RouteLoading />}>
          <ToeicSubdomainPage
            lang={lang}
            theme={theme}
            onToggleLang={handleToggleLang}
            onToggleTheme={() =>
              setTheme((current) => (current === "light" ? "dark" : "light"))
            }
            onOpenLogin={openLogin}
            onOpenDashboard={() => navigate(appRoutes.dashboard)}
            authenticated={status === "authenticated"}
          />
        </Suspense>
        <Suspense fallback={null}><ContactModal
          open={contactOpen}
          type={contactType}
          onClose={closeContact}
          lang={lang}
        /></Suspense>
        <Suspense fallback={null}><LoginModal open={loginOpen} onClose={closeLogin} lang={lang} /></Suspense>
      </div>
    )
  }

  if (pathname === appRoutes.test) {
    return (
      <div className={shellClassName}>
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#ffffff_0%,_rgba(248,250,252,0.55)_45%,_#f8fafc_100%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(30,58,138,0.25)_0%,_rgba(2,6,23,0.2)_45%,_#020617_100%)]" />
        <div className="relative flex min-h-svh flex-col">
          <SiteHeader
            lang={lang}
            theme={theme}
            t={testT}
            onToggleLang={handleToggleLang}
            onToggleTheme={() =>
              setTheme((current) => (current === "light" ? "dark" : "light"))
            }
            onOpenLogin={openLogin}
            navHrefs={testNavHrefs}
          />
          <HeroSection t={testT} onOpenLogin={openLogin} onOpenDashboard={() => navigate(appRoutes.dashboard)} authenticated={status === "authenticated"} />
          <Suspense fallback={<RouteLoading />}><TestPage lang={lang} /></Suspense>
          <SiteFooter t={t} />
        </div>

        <Suspense fallback={null}><ContactModal
          open={contactOpen}
          type={contactType}
          onClose={closeContact}
          lang={lang}
        /></Suspense>

        <Suspense fallback={null}><LoginModal open={loginOpen} onClose={closeLogin} lang={lang} /></Suspense>
      </div>
    )
  }

  if (pathname !== appRoutes.home) {
    return (
      <>
        <Suspense fallback={<RouteLoading />}><NotFoundPage lang={lang} /></Suspense>
      </>
    )
  }

  return (
    <div className={shellClassName}>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_#ffffff_0%,_rgba(248,250,252,0.55)_45%,_#f8fafc_100%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(30,58,138,0.25)_0%,_rgba(2,6,23,0.2)_45%,_#020617_100%)]" />
      <div className="relative flex min-h-svh flex-col">
        <SiteHeader
          lang={lang}
          theme={theme}
          t={testT}
          onToggleLang={handleToggleLang}
          onToggleTheme={() =>
            setTheme((current) => (current === "light" ? "dark" : "light"))
          }
          onOpenLogin={openLogin}
          navHrefs={testNavHrefs}
        />
        <HeroSection t={testT} onOpenLogin={openLogin} onOpenDashboard={() => navigate(appRoutes.dashboard)} authenticated={status === "authenticated"} />
        <Suspense fallback={<RouteLoading />}><TestPage lang={lang} /></Suspense>
        <SiteFooter t={t} />
      </div>

      <Suspense fallback={null}><ContactModal
        open={contactOpen}
        type={contactType}
        onClose={closeContact}
        lang={lang}
      /></Suspense>

      <Suspense fallback={null}><LoginModal open={loginOpen} onClose={closeLogin} lang={lang} /></Suspense>

      <Suspense fallback={null}><ToeicAnnouncementModal
        open={announcementOpen}
        lang={lang}
        onClose={closeAnnouncement}
        onDontShowToday={handleDontShowToday}
        onShare={handleShare}
        onFeedback={handleFeedback}
      /></Suspense>
    </div>
  )
}

function RouteLoading() {
  return <div className="mx-auto flex min-h-svh items-center justify-center px-6"><p className="lp-modal-desc text-[15px]">Loading…</p></div>
}

function BlockedAccountScreen({ reason, onSignOut }: { reason: string | null; onSignOut: () => void }) {
  const [countdown, setCountdown] = useState(10)
  const onSignOutRef = useRef(onSignOut)
  onSignOutRef.current = onSignOut
  useEffect(() => {
    if (countdown <= 0) { onSignOutRef.current(); return }
    const timer = window.setTimeout(() => setCountdown((v) => v - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [countdown])
  return <main className="mx-auto flex min-h-svh max-w-md flex-col items-center justify-center gap-3 px-6 text-center"><h1 className="text-xl font-semibold">Tài khoản đã bị khóa</h1>{reason ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold leading-6 text-red-700 dark:bg-red-500/10 dark:text-red-300">Lý do: {reason}</p> : null}<p className="text-sm text-slate-500">Vui lòng liên hệ quản trị viên để được hỗ trợ.</p><p role="status" className="text-sm font-semibold text-slate-400">Tự động đăng xuất sau {countdown} giây…</p><div className="flex flex-wrap items-center justify-center gap-2"><a href="/" className="lp-btn lp-btn--secondary">Về trang chủ</a><button type="button" className="lp-btn lp-btn--primary" onClick={onSignOut}>Đăng xuất ngay</button></div></main>
}


