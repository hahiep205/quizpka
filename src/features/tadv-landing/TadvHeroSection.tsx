import { useState } from "react"
import { CheckCircle2, RefreshCw, Sparkles, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { tadvHeroMiniQuestions } from "@/data/tadvRoadmap"
import type { Language } from "@/shared/types/app"
import type { TadvCopy } from "./tadvCopy"

function CheckNoteIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      className="mt-0.5 shrink-0 text-[#1CB0F6]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z" />
      <path d="M8 12.5L10.5 15L16 9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function TadvHeroVisualStudio({ lang, t }: { lang: Language; t: TadvCopy }) {
  const [qIdx, setQIdx] = useState(0)
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null)
  const question = tadvHeroMiniQuestions[qIdx]

  return (
    <div className="mx-auto flex w-full max-w-[540px] flex-col gap-3.5">
      {/* 3D EdTech Hero Illustration */}
      <div className="overflow-hidden rounded-[22px] border-2 border-[#E5E5E5] bg-gradient-to-br from-[#E8F7FE] to-white shadow-[0_6px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_6px_0_rgba(0,0,0,0.45)]">
        <img
          src="/images/tadv/hero-tadv.jpg"
          alt="Quizpka TADV — Tiếng Anh Đầu Vào"
          className="aspect-[16/9] w-full object-cover"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Compact Interactive Mini-Quiz */}
      <div className="rounded-[20px] border-2 border-[#E5E5E5] bg-white p-4 shadow-[0_5px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_5px_0_rgba(0,0,0,0.45)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-white/10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7FE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t.miniQuiz.badge}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {question.partLabel} • {qIdx + 1}/{tadvHeroMiniQuestions.length}
          </span>
        </div>

        <p className="mt-3 text-[13.5px] font-bold leading-5 text-[#100F3E] dark:text-white sm:text-[14.5px]">
          {question.prompt}
        </p>

        <div className={cn("mt-2.5 grid gap-2", question.choices.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
          {question.choices.map((choice, idx) => {
            const isSelected = selectedChoice === idx
            const isCorrect = idx === question.correctIndex
            const answered = selectedChoice !== null
            return (
              <button
                key={choice}
                type="button"
                onClick={() => setSelectedChoice(idx)}
                className={cn(
                  "flex items-center gap-2 rounded-xl border-2 px-2.5 py-2 text-left text-[12.5px] font-bold transition-all",
                  !answered &&
                    "border-[#E5E5E5] bg-slate-50/70 text-slate-700 hover:border-[#1CB0F6] hover:bg-[#E8F7FE]/50 dark:border-white/10 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-sky-400",
                  answered &&
                    isCorrect &&
                    "border-[#22c55e] bg-[#f0fdf4] text-[#15803d] dark:border-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-300",
                  answered &&
                    isSelected &&
                    !isCorrect &&
                    "border-[#ef4444] bg-red-50 text-red-700 dark:border-red-500 dark:bg-red-500/15 dark:text-red-300",
                  answered && !isSelected && !isCorrect && "border-[#E5E5E5] opacity-60 dark:border-white/10",
                )}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white text-[10.5px] font-black text-[#100F3E] shadow-xs dark:bg-slate-900 dark:text-white">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="truncate">{choice}</span>
              </button>
            )
          })}
        </div>

        {selectedChoice !== null ? (
          <div className="mt-2.5 flex items-start justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs leading-5 dark:border-white/10 dark:bg-slate-800/70">
            <div className="min-w-0">
              <div className="font-extrabold">
                {selectedChoice === question.correctIndex ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t.miniQuiz.correct}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-red-600 dark:text-red-400">
                    <XCircle className="h-3.5 w-3.5" />
                    {t.miniQuiz.incorrect}
                  </span>
                )}
              </div>
              <p className="mt-0.5 font-medium text-slate-600 dark:text-slate-300">{question.explanation[lang]}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedChoice(null)
                setQIdx((prev) => (prev + 1) % tadvHeroMiniQuestions.length)
              }}
              aria-label={t.miniQuiz.nextQuestion}
              title={t.miniQuiz.nextQuestion}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#E8F7FE] px-2.5 py-1.5 text-[11px] font-extrabold text-[#129BDC] hover:bg-[#d5f0fd] dark:bg-sky-500/15 dark:text-sky-300"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="mt-2.5 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setSelectedChoice(null)
                setQIdx((prev) => (prev + 1) % tadvHeroMiniQuestions.length)
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E8F7FE] px-2.5 py-1 text-[11.5px] font-extrabold text-[#129BDC] transition hover:bg-[#d5f0fd] dark:bg-sky-500/15 dark:text-sky-300"
            >
              <RefreshCw className="h-3 w-3" />
              {t.miniQuiz.nextQuestion}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export function TadvHeroSection({
  lang,
  t,
  onStartSample,
}: {
  lang: Language
  t: TadvCopy
  onStartSample: () => void
}) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-76px)] w-full flex-col justify-center"
    >
      <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-10 lg:px-8 2xl:max-w-[1240px]">
        <div className="lp-eyebrow-wrap">
          <div className="lp-eyebrow lp-eyebrow-blue">
            <span>{t.hero.eyebrowBadge}</span>
            <span>{t.hero.eyebrowText}</span>
          </div>
        </div>

        <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10">
          <div className="mx-auto w-full max-w-[600px] min-w-0 lg:mx-0">
            <h1 className="lp-heading">
              {t.hero.titleLine1}
              <br />
              {t.hero.titleLine2}{" "}
              <span className="name-logo">{t.brand}</span>
            </h1>

            <p className="lp-subheading mt-3">{t.hero.desc}</p>

            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:max-w-[440px] sm:gap-3">
              {t.hero.stats.map((item) => (
                <div
                  key={item.value}
                  className="rounded-2xl border-2 border-[#E5E5E5] bg-white px-2.5 py-2.5 text-center shadow-[0_3px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900"
                >
                  <p className="text-[16px] font-black tracking-tight text-[#129BDC] sm:text-[19px]">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-bold leading-tight text-slate-500 dark:text-slate-400 sm:text-[11px]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="lp-cta-row mt-6 max-[479px]:flex-col max-[479px]:items-stretch">
              <button
                type="button"
                className="lp-btn lp-btn--primary max-[479px]:w-full"
                onClick={onStartSample}
              >
                {t.hero.primaryCta}
              </button>
              <button
                type="button"
                className="lp-btn lp-btn--secondary max-[479px]:w-full"
                onClick={() => {
                  document.getElementById("roadmap")?.scrollIntoView({ behavior: "smooth", block: "start" })
                }}
              >
                {t.hero.secondaryCta}
              </button>
            </div>

            <div className="lp-note mt-5 flex items-start gap-2">
              <CheckNoteIcon />
              <span>{t.hero.note1}</span>
            </div>
            <div className="lp-note mt-1.5 flex items-start gap-2">
              <CheckNoteIcon />
              <span>{t.hero.note2}</span>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end">
            <TadvHeroVisualStudio lang={lang} t={t} />
          </div>
        </div>
      </div>
    </section>
  )
}
