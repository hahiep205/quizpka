import { useMemo, useState } from "react"
import { Clock, FileCheck2, HelpCircle, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { toeicSubdomainData, type ToeicKitTestSummary } from "@/data/toeicSubdomainData"
import { GoogleIcon } from "@/shared/icons/GoogleIcon"
import type { ToeicCopy } from "./toeicCopy"

export function ToeicTestsSection({
  t,
  onOpenLogin,
}: {
  t: ToeicCopy
  onOpenLogin: () => void
}) {
  const [selectedCollection, setSelectedCollection] = useState<string>("ALL")
  const [activeTest, setActiveTest] = useState<ToeicKitTestSummary | null>(null)

  const collections = useMemo(() => {
    const order = ["THITOEIC 2026", "THITOEIC 2027", "2028", "THITOEIC 2025"]
    const present = new Set(toeicSubdomainData.tests.map((item) => item.collection))
    return order.filter((c) => present.has(c))
  }, [])

  const filteredTests = useMemo(() => {
    if (selectedCollection === "ALL") return toeicSubdomainData.tests.slice(0, 9)
    return toeicSubdomainData.tests.filter((item) => item.collection === selectedCollection)
  }, [selectedCollection])

  return (
    <section
      id="tests"
      className="mx-auto flex w-full max-w-[1120px] flex-col scroll-mt-28 border-t border-slate-200 px-[clamp(16px,2vw+10px,32px)] pb-[clamp(40px,2.5vw+30px,48px)] pt-[clamp(56px,4vw+40px,64px)] dark:border-white/10 2xl:max-w-[1200px]"
    >
      <div className="py-4 pb-8 text-center sm:py-6 sm:pb-10">
        <h2 className="lp-section-heading">
          {t.tests.title} <span className="name-logo">{t.tests.brand}</span>
        </h2>
        <p className="lp-section-subheading mx-auto mt-0 text-center">{t.tests.subtitle}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCollection("ALL")}
            className={cn("lp-chip", selectedCollection === "ALL" && "is-active")}
          >
            {t.tests.allCollections} ({toeicSubdomainData.tests.length})
          </button>
          {collections.map((col) => {
            const count = toeicSubdomainData.tests.filter((x) => x.collection === col).length
            return (
              <button
                key={col}
                type="button"
                onClick={() => setSelectedCollection(col)}
                className={cn("lp-chip", selectedCollection === col && "is-active")}
              >
                {col} ({count})
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTests.map((exam) => (
          <article
            key={exam.id}
            className="group flex h-full flex-col rounded-[16px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] transition-transform hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">
                <FileCheck2 className="h-5 w-5" strokeWidth={2} />
              </div>
              <span className="rounded-full bg-[#E8F7FE] px-3 py-1 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">
                {exam.collection}
              </span>
            </div>

            <div className="mt-4 flex-1">
              <h3 className="text-[17px] font-black leading-6 text-[#100F3E] dark:text-white">
                {exam.collection} — {exam.title}
              </h3>
              <p className="mt-1 text-[13px] font-semibold text-slate-500 dark:text-slate-400">
                {t.tests.partsSummary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 pt-3.5 text-xs font-bold text-[#129BDC] dark:border-white/10 dark:text-sky-300">
              <span className="inline-flex items-center gap-1.5">
                <HelpCircle className="h-3.5 w-3.5" />
                {exam.question_count} {t.tests.questionsLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {exam.duration_minutes} {t.tests.minutesLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActiveTest(exam)}
              className="lp-btn lp-btn--primary lp-btn--sm lp-btn--block mt-4"
            >
              {t.tests.inspectBtn}
            </button>
          </article>
        ))}
      </div>

      {/* Breakdown modal */}
      {activeTest ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label={t.tests.modalClose}
            className="contact-modal-overlay absolute inset-0 bg-[rgba(16,15,62,0.45)] backdrop-blur-[2px]"
            onClick={() => setActiveTest(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            className="contact-modal-panel relative z-10 w-full max-w-[480px] overflow-hidden rounded-[20px] border-2 border-[#E5E5E5] bg-white shadow-[var(--shadow-3)] dark:border-white/10 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-6 py-4 dark:border-white/10">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#129BDC] dark:text-sky-300">
                  {activeTest.collection}
                </span>
                <h3 className="text-lg font-black text-[#100F3E] dark:text-white">
                  {activeTest.title} — {t.tests.modalTitle}
                </h3>
              </div>
              <button
                type="button"
                aria-label={t.tests.modalClose}
                onClick={() => setActiveTest(null)}
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5 px-6 py-4">
              {Object.entries(activeTest.parts).map(([partNo, count]) => (
                <div
                  key={partNo}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-sm dark:border-white/10 dark:bg-slate-800/60"
                >
                  <span className="font-bold text-[#100F3E] dark:text-slate-100">
                    {t.tests.partNames[partNo] ?? `Part ${partNo}`}
                  </span>
                  <span className="rounded-lg bg-[#E8F7FE] px-2.5 py-0.5 text-xs font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
                    {count} {t.tests.questionsLabel}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4 dark:border-white/10">
              <button
                type="button"
                onClick={() => setActiveTest(null)}
                className="lp-btn lp-btn--secondary lp-btn--sm"
              >
                {t.tests.modalClose}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTest(null)
                  onOpenLogin()
                }}
                className="lp-btn lp-btn--primary lp-btn--sm"
              >
                <GoogleIcon className="h-4 w-4" />
                {t.tests.modalStart}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
