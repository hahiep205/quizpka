import { useEffect, useState } from "react"

export const appRoutes = {
  home: "/",
  dashboard: "/dashboard",
  dashboardLeaderboard: "/dashboard/leaderboard",
  dashboardHistory: "/dashboard/history",
  dashboardPurchased: "/dashboard/purchased",
  dashboardDownloads: "/dashboard/downloads",
  dashboardNotifications: "/dashboard/notifications",
  dashboardSettings: "/dashboard/settings",
  practice: "/practice",
  practiceV2: "/practicev2",
  result: "/result",
  resultV2: "/resultv2",
  authCallback: "/auth/callback",
  welcomeNewUser: "/welcome-new-user",
  policy: "/policy",
  quiz: "/quiz",
  test: "/test",
  toeic: "/toeic",
  tadv: "/tadv",
  tadvRoadmap: "/tadv/roadmap",
  tadvTheory: "/tadv/theory",
  tadvTests: "/tadv/tests",
  tadvHistory: "/tadv/history",
  tadvPractice: "/tadv/practice",
  admin: "/admin",
  adminOverview: "/admin/overview",
  adminUsers: "/admin/users",
  adminNotifications: "/admin/notifications",
  adminPayment: "/admin/payment",
  adminSendQuiz: "/admin/sendquiz",
  adminSupports: "/admin/supports",
  adminSubject: "/admin/subject",
  adminDownloads: "/admin/downloads",
  adminTimeline: "/admin/timeline",
  adminAttempts: "/admin/attempts",
} as const

export type AppPath = (typeof appRoutes)[keyof typeof appRoutes]

export function getCurrentPath(): string {
  if (typeof window === "undefined") return appRoutes.home
  return window.location.pathname.replace(/\/+$/, "") || appRoutes.home
}

export function isAppPath(path: string): path is AppPath {
  return Object.values(appRoutes).includes(path as AppPath)
}

export function navigate(path: AppPath, options: { replace?: boolean; search?: string; hash?: string } = {}) {
  const target = `${path}${options.search ?? ""}${options.hash ?? ""}`
  window.history[options.replace ? "replaceState" : "pushState"](null, "", target)
  window.dispatchEvent(new PopStateEvent("popstate"))
}

const DEV_SUBDOMAIN_KEY = "quizpka-dev-subdomain"

function readDevSubdomain(): string | null {
  if (typeof window === "undefined") return null
  const host = window.location.hostname.toLowerCase()
  const isLocal = host === "localhost" || host === "127.0.0.1"
  const params = new URLSearchParams(window.location.search)
  const querySub = params.get("subdomain")?.toLowerCase() ?? null
  if (querySub) {
    if (isLocal) {
      try {
        if (querySub === "none" || querySub === "main") sessionStorage.removeItem(DEV_SUBDOMAIN_KEY)
        else sessionStorage.setItem(DEV_SUBDOMAIN_KEY, querySub)
      } catch { /* noop */ }
    }
    return querySub
  }
  if (!isLocal) return null
  try {
    return sessionStorage.getItem(DEV_SUBDOMAIN_KEY)
  } catch {
    return null
  }
}

export function isToeicSubdomain(): boolean {
  if (typeof window === "undefined") return false
  const host = window.location.hostname.toLowerCase()
  if (host === "toeic.quizpka.online" || host.startsWith("toeic.")) return true
  return readDevSubdomain() === "toeic"
}

export function isTadvSubdomain(): boolean {
  if (typeof window === "undefined") return false
  const host = window.location.hostname.toLowerCase()
  if (host === "tadv.quizpka.online" || host.startsWith("tadv.")) return true
  return readDevSubdomain() === "tadv"
}

export function useAppPath() {
  const [path, setPath] = useState(getCurrentPath)
  useEffect(() => {
    const updatePath = () => setPath(getCurrentPath())
    window.addEventListener("popstate", updatePath)
    return () => window.removeEventListener("popstate", updatePath)
  }, [])
  return path
}
