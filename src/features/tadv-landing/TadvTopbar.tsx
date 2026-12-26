import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bug,
  ChevronDown,
  Compass,
  FileText,
  Flame,
  History,
  Home,
  Languages,
  LogOut,
  Menu,
  Moon,
  Sun,
  UserRound,
} from "lucide-react"
import { MobileTabBar } from "@/components/MobileTabBar"
import type { computeTadvXp } from "@/data/tadvFlashcards"
import { R2_SRC_ASSET_BASE } from "@/lib/mediaUrl"
import { cn } from "@/lib/utils"
import type { Language, Theme } from "@/shared/types/app"
import type { TadvCopy } from "./tadvCopy"
import { TadvGrowthCard } from "./TadvGrowthCard"
import { tadvCardClass } from "./tadvStyles"

export type TadvNavKey = "home" | "roadmap" | "theory" | "tests" | "history"

export function TadvTopbar({
  lang,
  theme,
  t,
  activeKey,
  onSelectNav,
  fontSize,
  onSetTheme,
  onSetLang,
  authenticated,
  xpInfo,
  streakCount = 0,
  studyDays = [],
  userDisplayName,
  userEmail,
  userAvatarUrl,
  onOpenSupport,
  onOpenReport,
  onSignOut,
  onOpenLogin,
  onOpenPageMenu,
  pageMenuOpen = false,
}: {
  lang: Language
  theme: Theme
  t: TadvCopy
  activeKey: TadvNavKey
  onSelectNav: (key: TadvNavKey) => void
  fontSize: "sm" | "md" | "lg"
  onChangeFontSize: (size: "sm" | "md" | "lg") => void
  onSetTheme: (next: Theme) => void
  onSetLang: (next: Language) => void
  authenticated: boolean
  xpInfo?: ReturnType<typeof computeTadvXp>
  streakCount?: number
  studyDays?: string[]
  userDisplayName?: string
  userEmail?: string
  userAvatarUrl?: string | null
  onOpenSupport?: () => void
  onOpenReport?: () => void
  onSignOut?: () => void
  onOpenLogin?: () => void
  /** Mobile only: shows a menu button on the left that opens the current page's list. */
  onOpenPageMenu?: () => void
  pageMenuOpen?: boolean
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const desktopNavRef = useRef<HTMLElement | null>(null)
  const desktopBtnRefs = useRef<Record<TadvNavKey, HTMLButtonElement | null>>({
    home: null,
    roadmap: null,
    theory: null,
    tests: null,
    history: null,
  })
  const [sliderStyle, setSliderStyle] = useState<{ x: number; width: number; ready: boolean }>({
    x: 0,
    width: 0,
    ready: false,
  })

  const measureDesktopSlider = useCallback(() => {
    const activeBtn = desktopBtnRefs.current[activeKey]
    if (!activeBtn || activeBtn.offsetWidth === 0) return
    setSliderStyle({
      x: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    })
  }, [activeKey])

  useLayoutEffect(() => {
    measureDesktopSlider()
  }, [measureDesktopSlider, lang, fontSize])

  useEffect(() => {
    const navEl = desktopNavRef.current
    if (!navEl || typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(() => measureDesktopSlider())
    observer.observe(navEl)
    return () => observer.disconnect()
  }, [measureDesktopSlider])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("mousedown", onPointerDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("mousedown", onPointerDown)
    }
  }, [menuOpen])

  const navItems: Array<{ key: TadvNavKey; label: string; Icon: typeof Home }> = [
    { key: "home", label: lang === "vi" ? "Trang chủ" : "Home", Icon: Home },
    { key: "roadmap", label: lang === "vi" ? "Lộ trình" : "Roadmap", Icon: Compass },
    { key: "theory", label: lang === "vi" ? "Lý thuyết" : "Theory", Icon: BookOpen },
    { key: "tests", label: lang === "vi" ? "Luyện tập" : "Practice", Icon: FileText },
    { key: "history", label: lang === "vi" ? "Lịch sử" : "History", Icon: History },
  ]

  const displayName = userDisplayName || (lang === "vi" ? "Học viên TADV" : "TADV Student")
  const isMobileSubPage = activeKey !== "home"

  const mobileSubPageTitle =
    activeKey === "roadmap"
      ? lang === "vi"
        ? "Lộ trình"
        : "Roadmap"
      : activeKey === "theory"
        ? lang === "vi"
          ? "Lý thuyết"
          : "Theory"
        : activeKey === "tests"
          ? lang === "vi"
            ? "Luyện tập"
            : "Tests"
          : lang === "vi"
            ? "Lịch sử"
            : "History"

  return (
    <>
      <header
        role="banner"
        className="sticky top-0 z-50 w-full bg-white/80 pt-[env(safe-area-inset-top)] backdrop-blur-2xl dark:bg-[#18191A]/80"
      >
      <a
        href="#tadv-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-[12px] focus:bg-[#1CB0F6] focus:px-3 focus:py-2 focus:text-xs focus:font-black focus:text-white"
      >
        {lang === "vi" ? "Bỏ qua tới nội dung chính" : "Skip to main content"}
      </a>

      {/* Row 1: Mobile Sub-page Centered Title (<768px on sub-routes) OR Brand Header (Home + md+) */}
      <div className="mx-auto flex relative h-14 w-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:h-16 sm:px-6 md:px-8 lg:h-[72px] xl:px-10">
        {/* Absolute so the title stays centred on the screen */}
        {isMobileSubPage && onOpenPageMenu ? (
          <button
            type="button"
            onClick={onOpenPageMenu}
            aria-haspopup="dialog"
            aria-expanded={pageMenuOpen}
            aria-label={
              activeKey === "roadmap"
                ? lang === "vi" ? "Mở danh sách Part" : "Open Part list"
                : lang === "vi" ? "Mở mục lục lý thuyết" : "Open table of contents"
            }
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#F0F2F5] text-[#100F3E] transition-colors hover:bg-[#E4E6EB] dark:bg-[#3A3B3C] dark:text-[#E4E6EB] dark:hover:bg-[#4E4F50] sm:left-6 md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : null}

        {/* Mobile-only Centered .name-logo Title (Identical to QuizPKA Mobile Header) */}
        {isMobileSubPage ? (
          <a
            href="/tadv"
            onClick={(e) => {
              e.preventDefault()
              onSelectNav("home")
            }}
            aria-label={mobileSubPageTitle}
            className="flex flex-1 items-center justify-center text-center text-[27px] md:hidden"
          >
            <span className="name-logo">{mobileSubPageTitle}</span>
          </a>
        ) : null}

        {/* Brand button (Shown on Mobile Home AND always on Tablet/Desktop md+) */}
        <button
          type="button"
          onClick={() => onSelectNav("home")}
          aria-label={lang === "vi" ? "Về trang chủ Quizpka TADV" : "Quizpka TADV Home"}
          className={cn(
            "min-w-0 shrink-0 flex-col items-start text-left",
            isMobileSubPage ? "hidden md:flex" : "flex",
          )}
        >
          <span className="flex items-center gap-1.5 sm:gap-2">
            <img
              src={`${R2_SRC_ASSET_BASE}/logo.webp`}
              alt={t.brand}
              className="h-5 w-auto object-contain min-[375px]:h-6 sm:h-7"
            />
            <span className="rounded-[8px] bg-[#1CB0F6] px-1.5 py-0.5 text-[12px] font-black leading-tight tracking-wide text-white shadow-[0_2px_0_#189CD8] min-[375px]:text-[14px] sm:text-[16px]">
              {t.subdomainLabel}
            </span>
          </span>
          <small className="mt-0.5 hidden text-[9px] font-extrabold uppercase tracking-[0.14em] text-slate-400 min-[450px]:block md:hidden lg:block">
            {lang === "vi" ? "TIẾNG ANH ĐẦU VÀO PHENIKAA" : "PHENIKAA ENGLISH PLACEMENT"}
          </small>
        </button>

        {/* Centered Main Navigation (Tablet 768px+ & Desktop — Segmented Pill Rail with Spring Slider) */}
        <nav
          ref={desktopNavRef}
          aria-label={lang === "vi" ? "Điều hướng chính" : "Main navigation"}
          className="tadv-nav-rail hidden items-center py-1 md:inline-flex lg:gap-1"
        >
          {/* GPU Spring-Gliding Active Pill */}
          <span
            aria-hidden="true"
            className={cn(
              "tadv-nav-slider bg-sky-50 dark:bg-sky-500/10",
              sliderStyle.ready ? "opacity-100" : "opacity-0",
            )}
            style={{
              width: `${sliderStyle.width}px`,
              transform: `translate3d(${sliderStyle.x}px, 0, 0)`,
            }}
          />

          {navItems.map(({ key, label, Icon }) => {
            const isActive = activeKey === key
            return (
              <button
                key={key}
                ref={(el) => {
                  desktopBtnRefs.current[key] = el
                }}
                type="button"
                aria-current={isActive ? "page" : undefined}
                data-active={isActive ? "true" : undefined}
                onClick={() => onSelectNav(key)}
                className={cn(
                  "tadv-nav-btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] px-2.5 py-2 text-[14px] font-bold leading-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CB0F6] lg:px-3.5 lg:py-2.5 lg:text-[15px]",
                  isActive
                    ? "text-[#129BDC] dark:text-sky-300"
                    : "text-[var(--gray-text)] hover:bg-slate-50 hover:text-[#18181B] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white",
                  !sliderStyle.ready && isActive && "bg-sky-50 dark:bg-sky-500/10",
                )}
              >
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "tadv-nav-icon hidden h-[18px] w-[18px] shrink-0 lg:inline-block",
                    isActive && "text-[#129BDC] dark:text-sky-300",
                  )}
                />
                <span>{label}</span>
              </button>
            )
          })}
        </nav>

        {/* Right Topbar Tools (On mobile sub-pages: account button only, absolute so the title stays centred) */}
        <div
          ref={menuRef}
          className={cn(
            "flex shrink-0 items-center gap-2",
            isMobileSubPage
              ? "absolute right-3 top-1/2 -translate-y-1/2 sm:right-6 md:relative md:right-auto md:top-auto md:translate-y-0"
              : "relative",
          )}
        >
          {/* Streak Flame Pill */}
          <span
            title={
              lang === "vi"
                ? `${streakCount} ngày học liên tiếp`
                : `${streakCount}-day streak`
            }
            className={cn(
              "h-10 items-center gap-1.5 rounded-full bg-[#F0F2F5] px-3.5 text-[13px] font-black tabular-nums text-[#100F3E] dark:bg-[#3A3B3C] dark:text-[#E4E6EB]",
              isMobileSubPage ? "hidden md:inline-flex" : "inline-flex",
            )}
          >
            <Flame
              aria-hidden="true"
              className={cn(
                "h-4 w-4 shrink-0",
                streakCount > 0
                  ? "fill-orange-500 text-orange-500"
                  : "fill-amber-400 text-orange-400",
              )}
            />
            <span>{streakCount}</span>
          </span>

          {authenticated ? (
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={
                lang === "vi"
                  ? `Mở khu vực tài khoản của ${displayName}`
                  : `Open account menu for ${displayName}`
              }
              title={displayName}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#F0F2F5] p-1 pr-2.5 text-[#050505] transition-colors hover:bg-[#E4E6EB] dark:bg-[#3A3B3C] dark:text-[#E4E6EB] dark:hover:bg-[#4E4F50]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-sky-50 text-sky-500 dark:bg-sky-500/10">
                {userAvatarUrl ? (
                  <img
                    src={userAvatarUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound className="h-4 w-4" />
                )}
              </span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-slate-500 transition-transform dark:text-slate-300",
                  menuOpen && "rotate-180",
                )}
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="lp-btn lp-btn--primary lp-btn--sm whitespace-nowrap px-3 text-[12px] sm:px-4 sm:text-[13px]"
            >
              {lang === "vi" ? "Đăng nhập" : "Sign in"}
            </button>
          )}

          {/* Account Panel Dropdown */}
          {menuOpen && authenticated ? (
            <div className={cn(tadvCardClass, "tadv-popover-in absolute right-0 top-[calc(100%+10px)] z-50 w-[min(300px,calc(100vw-24px))] p-4")}>
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">
                {lang === "vi" ? "Thông tin cá nhân" : "Personal Info"}
              </p>
              <p className="mt-1 truncate text-[15px] font-black text-[#100F3E] dark:text-white">
                {displayName}
              </p>
              {userEmail ? (
                <p className="truncate text-[12px] font-semibold text-slate-500 dark:text-slate-300">
                  {userEmail}
                </p>
              ) : null}

              {xpInfo ? (
                <TadvGrowthCard
                  variant="popover"
                  lang={lang}
                  xpInfo={xpInfo}
                  streakCount={streakCount}
                  studyDays={studyDays}
                />
              ) : null}

              <div className="mt-3.5 space-y-2 border-t border-slate-100 pt-3 dark:border-white/10">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3 py-2 dark:border-white/10">
                  <span className="flex min-w-0 items-center gap-2 text-[12px] font-bold text-[#100F3E] dark:text-slate-200">
                    {theme === "dark" ? (
                      <Moon className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                    ) : (
                      <Sun className="h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
                    )}
                    <span className="truncate">
                      {lang === "vi"
                        ? theme === "dark"
                          ? "Chế độ tối"
                          : "Chế độ sáng"
                        : theme === "dark"
                          ? "Dark mode"
                          : "Light mode"}
                    </span>
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={theme === "dark"}
                    aria-label={lang === "vi" ? "Chuyển chế độ sáng tối" : "Toggle light or dark mode"}
                    onClick={() => onSetTheme(theme === "dark" ? "light" : "dark")}
                    className={cn(
                      "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors",
                      theme === "dark" ? "bg-[#1CB0F6]" : "bg-slate-200 dark:bg-slate-700",
                    )}
                  >
                    <span
                      className={cn(
                        "h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
                        theme === "dark" ? "translate-x-5" : "translate-x-0",
                      )}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3 py-2 dark:border-white/10">
                  <span className="flex min-w-0 items-center gap-2 text-[12px] font-bold text-[#100F3E] dark:text-slate-200">
                    <Languages className="h-3.5 w-3.5 shrink-0 text-[#1CB0F6]" aria-hidden="true" />
                    <span className="truncate">{lang === "vi" ? "Tiếng Việt" : "English"}</span>
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={lang === "en"}
                    aria-label={
                      lang === "vi"
                        ? "Chuyển ngôn ngữ Tiếng Việt / English"
                        : "Switch language Vietnamese / English"
                    }
                    onClick={() => onSetLang(lang === "vi" ? "en" : "vi")}
                    className="relative inline-flex h-6 w-12 shrink-0 items-center rounded-full bg-[#1CB0F6] p-0.5 transition-colors"
                  >
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-1.5 text-[9px] font-black text-white">
                      <span>{lang === "vi" ? "VI" : ""}</span>
                      <span>{lang === "en" ? "EN" : ""}</span>
                    </span>
                    <span
                      className={cn(
                        "relative z-10 h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
                        lang === "en" ? "translate-x-6" : "translate-x-0",
                      )}
                    />
                  </button>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2">
                {onOpenSupport ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false)
                      onOpenSupport()
                    }}
                    className="lp-btn lp-btn--primary lp-btn--sm w-full justify-center whitespace-nowrap px-2.5 text-[12px]"
                  >
                    <span>{lang === "vi" ? "Góp ý" : "Feedback"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : null}
                {onOpenReport ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false)
                      onOpenReport()
                    }}
                    className="lp-btn lp-btn--secondary lp-btn--sm w-full justify-center whitespace-nowrap px-2.5 text-[12px]"
                  >
                    <span>{lang === "vi" ? "Báo lỗi" : "Report bug"}</span>
                    <Bug className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : null}
                <a
                  href="https://quizpka.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="lp-btn lp-btn--secondary lp-btn--sm w-full justify-center whitespace-nowrap px-2.5 text-[12px]"
                >
                  <span>Quizpka</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {onSignOut ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false)
                      onSignOut()
                    }}
                    className="lp-btn lp-btn--secondary lp-btn--sm w-full justify-center whitespace-nowrap px-2.5 text-[12px]"
                  >
                    <span>{lang === "vi" ? "Đăng xuất" : "Sign out"}</span>
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      </header>

      {/* Mobile Floating Bottom Nav (<768px — Identical QuizPKA MobileTabBar glass pill) */}
      <MobileTabBar
        ariaLabel={lang === "vi" ? "Điều hướng di động" : "Mobile navigation"}
        activeKey={activeKey}
        onNavigate={onSelectNav}
        navClassName="md:hidden"
        items={navItems.map(({ key, label, Icon }) => ({
          key,
          label,
          icon: Icon,
        }))}
      />
    </>
  )
}
