import { useEffect, useState } from "react"
import { Languages, Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { R2_SRC_ASSET_BASE } from "@/lib/mediaUrl"
import type { Language, Theme } from "@/shared/types/app"
import type { TadvCopy } from "./tadvCopy"

type NavKey = "home" | "roadmap" | "tests" | "faq"

const navItems: { key: NavKey; href: string }[] = [
  { key: "home", href: "#home" },
  { key: "roadmap", href: "#roadmap" },
  { key: "tests", href: "#tests" },
  { key: "faq", href: "#faq" },
]

export function TadvHeader({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onAction,
  authenticated,
  t,
}: {
  lang: Language
  theme: Theme
  onToggleLang: () => void
  onToggleTheme: () => void
  onAction: () => void
  authenticated: boolean
  t: TadvCopy
}) {
  const [activeNav, setActiveNav] = useState<NavKey>("home")

  useEffect(() => {
    const resolveActive = () => {
      const hash = window.location.hash.replace("#", "")
      const matched = navItems.find((item) => item.href.slice(1) === hash)
      if (matched) {
        setActiveNav(matched.key)
        return
      }
      const headerOffset = 110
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

  const getLabel = (key: NavKey) => {
    if (key === "home") return t.nav.home
    if (key === "roadmap") return t.nav.roadmap
    if (key === "tests") return t.nav.tests
    return lang === "vi" ? "Hỏi đáp" : "FAQ"
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 pt-[env(safe-area-inset-top)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90">
      {/* Row 1: Logo Left | Centered Pill Tabs (md+) | Controls & QuizPKA CTA Right */}
      <div className="mx-auto flex h-14 w-full max-w-[1480px] items-center justify-between gap-2 px-[clamp(14px,3.3vw,52px)] md:h-[72px] lg:h-[80px]">
        <a href="#home" className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2" aria-label="Quizpka TADV">
          <img
            src={`${R2_SRC_ASSET_BASE}/logo.webp`}
            alt={t.brand}
            className="h-5 w-auto object-contain min-[375px]:h-6 sm:h-7"
          />
          <span className="rounded-md bg-[#1CB0F6] px-1.5 py-0.5 text-[9.5px] font-black tracking-wide text-white shadow-[0_2px_0_#189CD8] sm:text-[10px]">
            {t.subdomainLabel}
          </span>
        </a>

        <nav
          aria-label="TADV Landing Navigation"
          className="hidden items-center gap-1 rounded-2xl bg-slate-100/80 p-1 dark:bg-white/[0.06] md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeNav === item.key
            return (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setActiveNav(item.key)}
                className={cn(
                  "whitespace-nowrap rounded-xl px-2.5 py-1.5 text-[12px] font-extrabold transition-all lg:px-3.5 lg:text-[13px]",
                  isActive
                    ? "bg-white text-[#129BDC] shadow-[0_2px_0_#DCDCDC] dark:bg-slate-900 dark:text-sky-300 dark:shadow-none"
                    : "text-slate-600 hover:text-[#100F3E] dark:text-slate-300 dark:hover:text-white",
                )}
              >
                {getLabel(item.key)}
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            aria-label={lang === "en" ? t.switchToVi : t.switchToEn}
            title={lang === "en" ? t.switchToVi : t.switchToEn}
            onClick={onToggleLang}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F0F2F5] text-[#050505] transition-colors hover:bg-[#E4E6EB] active:scale-95 dark:bg-[#3A3B3C] dark:text-[#E4E6EB] sm:h-10 sm:w-10"
          >
            <Languages className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={2} />
          </button>
          <button
            type="button"
            aria-label={theme === "light" ? t.switchToDark : t.switchToLight}
            title={theme === "light" ? t.switchToDark : t.switchToLight}
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F0F2F5] text-[#050505] transition-colors hover:bg-[#E4E6EB] active:scale-95 dark:bg-[#3A3B3C] dark:text-[#E4E6EB] sm:h-10 sm:w-10"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={2} />
            ) : (
              <Sun className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={2} />
            )}
          </button>
          <button
            type="button"
            onClick={onAction}
            className="lp-btn lp-btn--primary lp-btn--sm whitespace-nowrap px-2.5 text-[11.5px] sm:px-4 sm:text-[13px]"
          >
            {authenticated
              ? lang === "vi"
                ? "Vào học"
                : "Start"
              : lang === "vi"
                ? "Đăng nhập"
                : "Sign in"}
          </button>
        </div>
      </div>

      {/* Row 2 (Mobile <768px): ForumFlash-identical compact top tab strip */}
      <nav
        aria-label="TADV Mobile Landing Navigation"
        className="flex flex-wrap items-center justify-center gap-1 border-t border-slate-100 px-[clamp(12px,3.3vw,24px)] py-2 dark:border-white/10 md:hidden"
      >
        {navItems.map((item) => {
          const isActive = activeNav === item.key
          return (
            <a
              key={item.key}
              href={item.href}
              onClick={() => setActiveNav(item.key)}
              className={cn(
                "min-w-[70px] flex-1 whitespace-nowrap rounded-xl px-2 py-1.5 text-center text-[11px] font-extrabold transition min-[425px]:text-[12px]",
                isActive
                  ? "bg-[#1CB0F6] text-white shadow-[0_2px_0_#189CD8]"
                  : "bg-slate-100/80 text-slate-600 dark:bg-white/[0.06] dark:text-slate-300",
              )}
            >
              {getLabel(item.key)}
            </a>
          )
        })}
      </nav>
    </header>
  )
}
