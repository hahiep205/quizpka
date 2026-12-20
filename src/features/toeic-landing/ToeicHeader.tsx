import { useEffect, useState, type ReactNode } from "react"
import { Languages, Menu, Moon, Sun, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { R2_SRC_ASSET_BASE } from "@/lib/mediaUrl"
import type { Language, Theme } from "@/shared/types/app"
import type { ToeicCopy } from "./toeicCopy"

type NavKey = "home" | "modules" | "tests" | "roadmap"

const navItems: { key: NavKey; href: string }[] = [
  { key: "home", href: "#home" },
  { key: "modules", href: "#modules" },
  { key: "tests", href: "#tests" },
  { key: "roadmap", href: "#roadmap" },
]

function HeaderIconButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-[var(--shadow-1)] transition-all duration-200 hover:bg-slate-50 active:scale-[0.98] dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-white/10"
    >
      {children}
    </button>
  )
}

export function ToeicHeader({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  t,
}: {
  lang: Language
  theme: Theme
  onToggleLang: () => void
  onToggleTheme: () => void
  t: ToeicCopy
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuVisible, setMenuVisible] = useState(false)
  const [menuState, setMenuState] = useState<"open" | "closed">("closed")
  const [activeNav, setActiveNav] = useState<NavKey>("home")

  useEffect(() => {
    const resolveActive = () => {
      const hash = window.location.hash.replace("#", "")
      const matched = navItems.find((item) => item.href.slice(1) === hash)
      if (matched) {
        setActiveNav(matched.key)
        return
      }
      const headerOffset = 104
      const deepest = [...navItems]
        .reverse()
        .find((item) => {
          const el = document.getElementById(item.href.slice(1))
          return el !== null && el.getBoundingClientRect().top - headerOffset <= 0
        })
      setActiveNav(deepest?.key ?? "home")
    }
    resolveActive()
    window.addEventListener("scroll", resolveActive, { passive: true })
    window.addEventListener("hashchange", resolveActive)
    return () => {
      window.removeEventListener("scroll", resolveActive)
      window.removeEventListener("hashchange", resolveActive)
    }
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      setMenuVisible(true)
      setMenuState("open")
      return
    }
    if (!menuVisible) return
    setMenuState("closed")
    const timer = window.setTimeout(() => setMenuVisible(false), 180)
    return () => window.clearTimeout(timer)
  }, [mobileOpen, menuVisible])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-slate-50/95 shadow-[var(--shadow-1)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/95 dark:shadow-[var(--shadow-2)] supports-[backdrop-filter]:bg-slate-50/80 dark:supports-[backdrop-filter]:bg-slate-950/80">
      <div className="relative mx-auto flex w-full max-w-[1120px] items-center justify-between gap-3 px-6 py-[9px] md:py-[8px] lg:px-8 max-[479px]:px-4 2xl:max-w-[1200px]">
        <button
          type="button"
          className={cn(
            "relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-[var(--shadow-1)] transition-all duration-200 md:hidden dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 active:scale-95",
            mobileOpen
              ? "border-primary-600 bg-primary-600 text-white shadow-none dark:border-white dark:bg-white dark:text-slate-900"
              : "hover:border-slate-300 hover:bg-slate-50 dark:hover:border-white/20 dark:hover:bg-slate-800",
          )}
          aria-label={mobileOpen ? t.closeMenu : t.openMenu}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="relative h-5 w-5">
            <Menu
              className={cn(
                "absolute inset-0 h-5 w-5 transition-all duration-250 ease-out",
                mobileOpen ? "scale-75 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100",
              )}
              strokeWidth={2.25}
            />
            <X
              className={cn(
                "absolute inset-0 h-5 w-5 transition-all duration-250 ease-out",
                mobileOpen ? "scale-100 rotate-0 opacity-100" : "scale-75 -rotate-90 opacity-0",
              )}
              strokeWidth={2.25}
            />
          </span>
        </button>

        <a
          href="#home"
          className="absolute left-1/2 inline-flex -translate-x-1/2 items-center gap-2 md:static md:translate-x-0 max-[479px]:max-w-[56vw]"
          aria-label="Quizpka TOEIC"
        >
          <img
            src={`${R2_SRC_ASSET_BASE}/logo.webp`}
            alt={t.brand}
            className="h-[31px] w-auto object-contain sm:h-[35px] max-[479px]:h-[28px]"
          />
          <span className="rounded-lg bg-[#1CB0F6] px-2 py-0.5 text-[11px] font-black tracking-wide text-white shadow-[0_2px_0_#189CD8]">
            {t.subdomainLabel}
          </span>
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex lg:gap-10">
          {navItems.map((item) => {
            const isActive = activeNav === item.key
            return (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setActiveNav(item.key)}
                className={cn(
                  "relative pb-1 text-[15px] font-bold transition-colors whitespace-nowrap",
                  isActive
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white",
                )}
              >
                {t.nav[item.key]}
                {isActive ? (
                  <span className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-primary-600 dark:bg-white" />
                ) : null}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <HeaderIconButton
              label={lang === "en" ? t.switchToVi : t.switchToEn}
              onClick={onToggleLang}
            >
              <span className="relative inline-flex h-4 w-4 items-center justify-center">
                <Languages className="h-3.5 w-3.5" strokeWidth={2} />
                <span className="absolute -bottom-1 -right-1 rounded bg-primary-600 px-1 text-[7px] font-bold leading-none text-white dark:bg-white dark:text-slate-900">
                  {lang.toUpperCase()}
                </span>
              </span>
            </HeaderIconButton>

            <HeaderIconButton
              label={theme === "light" ? t.switchToDark : t.switchToLight}
              onClick={onToggleTheme}
            >
              <span className="relative h-4 w-4">
                <Sun
                  className={cn(
                    "absolute inset-0 h-4 w-4 transition-all duration-200",
                    theme === "light" ? "scale-100 rotate-0 opacity-100" : "scale-75 -rotate-90 opacity-0",
                  )}
                  strokeWidth={2}
                />
                <Moon
                  className={cn(
                    "absolute inset-0 h-4 w-4 transition-all duration-200",
                    theme === "dark" ? "scale-100 rotate-0 opacity-100" : "scale-75 rotate-90 opacity-0",
                  )}
                  strokeWidth={2}
                />
              </span>
            </HeaderIconButton>
          </div>
        </div>
      </div>

      {menuVisible ? (
        <>
          <button
            type="button"
            aria-label={t.closeMenu}
            data-state={menuState}
            className="mobile-menu-overlay fixed inset-0 z-40 bg-slate-950/20 backdrop-blur-[2px] md:hidden dark:bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            data-state={menuState}
            className="mobile-menu-panel absolute inset-x-4 top-[calc(100%+8px)] z-50 rounded-2xl border border-slate-200 bg-white p-3 shadow-[var(--shadow-3)] md:hidden dark:border-white/10 dark:bg-slate-900"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => {
                    setActiveNav(item.key)
                    setMobileOpen(false)
                  }}
                  className={cn(
                    "mobile-menu-item rounded-xl px-3.5 py-2.5 text-[15px] font-bold transition-colors",
                    activeNav === item.key
                      ? "bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300"
                      : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5",
                  )}
                >
                  {t.nav[item.key]}
                </a>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3 dark:border-white/10">
              <button
                type="button"
                onClick={onToggleLang}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
              >
                <Languages className="h-4 w-4" />
                {lang.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
              >
                {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                {theme === "light" ? "Dark" : "Light"}
              </button>
            </div>
          </nav>
        </>
      ) : null}
    </header>
  )
}
