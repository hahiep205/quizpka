import { ArrowRight, Pin } from "lucide-react"
import { R2_SRC_ASSET_BASE } from "@/lib/mediaUrl"
import type { Language } from "@/shared/types/app"

const TADV_URL = "https://quizpka.online/tadv"

const pinnedTadvCopy = {
  vi: {
    pinned: "Đã ghim",
    title: "Lộ trình ôn tập Tiếng anh đầu vào - Đại học Phenikaa",
    desc: "Học theo từng Part, nắm lý thuyết trọng tâm và thi thử miễn phí đề mẫu của trường.",
    cta: "Xem lộ trình",
  },
  en: {
    pinned: "Pinned",
    title: "Phenikaa English Placement Study Roadmap",
    desc: "Study part by part, review the core theory and try the official sample exam for free.",
    cta: "View roadmap",
  },
} as const

/** Card tĩnh luôn ghim đầu trang Thông báo, không tính vào số thông báo chưa đọc. */
export function PinnedTadvCard({ lang }: { lang: Language }) {
  const t = pinnedTadvCopy[lang]
  return (
    <a
      href={TADV_URL}
      className="group mb-4 flex flex-col items-start gap-3 rounded-[16px] border-2 border-sky-200 bg-white p-4 shadow-[0_3px_0_#DCDCDC] transition-shadow hover:shadow-[0_5px_0_#DCDCDC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1CB0F6] dark:border-sky-500/30 dark:bg-slate-900 dark:shadow-none sm:flex-row sm:items-center sm:gap-6 sm:p-5"
    >
      <span className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <img src={`${R2_SRC_ASSET_BASE}/logo.webp`} alt="Quizpka" className="h-7 w-auto object-contain sm:h-8" />
        <span className="rounded-[8px] bg-[#1CB0F6] px-2 py-0.5 text-[18px] font-black leading-tight tracking-wide text-white shadow-[0_2px_0_#189CD8] sm:text-[22px]">TADV</span>
      </span>
      <div className="w-full min-w-0 flex-1">
        <p className="flex items-center gap-1 text-xs font-bold text-sky-700 dark:text-sky-300">
          <Pin className="h-3.5 w-3.5" aria-hidden="true" />
          {t.pinned}
        </p>
        <h2 className="mt-1 text-base font-black leading-snug text-[#100F3E] dark:text-white sm:text-lg">{t.title}</h2>
        <p className="mt-1 text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">{t.desc}</p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-black text-sky-700 dark:text-sky-300">
          {t.cta}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </a>
  )
}
