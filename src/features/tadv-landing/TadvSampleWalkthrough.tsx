import { useState } from "react"
import { ArrowRight, Check, ChevronDown } from "lucide-react"
import type { TadvSampleWalkthroughItem } from "@/data/tadvSampleWalkthrough"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { tadvCardClass } from "./tadvStyles"

/**
 * Giải lại các câu của Đề mẫu: dịch nghĩa, từ dấu hiệu, vì sao đúng, vì sao sai.
 * Dùng chung cho Lộ trình (bước Lý thuyết) và trang Lý thuyết.
 */
export function TadvSampleWalkthrough({
  items,
  lang,
  currentTopicId,
  onOpenTopic,
}: {
  items: TadvSampleWalkthroughItem[]
  lang: Language
  /** Chủ đề đang mở, để không hiện nút dẫn về chính nó */
  currentTopicId?: string
  onOpenTopic?: (topicId: string) => void
}) {
  const [openNumbers, setOpenNumbers] = useState<number[]>(() => items.slice(0, 1).map((i) => i.no))
  const allOpen = openNumbers.length === items.length

  const toggle = (no: number) =>
    setOpenNumbers((prev) => (prev.includes(no) ? prev.filter((n) => n !== no) : [...prev, no]))

  if (items.length === 0) return null

  return (
    <div>
      {items.length > 1 ? (
        <div className="mb-3 flex justify-end">
          <button
            type="button"
            onClick={() => setOpenNumbers(allOpen ? [] : items.map((i) => i.no))}
            className="rounded-full border-2 border-[#E5E5E5] bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-slate-600 transition hover:border-[#1CB0F6] hover:text-[#129BDC] dark:border-white/15 dark:bg-slate-900 dark:text-slate-300"
          >
            {allOpen
              ? lang === "vi"
                ? "Thu gọn tất cả"
                : "Collapse all"
              : lang === "vi"
                ? "Mở tất cả"
                : "Expand all"}
          </button>
        </div>
      ) : null}

      <ul className="space-y-3">
        {items.map((item) => {
          const isOpen = openNumbers.includes(item.no)
          const panelId = `tadv-sample-q${item.no}`
          return (
            <li
              key={item.no}
              className={cn(tadvCardClass, "overflow-hidden")}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.no)}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-slate-50 dark:hover:bg-white/[0.04] sm:px-5"
              >
                <span className="shrink-0 rounded-[10px] bg-[#E8F7FE] px-2.5 py-1 text-[12.5px] font-extrabold text-[#0E7490] dark:bg-sky-500/20 dark:text-sky-200">
                  {lang === "vi" ? "Câu" : "Q"} {item.no}
                </span>
                <span className="min-w-0 flex-1 text-[14.5px] font-bold leading-6 text-[#100F3E] dark:text-white">
                  {item.title}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 shrink-0 text-slate-400 transition-transform",
                    isOpen && "rotate-180",
                  )}
                />
              </button>

              {isOpen ? (
                <div
                  id={panelId}
                  className="space-y-4 border-t border-slate-100 px-4 py-4 dark:border-white/10 sm:px-5 sm:py-5"
                >
                  {item.context ? (
                    <p className="whitespace-pre-line rounded-[12px] bg-slate-50 px-3.5 py-3 text-[13.5px] leading-6 text-slate-700 dark:bg-white/[0.05] dark:text-slate-200">
                      {item.context}
                    </p>
                  ) : null}

                  <div>
                    <p className="text-[15.5px] font-bold leading-7 text-[#100F3E] dark:text-white">
                      {item.question}
                    </p>
                    <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {item.options.map((option, idx) => {
                        const isAnswer = idx === item.answerIndex
                        return (
                          <li
                            key={option}
                            className={cn(
                              "flex items-start gap-2 rounded-[12px] border px-3.5 py-2.5 text-[13.5px] leading-5",
                              isAnswer
                                ? "border-emerald-400 bg-emerald-50 font-bold text-emerald-900 dark:border-emerald-500/60 dark:bg-emerald-500/15 dark:text-emerald-200"
                                : "border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400",
                            )}
                          >
                            <span className="font-extrabold">{String.fromCharCode(65 + idx)}.</span>
                            <span className="min-w-0 flex-1">{option}</span>
                            {isAnswer ? (
                              <Check
                                aria-label={lang === "vi" ? "Đáp án đúng" : "Correct answer"}
                                className="mt-0.5 h-4 w-4 shrink-0"
                              />
                            ) : null}
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  <dl className="space-y-3 text-[14px] leading-6">
                    <WalkthroughRow label={lang === "vi" ? "Dịch nghĩa" : "Meaning"} text={item.vi} />
                    <WalkthroughRow
                      label={lang === "vi" ? "Nhìn vào đâu" : "Clue"}
                      text={item.clue}
                      highlight
                    />
                    <WalkthroughRow
                      label={lang === "vi" ? "Vì sao đúng" : "Why it is right"}
                      text={item.rule}
                    />
                    <WalkthroughRow
                      label={lang === "vi" ? "Vì sao đáp án khác sai" : "Why the others are wrong"}
                      text={item.eliminate}
                    />
                  </dl>

                  {onOpenTopic && item.topicId !== currentTopicId ? (
                    <button
                      type="button"
                      onClick={() => onOpenTopic(item.topicId)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#129BDC] hover:underline dark:text-sky-300"
                    >
                      {lang === "vi" ? "Học kỹ điểm này" : "Study this point"}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function WalkthroughRow({
  label,
  text,
  highlight = false,
}: {
  label: string
  text: string
  highlight?: boolean
}) {
  return (
    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4">
      <dt className="text-[13px] font-bold leading-6 text-slate-500 dark:text-slate-400">{label}</dt>
      <dd
        className={cn(
          "text-slate-700 dark:text-slate-200",
          highlight &&
            "rounded-[10px] bg-[#FDF6E7] px-3 py-1.5 font-semibold text-[#100F3E] dark:bg-amber-500/10 dark:text-amber-100",
        )}
      >
        {text}
      </dd>
    </div>
  )
}
