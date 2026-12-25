import { CheckCircle2, ChevronRight } from "lucide-react"
import { useAuth } from "@/auth/AuthProvider"
import { TADV_THEORY_GROUPS, TADV_THEORY_TOPICS } from "@/data/tadvTheoryHandbook"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { tadvInfoCardClass } from "./tadvStyles"
import { readLearnedTopics } from "./tadvTheoryProgress"

/** Mục lục lý thuyết dạng thẻ cho trang mobile mở từ trang chủ TADV. */
export default function TadvTheoryToc({
  lang,
  onSelect,
}: {
  lang: Language
  onSelect: (topicId: string) => void
}) {
  const { user } = useAuth()
  const learnedIds = readLearnedTopics(user?.id)
  const total = TADV_THEORY_TOPICS.length
  const learned = TADV_THEORY_TOPICS.filter((topic) => learnedIds.includes(topic.id)).length

  return (
    <>
      <section className={tadvInfoCardClass}>
        <p className="text-sm font-black">
          {lang === "vi" ? `Đã học ${learned}/${total} bài` : `${learned}/${total} lessons learned`}
        </p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10" aria-hidden="true">
          <div className="h-full rounded-full bg-[#1CB0F6]" style={{ width: `${(learned / total) * 100}%` }} />
        </div>
      </section>

      {TADV_THEORY_GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`toc-${group.id}`} className={cn(tadvInfoCardClass, "px-0 pb-1")}>
          <h2 id={`toc-${group.id}`} className="px-4 text-sm font-black leading-5">{group.label}</h2>
          <ul className="mt-2 divide-y divide-slate-100 dark:divide-white/10">
            {TADV_THEORY_TOPICS.filter((topic) => topic.groupId === group.id).map((topic) => (
              <li key={topic.id}>
                <button
                  type="button"
                  onClick={() => onSelect(topic.id)}
                  className="flex min-h-12 w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-sky-50 active:bg-sky-50 dark:hover:bg-white/5 dark:active:bg-white/5"
                >
                  <span className="min-w-0 flex-1 text-[15px] font-bold leading-snug text-slate-700 dark:text-slate-200">
                    {topic.shortTitle}
                  </span>
                  {learnedIds.includes(topic.id) ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                      <span className="sr-only">{lang === "vi" ? "Đã học" : "Learned"}</span>
                    </>
                  ) : null}
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
