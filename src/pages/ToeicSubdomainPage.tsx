import { useEffect } from "react"
import { ArrowLeft } from "lucide-react"
import { SiteFooter } from "@/app/layout/SiteFooter"
import { ToeicHeader } from "@/features/toeic-landing/ToeicHeader"
import { ToeicHeroSection } from "@/features/toeic-landing/ToeicHeroSection"
import { ToeicModulesSection } from "@/features/toeic-landing/ToeicModulesSection"
import { ToeicTestsSection } from "@/features/toeic-landing/ToeicTestsSection"
import { ToeicRoadmapSection } from "@/features/toeic-landing/ToeicRoadmapSection"
import { toeicCopy } from "@/features/toeic-landing/toeicCopy"
import { GoogleIcon } from "@/shared/icons/GoogleIcon"
import type { Language, Theme } from "@/shared/types/app"

export function ToeicSubdomainPage({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onOpenLogin,
  onOpenDashboard,
  authenticated,
}: {
  lang: Language
  theme: Theme
  onToggleLang: () => void
  onToggleTheme: () => void
  onOpenLogin: () => void
  onOpenDashboard: () => void
  authenticated: boolean
}) {
  const t = toeicCopy[lang]

  useEffect(() => {
    const prevTitle = document.title
    document.title = lang === "vi" ? "Quizpka TOEIC — Luyện thi TOEIC miễn phí" : "Quizpka TOEIC — Free TOEIC Prep"
    return () => {
      document.title = prevTitle
    }
  }, [lang])

  return (
    <div className="relative flex min-h-svh flex-col">
      <ToeicHeader
        lang={lang}
        theme={theme}
        onToggleLang={onToggleLang}
        onToggleTheme={onToggleTheme}
        t={t}
      />

      <main className="flex-1">
        <ToeicHeroSection t={t} />
        <ToeicModulesSection t={t} />
        <ToeicTestsSection
          t={t}
          onOpenLogin={authenticated ? onOpenDashboard : onOpenLogin}
        />
        <ToeicRoadmapSection t={t} />

        {/* Final CTA Banner */}
        <section className="mx-auto w-full max-w-[1120px] px-[clamp(16px,2vw+10px,32px)] pb-16 pt-4 2xl:max-w-[1200px]">
          <div className="rounded-[24px] border-2 border-[#B3E5FC] bg-gradient-to-br from-[#E8F7FE] via-white to-[#F0F9FF] p-6 text-center shadow-[0_4px_0_#B3E5FC] dark:border-sky-500/30 dark:from-sky-950/50 dark:via-slate-900 dark:to-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.4)] sm:p-10">
            <h2 className="lp-section-heading mb-3">{t.cta.title}</h2>
            <p className="lp-section-subheading mx-auto mb-7">{t.cta.desc}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={authenticated ? onOpenDashboard : onOpenLogin}
                className="lp-btn lp-btn--primary"
              >
                {!authenticated && (
                  <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white/15">
                    <GoogleIcon className="h-[18px] w-[18px]" />
                  </span>
                )}
                {authenticated ? t.dashboardAccess : t.cta.primary}
              </button>
              <a
                href="https://quizpka.online"
                className="lp-btn lp-btn--secondary"
              >
                <ArrowLeft className="h-4 w-4" />
                {t.cta.secondary}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter t={t.footer} />
    </div>
  )
}
