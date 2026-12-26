import { useEffect, useState } from "react"
import { ArrowRight, Check, Pin, X } from "lucide-react"
import { Card } from "@/components/ui/card"
import { GradientBackground } from "@/components/ui/gradient-background"
import { R2_SRC_ASSET_BASE } from "@/lib/mediaUrl"
import type { Language } from "@/shared/types/app"

const TADV_URL = "https://quizpka.online/tadv"

const copy = {
  vi: {
    badge: "Đã ghim",
    title: "Lộ trình ôn tập Tiếng Anh đầu vào - Đại học Phenikaa",
    desc: "Học theo từng Part, nắm lý thuyết trọng tâm và thi thử miễn phí đề mẫu của trường.",
    benefits: [
      "Học theo từng Part với lộ trình rõ ràng, dễ theo dõi",
      "Nắm chắc lý thuyết trọng tâm và mẹo làm bài nhanh",
      "Thi thử miễn phí đề mẫu Tiếng Anh đầu vào của trường",
    ],
    cta: "Xem lộ trình",
    later: "Để sau",
    close: "Đóng",
  },
  en: {
    badge: "Pinned",
    title: "Phenikaa English Placement Study Roadmap",
    desc: "Study part by part, review the core theory and try the official sample exam for free.",
    benefits: [
      "Clear part-by-part study roadmap tailored to the exam",
      "Concise core theory and practical test-taking tips",
      "Try the official Phenikaa sample placement exam for free",
    ],
    cta: "View roadmap",
    later: "Maybe later",
    close: "Close",
  },
} as const

type Props = {
  open: boolean
  lang: Language
  onClose: () => void
}

export function DashboardTadvModal({ open, lang, onClose }: Props) {
  const [visible, setVisible] = useState(false)
  const [state, setState] = useState<"open" | "closed">("closed")
  const t = copy[lang]

  useEffect(() => {
    if (open) {
      setVisible(true)
      setState("open")
      return
    }
    if (!visible) return
    setState("closed")
    const timer = window.setTimeout(() => setVisible(false), 180)
    return () => window.clearTimeout(timer)
  }, [open, visible])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-4">
      <button
        type="button"
        aria-label={t.close}
        data-state={state}
        className="contact-modal-overlay absolute inset-0 bg-[rgba(16,15,62,0.45)] backdrop-blur-[2px]"
        onClick={onClose}
      />
      <Card
        variant="large"
        padding="none"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dashboard-tadv-modal-title"
        data-state={state}
        className="contact-modal-panel relative z-10 flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[460px] flex-col overflow-hidden shadow-[var(--shadow-3)] sm:max-h-[calc(100dvh-2rem)] sm:max-w-[480px]"
      >
        <GradientBackground />

        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute right-2.5 top-2.5 z-20 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:text-slate-400 dark:hover:bg-white/10 sm:right-3 sm:top-3"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>

        <div className="relative overflow-y-auto">
          <div className="px-4 pb-4 pt-5 min-[380px]:px-5 sm:px-7 sm:pb-5 sm:pt-6">
            <div className="pr-9 sm:pr-8">
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <span className="flex shrink-0 items-center gap-1.5">
                  <img
                    src={`${R2_SRC_ASSET_BASE}/logo.webp`}
                    alt="Quizpka"
                    className="h-6 w-auto object-contain sm:h-7"
                  />
                  <span className="rounded-[7px] bg-[#1CB0F6] px-2 py-0.5 text-[15px] font-black leading-tight tracking-wide text-white shadow-[0_2px_0_#189CD8] sm:rounded-[8px] sm:text-[17px]">
                    TADV
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F7FE] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300 sm:py-1 sm:text-[11px]">
                  <Pin className="h-3 w-3" aria-hidden="true" />
                  {t.badge}
                </span>
              </div>

              <h2
                id="dashboard-tadv-modal-title"
                className="lp-modal-title mt-3 text-[18px] leading-[1.3] min-[380px]:text-[19px] sm:text-[22px] sm:leading-[1.3]"
              >
                {t.title}
              </h2>
              <p className="lp-modal-desc mt-1.5 text-[13px] leading-5 sm:mt-2 sm:text-[14px] sm:leading-6">
                {t.desc}
              </p>
            </div>

            <ul className="mt-3.5 space-y-2 sm:mt-4">
              {t.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2 text-[12.5px] font-semibold leading-5 text-[#100F3E] dark:text-slate-200 sm:gap-2.5 sm:text-[13px]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8F7FE] text-[#1CB0F6] dark:bg-sky-500/15 dark:text-sky-300">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="px-4 pb-5 pt-2 min-[380px]:px-5 sm:px-7 sm:pb-6">
            <a
              href={TADV_URL}
              onClick={onClose}
              className="lp-btn lp-btn--primary lp-btn--sm flex min-h-11 w-full items-center justify-center gap-1.5 text-center leading-4"
            >
              {t.cta}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="mx-auto mt-3.5 block py-1 text-center text-[12px] font-bold text-slate-400 underline-offset-4 hover:text-slate-600 hover:underline dark:text-slate-400 dark:hover:text-slate-200 sm:mt-4"
            >
              {t.later}
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
