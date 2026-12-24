import { useState } from "react"
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Clock3,
  FileText,
  Headphones,
  Layers,
  Lightbulb,
  PenTool,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  tadvExamParts,
  tadvRoadmapStages,
  tadvStudyPlan14Days,
  type TadvExamPartMeta,
} from "@/data/tadvRoadmap"
import type { Language } from "@/shared/types/app"
import type { TadvCopy } from "./tadvCopy"
import { TadvPartDetail } from "./TadvPartDetail"

function SkillIcon({ skill, className }: { skill: TadvExamPartMeta["skill"]; className?: string }) {
  if (skill === "listening") return <Headphones className={className} />
  if (skill === "grammar") return <PenTool className={className} />
  if (skill === "vocabulary") return <Sparkles className={className} />
  return <BookOpen className={className} />
}

export function TadvExamStructureSection({ lang, t }: { lang: Language; t: TadvCopy }) {
  return (
    <section
      id="structure"
      className="mx-auto w-full max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 2xl:max-w-[1240px]"
    >
      <div className="mx-auto max-w-[680px] text-center">
        <span className="inline-flex items-center rounded-full bg-[#E8F7FE] px-3 py-1 text-[12px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
          {t.structure.eyebrow}
        </span>
        <h2 className="lp-section-heading mt-2.5">{t.structure.title}</h2>
        <p className="lp-section-subheading mx-auto mt-2">{t.structure.desc}</p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {tadvExamParts.map((part) => (
          <div
            key={part.partNumber}
            className="flex h-full flex-col rounded-[16px] border-2 border-[#E5E5E5] bg-white p-4 shadow-[0_4px_0_#DCDCDC] transition-transform hover:-translate-y-0.5 dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
                <SkillIcon skill={part.skill} className="h-4.5 w-4.5" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  {part.questionCount} {t.structure.questionsUnit}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F7FE] px-2 py-0.5 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
                  <Clock3 className="h-3 w-3" />
                  {part.minutes}
                </span>
              </div>
            </div>

            <h3 className="mt-3 text-[15px] font-black leading-5 text-[#100F3E] dark:text-white">
              {part.name[lang]}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-[12.5px] font-semibold leading-5 text-slate-500 dark:text-slate-400">
              {part.description[lang]}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function TadvRoadmapSection({
  lang,
  t,
  onPractice,
}: {
  lang: Language
  t: TadvCopy
  onPractice: (target: "sample" | "paid") => void
}) {
  const [openStageId, setOpenStageId] = useState<string>("")

  return (
    <section
      id="roadmap"
      className="mx-auto w-full max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 2xl:max-w-[1240px]"
    >
      <div className="mx-auto max-w-[700px] text-center">
        <span className="inline-flex items-center rounded-full bg-[#E8F7FE] px-3 py-1 text-[12px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
          {t.roadmap.eyebrow}
        </span>
        <h2 className="lp-section-heading mt-2.5">{t.roadmap.title}</h2>
        <p className="lp-section-subheading mx-auto mt-2">{t.roadmap.desc}</p>
      </div>

      {/* Visual 3D Roadmap Banner */}
      <div className="mx-auto mt-6 max-w-[920px] overflow-hidden rounded-[22px] border-2 border-[#E5E5E5] bg-gradient-to-r from-[#E8F7FE] via-white to-[#E8F7FE] shadow-[0_5px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_5px_0_rgba(0,0,0,0.4)]">
        <img
          src="/images/tadv/roadmap-journey.jpg"
          alt="Lộ trình 8 chặng chinh phục Tiếng Anh Đầu Vào"
          className="aspect-[16/7] w-full object-cover sm:aspect-[21/8]"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Compact 2-Column Stage Grid (expands full-width cleanly on click) */}
      <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {tadvRoadmapStages.map((stage) => {
          const isOpen = openStageId === stage.id
          return (
            <div
              key={stage.id}
              className={cn(
                "overflow-hidden rounded-[18px] border-2 bg-white transition-colors dark:bg-slate-900",
                isOpen
                  ? "border-[#1CB0F6] shadow-[0_5px_0_#B3E5FC] dark:border-sky-500/60 dark:shadow-[0_5px_0_rgba(14,165,233,0.2)] md:col-span-2"
                  : "border-[#E5E5E5] shadow-[0_4px_0_#DCDCDC] hover:border-[#B3E5FC] dark:border-white/10 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]",
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenStageId(isOpen ? "" : stage.id)}
                className="flex w-full items-start justify-between gap-3 p-4 text-left"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-[15px] font-black shadow-[0_3px_0_rgba(0,0,0,0.1)]",
                      isOpen
                        ? "bg-[#1CB0F6] text-white"
                        : "bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300",
                    )}
                  >
                    {stage.stageNumber}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10.5px] font-extrabold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                        {stage.partBadge[lang]}
                      </span>
                      <span className="text-[11px] font-bold text-[#129BDC] dark:text-sky-300">
                        {stage.recommendedMinutes[lang]}
                      </span>
                    </div>
                    <h3 className="mt-1 text-[14.5px] font-black leading-5 text-[#100F3E] dark:text-white sm:text-[15.5px]">
                      {stage.title[lang]}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-[11.5px] font-extrabold text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                      <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                      <span className="line-clamp-1">{stage.mnemonic[lang]}</span>
                    </p>
                  </div>
                </div>

                <span
                  className={cn(
                    "mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-transform duration-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-300",
                    isOpen && "rotate-180 border-[#1CB0F6] bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/20 dark:text-sky-300",
                  )}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>

              {isOpen ? (
                <div className="border-t border-slate-100 px-4 pb-5 dark:border-white/10 sm:px-5">
                  <TadvPartDetail stage={stage} lang={lang} t={t} onPractice={onPractice} />
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function TadvTestsSection({
  t,
  onOpenSample,
  onOpenPaid,
  hasPaidAccess = false,
  showIllustration = true,
}: {
  t: TadvCopy
  onOpenSample: () => void
  onOpenPaid: () => void
  hasPaidAccess?: boolean
  showIllustration?: boolean
}) {
  return (
    <section
      id="tests"
      className="mx-auto w-full max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 2xl:max-w-[1240px]"
    >
      <div className="mx-auto max-w-[680px] text-center">
        <span className="inline-flex items-center rounded-full bg-[#E8F7FE] px-3 py-1 text-[12px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
          {t.tests.eyebrow}
        </span>
        <h2 className="lp-section-heading mt-2.5">{t.tests.title}</h2>
        <p className="lp-section-subheading mx-auto mt-2">{t.tests.desc}</p>
      </div>

      <div className={cn("mx-auto mt-7 grid items-stretch gap-5", showIllustration ? "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)]" : "max-w-[960px] md:grid-cols-2")}>
        {showIllustration ? (
          <div className="hidden overflow-hidden rounded-[18px] border-2 border-[#E5E5E5] bg-gradient-to-br from-[#E8F7FE] to-white shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 lg:flex">
            <img
              src="/images/tadv/exam-practice.jpg"
              alt="Bộ đề thực chiến TADV"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : null}

        {/* Card 1: Free Sample Exam */}
        <article className="group flex h-full flex-col rounded-[16px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] transition-transform hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">
              <BookOpen className="h-5 w-5" />
            </div>
            <span className="inline-flex h-7 items-center justify-center rounded-full bg-[#E8F7FE] px-3 text-[12px] font-extrabold text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">
              {t.tests.freeBadge}
            </span>
          </div>
          <div className="mt-4 min-w-0 flex-1">
            <h3 className="text-[16.5px] font-black leading-6 tracking-[-0.02em] text-[#100F3E] dark:text-white">
              {t.tests.sampleTitle}
            </h3>
            <p className="mt-1.5 text-[13px] font-semibold leading-5 text-slate-500 dark:text-slate-400">
              {t.tests.sampleDesc}
            </p>
          </div>
          <div className="mt-4 flex flex-nowrap items-center gap-x-3 border-t border-slate-100 pt-3.5 text-xs font-bold text-[#129BDC] dark:border-white/10 dark:text-sky-300">
            <span className="inline-flex items-center gap-1">
              <FileText className="h-3.5 w-3.5 shrink-0" />
              {t.tests.sampleQuestions}
            </span>
            <span className="inline-flex items-center gap-1">
              <Layers className="h-3.5 w-3.5 shrink-0" />
              {t.tests.sampleSets}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock3 className="h-3.5 w-3.5 shrink-0" />
              {t.tests.sampleTime}
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenSample}
            className="lp-btn lp-btn--primary lp-btn--sm lp-btn--block mt-4"
          >
            {t.tests.sampleCta}
            <ArrowRight className="h-4 w-4" />
          </button>
        </article>

        {/* Card 2: 8 Paid Practice Sets */}
        <article className="group flex h-full flex-col rounded-[16px] border-2 border-[#B3E5FC] bg-white p-5 shadow-[0_4px_0_#B3E5FC] transition-transform hover:-translate-y-1 dark:border-sky-500/35 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(14,165,233,0.2)]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">
              <BookOpen className="h-5 w-5" />
            </div>
            <span className="inline-flex h-7 items-center justify-center rounded-full bg-[#E8F7FE] px-3 text-[12px] font-extrabold text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">
              {t.tests.paidBadge}
            </span>
          </div>
          <div className="mt-4 min-w-0 flex-1">
            <h3 className="text-[16.5px] font-black leading-6 tracking-[-0.02em] text-[#100F3E] dark:text-white">
              {t.tests.paidTitle}
            </h3>
            <p className="mt-1.5 text-[13px] font-semibold leading-5 text-slate-500 dark:text-slate-400">
              {t.tests.paidDesc}
            </p>
          </div>
          <div className="mt-4 flex flex-nowrap items-center gap-x-3 border-t border-slate-100 pt-3.5 text-xs font-bold text-[#129BDC] dark:border-white/10 dark:text-sky-300">
            <span className="inline-flex items-center gap-1">
              <FileText className="h-3.5 w-3.5 shrink-0" />
              {t.tests.paidQuestions}
            </span>
            <span className="inline-flex items-center gap-1">
              <Layers className="h-3.5 w-3.5 shrink-0" />
              {t.tests.paidSets}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock3 className="h-3.5 w-3.5 shrink-0" />
              {t.tests.paidTime}
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenPaid}
            className="lp-btn lp-btn--primary lp-btn--sm lp-btn--block mt-4"
          >
            {hasPaidAccess ? t.tests.paidOwnedCta : t.tests.paidCta}
            <ArrowRight className="h-4 w-4" />
          </button>
        </article>
      </div>
    </section>
  )
}

export function TadvStudyPlanSection({ lang, t }: { lang: Language; t: TadvCopy }) {
  return (
    <section
      id="plan"
      className="mx-auto w-full max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 2xl:max-w-[1240px]"
    >
      <div className="mx-auto max-w-[680px] text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7FE] px-3 py-1 text-[12px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
          <CalendarDays className="h-3.5 w-3.5" />
          {t.studyPlan.eyebrow}
        </span>
        <h2 className="lp-section-heading mt-2.5">{t.studyPlan.title}</h2>
        <p className="lp-section-subheading mx-auto mt-2">{t.studyPlan.desc}</p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {tadvStudyPlan14Days.map((row, idx) => (
          <div
            key={idx}
            className="flex flex-col rounded-[16px] border-2 border-[#E5E5E5] bg-white p-4 shadow-[0_3px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-black text-[#129BDC] dark:text-sky-300">{row.day[lang]}</span>
              <span className="rounded-full bg-[#E8F7FE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
                {row.stages}
              </span>
            </div>
            <p className="mt-2 text-[14.5px] font-black text-[#100F3E] dark:text-white">{row.focus[lang]}</p>
            <p className="mt-1 text-[12.5px] font-semibold leading-5 text-slate-500 dark:text-slate-400">
              {row.action[lang]}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function TadvFaqSection({ t }: { t: TadvCopy }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <section className="mx-auto w-full max-w-[820px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center rounded-full bg-[#E8F7FE] px-3 py-1 text-[12px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
          {t.faq.eyebrow}
        </span>
        <h2 className="lp-section-heading mt-2.5">{t.faq.title}</h2>
      </div>

      <div className="mt-6 space-y-2.5">
        {t.faq.items.map((item, idx) => {
          const open = openIdx === idx
          return (
            <div
              key={idx}
              className="overflow-hidden rounded-[15px] border-2 border-[#E5E5E5] bg-white shadow-[0_3px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900"
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenIdx(open ? null : idx)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:px-5"
              >
                <span className="text-[14px] font-extrabold text-[#100F3E] dark:text-white sm:text-[15px]">
                  {item.q}
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200",
                    open && "rotate-180 text-[#129BDC]",
                  )}
                />
              </button>
              {open ? (
                <div className="border-t border-slate-100 px-4 py-3 text-[13px] font-semibold leading-6 text-slate-600 dark:border-white/10 dark:text-slate-300 sm:px-5">
                  {item.a}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}
