import { useEffect, useState } from "react"
import { appRoutes, navigate } from "@/app/navigation"
import { useAuth } from "@/auth/AuthProvider"
import { TadvHomeView } from "@/features/tadv-landing/TadvHomeView"
import { TadvTopbar, type TadvNavKey } from "@/features/tadv-landing/TadvTopbar"
import "@/features/tadv-landing/tadvFonts.css"
import { tadvCopy } from "@/features/tadv-landing/tadvCopy"
import { cn } from "@/lib/utils"
import type { Language, Theme } from "@/shared/types/app"

export function TadvSubdomainPage({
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
  const t = tadvCopy[lang]
  const { user, profile, signOut } = useAuth()
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md")
  const handleStart = authenticated ? onOpenDashboard : onOpenLogin

  useEffect(() => {
    const prevTitle = document.title
    document.title =
      lang === "vi"
        ? "Quizpka TADV — Lộ trình ôn thi Tiếng Anh Đầu Vào Phenikaa"
        : "Quizpka TADV — Phenikaa English Placement Test Roadmap"
    return () => {
      document.title = prevTitle
    }
  }, [lang])

  const handleSelectNav = (key: TadvNavKey) => {
    if (key === "home") {
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    if (!authenticated) {
      onOpenLogin()
      return
    }
    if (key === "roadmap") navigate(appRoutes.tadvRoadmap)
    else if (key === "theory") navigate(appRoutes.tadvTheory)
    else if (key === "tests") navigate(appRoutes.tadvTests)
    else if (key === "history") navigate(appRoutes.tadvHistory)
  }

  const displayName =
    profile?.display_name?.trim() ||
    (user?.user_metadata?.full_name as string | undefined) ||
    user?.email?.split("@")[0]

  const fontScaleClass =
    fontSize === "sm" ? "text-[14px]" : fontSize === "lg" ? "text-[17px]" : "text-[15px]"

  return (
    <div
      className={cn(
        "tadv-font-scope tadv-canvas relative flex min-h-svh flex-col text-[#100F3E] dark:text-slate-100",
        fontScaleClass,
      )}
    >
      <TadvTopbar
        lang={lang}
        theme={theme}
        t={t}
        activeKey="home"
        onSelectNav={handleSelectNav}
        fontSize={fontSize}
        onChangeFontSize={setFontSize}
        onSetTheme={(next) => {
          if (next !== theme) onToggleTheme()
        }}
        onSetLang={(next) => {
          if (next !== lang) onToggleLang()
        }}
        authenticated={authenticated}
        userDisplayName={displayName}
        userEmail={user?.email ?? undefined}
        userAvatarUrl={profile?.avatar_url}
        onSignOut={
          authenticated
            ? () => void signOut().then(() => navigate(appRoutes.home, { replace: true }))
            : undefined
        }
        onOpenLogin={onOpenLogin}
      />

      <main
        id="tadv-main"
        className="mx-auto w-full max-w-[1440px] flex-1 px-3 pb-24 pt-4 min-[380px]:px-4 sm:px-6 sm:pt-6 md:px-8 md:pb-14 lg:pt-8 xl:px-10"
      >
        <TadvHomeView
          lang={lang}
          t={t}
          authenticated={authenticated}
          onOpenRoadmap={() => handleSelectNav("roadmap")}
          onOpenPart={(partNumber) =>
            authenticated
              ? navigate(appRoutes.tadvRoadmap, { search: `?part=${partNumber}` })
              : onOpenLogin()
          }
          onOpenTheory={() => handleSelectNav("theory")}
          onOpenTheoryTopic={(topicId) =>
            authenticated
              ? navigate(appRoutes.tadvTheory, { search: `?topic=${encodeURIComponent(topicId)}` })
              : onOpenLogin()
          }
          onOpenSample={handleStart}
          onOpenPaidOrTests={() => (authenticated ? navigate(appRoutes.tadvTests) : onOpenLogin())}
          onPrimaryAction={handleStart}
        />
      </main>
    </div>
  )
}
