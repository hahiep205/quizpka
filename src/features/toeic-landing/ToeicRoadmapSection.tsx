import { useMemo, useState } from "react"
import { BookMarked, CheckCircle2, FileText, Layers } from "lucide-react"
import { cn } from "@/lib/utils"
import { toeicSubdomainData } from "@/data/toeicSubdomainData"
import type { ToeicCopy } from "./toeicCopy"

type ExplorerTab = "vocab" | "grammar" | "blog"

export function ToeicRoadmapSection({ t }: { t: ToeicCopy }) {
  const [tab, setTab] = useState<ExplorerTab>("vocab")

  const roadmapSteps = useMemo(() => {
    const roots = toeicSubdomainData.sections
      .filter((s) => s.parent_id === null)
      .sort((a, b) => a.part_no - b.part_no)

    // Group into 6 clean milestone stages using real sections.json titles & counts
    const childrenByParent = new Map<string, typeof toeicSubdomainData.sections>()
    for (const s of toeicSubdomainData.sections) {
      if (!s.parent_id) continue
      const list = childrenByParent.get(s.parent_id) ?? []
      list.push(s)
      childrenByParent.set(s.parent_id, list)
    }

    return roots.slice(0, 6).map((root) => {
      const children = childrenByParent.get(root.id) ?? []
      const totalLessons =
        root.lesson_count + children.reduce((acc, c) => acc + c.lesson_count, 0)
      const totalFree =
        root.free_count + children.reduce((acc, c) => acc + c.free_count, 0)
      return {
        id: root.id,
        partNo: root.part_no,
        title: root.title,
        totalLessons,
        totalFree,
      }
    })
  }, [])

  return (
    <section
      id="roadmap"
      className="mx-auto flex w-full max-w-[1120px] flex-col scroll-mt-28 border-t border-slate-200 px-[clamp(16px,2vw+10px,32px)] pb-[clamp(48px,3vw+36px,64px)] pt-[clamp(56px,4vw+40px,64px)] dark:border-white/10 2xl:max-w-[1200px]"
    >
      <div className="py-4 pb-10 text-center sm:py-6 sm:pb-12">
        <h2 className="lp-section-heading">
          {t.roadmap.title} <span className="name-logo">{t.roadmap.brand}</span>
        </h2>
        <p className="lp-section-subheading mx-auto mt-0 text-center">{t.roadmap.subtitle}</p>
      </div>

      <div className="grid w-full items-start gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Left: Tabbed Resource Explorer */}
        <div className="rounded-[20px] border-2 border-[#E5E5E5] bg-white p-5 shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]">
          <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4 dark:border-white/10">
            {(
              [
                { key: "vocab", label: t.roadmap.tabVocab, icon: BookMarked },
                { key: "grammar", label: t.roadmap.tabGrammar, icon: Layers },
                { key: "blog", label: t.roadmap.tabBlog, icon: FileText },
              ] as const
            ).map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all",
                  tab === key
                    ? "bg-[#1CB0F6] text-white shadow-[0_3px_0_#189CD8]"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 dark:bg-slate-800 dark:text-slate-300",
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-2.5">
            {tab === "vocab" &&
              toeicSubdomainData.vocabCollections.slice(0, 6).map((vc) => (
                <div
                  key={vc.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-slate-800/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-extrabold text-[#100F3E] dark:text-white">
                      {vc.title}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {vc.lesson_count} {t.roadmap.lessonsUnit} • {vc.word_count} {t.roadmap.wordsUnit}
                    </p>
                  </div>
                  {vc.level ? (
                    <span className="shrink-0 rounded-lg bg-[#E8F7FE] px-2 py-0.5 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
                      {vc.level}
                    </span>
                  ) : null}
                </div>
              ))}

            {tab === "grammar" &&
              toeicSubdomainData.grammarTopics.slice(0, 6).map((g) => (
                <div
                  key={g.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-slate-800/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-extrabold text-[#100F3E] dark:text-white">
                      {g.title}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {g.category ?? "Grammar"}
                    </p>
                  </div>
                  {g.level ? (
                    <span className="shrink-0 rounded-lg bg-[#E8F7FE] px-2 py-0.5 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
                      {g.level}
                    </span>
                  ) : null}
                </div>
              ))}

            {tab === "blog" &&
              toeicSubdomainData.blogPosts.slice(0, 5).map((post) => (
                <div
                  key={post.id}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 dark:border-white/10 dark:bg-slate-800/50"
                >
                  <p className="line-clamp-1 text-[13px] font-extrabold text-[#100F3E] dark:text-white">
                    {post.title}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {post.excerpt}
                  </p>
                </div>
              ))}
          </div>
        </div>

        {/* Right: Sky-blue Timeline matching Quizpka TestPage */}
        <ol className="relative w-full">
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-[23px] top-8 w-[3px] rounded-full bg-gradient-to-b from-[#1CB0F6] via-[#7DD3FC] to-[#B3E5FC] dark:from-sky-500/60 dark:via-sky-500/25 dark:to-transparent"
          />
          {roadmapSteps.map((step, index) => (
            <li key={step.id} className="relative flex gap-4 pb-4 last:pb-0 sm:gap-5">
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1CB0F6] text-lg font-black text-white shadow-[0_3px_0_#0786C2]">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1 rounded-[16px] border-2 border-[#E5E5E5] bg-white p-4 shadow-[0_3px_0_#DCDCDC] transition-transform hover:-translate-y-0.5 dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_3px_0_rgba(0,0,0,0.35)] sm:p-5">
                <h3 className="flex items-center justify-between gap-2 text-[15px] font-black leading-6 text-[#100F3E] dark:text-white">
                  <span className="truncate">{step.title}</span>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1CB0F6]" />
                </h3>
                <p className="mt-1.5 text-[13px] font-semibold leading-5 text-slate-500 dark:text-slate-400">
                  {step.totalLessons} {t.roadmap.lessonsUnit} • {step.totalFree} {t.roadmap.freeUnit}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
