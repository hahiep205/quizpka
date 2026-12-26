import { ArrowRight, Pin } from "lucide-react"
import { R2_SRC_ASSET_BASE } from "@/lib/mediaUrl"
import type { Language } from "@/shared/types/app"

const TADV_URL = "https://quizpka.online/tadv"

const copy = {
  vi: {
    pinned: "Đã ghim",
    title: "Lộ trình ôn tập Tiếng Anh đầu vào - Đại học Phenikaa",
    desc: "Học theo từng Part, nắm lý thuyết trọng tâm và thi thử miễn phí đề mẫu của trường.",
    cta: "Xem lộ trình",
  },
  en: {
    pinned: "Pinned",
    title: "Phenikaa English Placement Study Roadmap",
    desc: "Study part by part, review core theory and try the official sample exam for free.",
    cta: "View roadmap",
  },
} as const

export function DashboardPinnedTadvCard({ lang }: { lang: Language }) {
  const t = copy[lang]

  return (
    <article className="group flex h-full flex-col rounded-[15px] border-2 border-sky-200 bg-gradient-to-br from-[#F0FAFF] via-white to-white p-3 shadow-[0_3px_0_#C7E8FB] transition-transform hover:-translate-y-1 dark:border-sky-500/35 dark:from-sky-500/10 dark:via-slate-900 dark:to-slate-900 dark:shadow-[0_3px_0_rgba(0,0,0,0.35)] sm:rounded-[16px] sm:p-5 sm:shadow-[0_4px_0_#C7E8FB] dark:sm:shadow-[0_4px_0_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5">
          <img
            src={`${R2_SRC_ASSET_BASE}/logo.webp`}
            alt="Quizpka"
            className="h-5 w-auto object-contain sm:h-6"
          />
          <span className="rounded-[6px] bg-[#1CB0F6] px-1.5 py-0.5 text-[11px] font-black leading-none tracking-wide text-white shadow-[0_2px_0_#189CD8] sm:rounded-[7px] sm:px-2 sm:text-[13px]">
            TADV
          </span>
        </span>
        <span
          aria-label={t.pinned}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E8F7FE] px-2 py-1 text-[10px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300 sm:px-2.5 sm:text-[11px]"
        >
          <Pin className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">{t.pinned}</span>
        </span>
      </div>

      <div className="mt-3 min-w-0 flex-1 sm:mt-4">
        <h3 className="line-clamp-3 text-[14px] font-black leading-5 tracking-[-0.02em] text-[#100F3E] dark:text-white sm:line-clamp-2 sm:text-lg sm:leading-6">
          {t.title}
        </h3>
        <p className="mt-2 hidden line-clamp-2 text-[13px] font-semibold leading-5 text-slate-500 dark:text-slate-400 sm:block">
          {t.desc}
        </p>
      </div>

      <a
        href={TADV_URL}
        className="lp-btn lp-btn--primary lp-btn--sm lp-btn--block mt-3 px-2 text-[12px] sm:mt-5 sm:px-4 sm:text-sm"
      >
        {t.cta}
        <ArrowRight className="hidden h-4 w-4 transition-transform group-hover:translate-x-0.5 sm:inline" aria-hidden="true" />
      </a>
    </article>
  )
}
