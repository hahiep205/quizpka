import { BookMarked, BookOpen, FileText, GraduationCap, Headphones, Layers, type LucideIcon } from "lucide-react"
import type { ToeicCopy } from "./toeicCopy"

const MODULE_ICONS: Record<string, LucideIcon> = {
  tests: FileText,
  vocab: BookMarked,
  dictation: Headphones,
  grammar: Layers,
  lessons: GraduationCap,
  skills: BookOpen,
}

export function ToeicModulesSection({ t }: { t: ToeicCopy }) {
  return (
    <section
      id="modules"
      className="mx-auto flex w-full max-w-[1120px] flex-col scroll-mt-28 border-t border-slate-200 px-[clamp(16px,2vw+10px,32px)] pb-[clamp(40px,2.5vw+30px,48px)] pt-[clamp(56px,4vw+40px,64px)] dark:border-white/10 2xl:max-w-[1200px]"
    >
      <div className="py-4 pb-10 text-center sm:py-6 sm:pb-12">
        <h2 className="lp-section-heading">
          {t.modules.title} <span className="name-logo">{t.modules.brand}</span>
        </h2>
        <p className="lp-section-subheading mx-auto mt-0 text-center">{t.modules.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {t.modules.items.map((item) => {
          const Icon = MODULE_ICONS[item.key] ?? BookOpen
          return (
            <article
              key={item.key}
              className="group flex h-full flex-col rounded-[15px] border-2 border-[#E5E5E5] bg-white p-4 shadow-[0_3px_0_#DCDCDC] transition-transform hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_3px_0_rgba(0,0,0,0.35)] sm:p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-[#E8F7FE] text-[#1CB0F6] dark:bg-sky-500/10">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="rounded-full bg-[#E8F7FE] px-2.5 py-1 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">
                  {item.stat}
                </span>
              </div>
              <h3 className="mt-3.5 text-[16px] font-black leading-6 text-[#100F3E] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13px] font-semibold leading-5 text-slate-500 dark:text-slate-400">
                {item.desc}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
