import { useEffect, useId, useRef, useState } from "react"
import { BookOpen, Headphones, Volume2 } from "lucide-react"
import { useAuth } from "@/auth/AuthProvider"
import { PickerModalShell } from "@/components/PickerModalShell"
import type { ExamCatalogItem, Subject } from "@/data/subjects"
import { tadvExamOptions } from "@/data/tadvExams"
import { tadvExamParts } from "@/data/tadvRoadmap"
import { logActivityEvent } from "@/features/activity/lib/activityLog"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"

type Props = {
  open: boolean
  lang: Language
  exam: ExamCatalogItem | null
  subject: Subject | null
  onClose: () => void
  onSelect: (examId: string) => void
}

export function TadvSampleIntroModal({
  open,
  lang,
  exam,
  subject,
  onClose,
  onSelect,
}: Props) {
  const titleId = useId()
  const { user } = useAuth()
  const [visible, setVisible] = useState(false)
  const [state, setState] = useState<"open" | "closed">("closed")
  const loggedExamRef = useRef<string | null>(null)
  const defaultOptionId = tadvExamOptions[0].id

  useEffect(() => {
    if (open && exam) {
      setVisible(true)
      setState("open")
      if (user?.id && loggedExamRef.current !== exam.id) {
        loggedExamRef.current = exam.id
        logActivityEvent(user.id, "view_exam_detail", {
          examId: exam.id,
          subjectId: exam.subjectId,
        })
      }
      return
    }
    loggedExamRef.current = null
    if (!visible) return
    setState("closed")
    const timer = window.setTimeout(() => setVisible(false), 180)
    return () => window.clearTimeout(timer)
  }, [exam, open, user?.id, visible])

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

  if (!visible || !exam || !subject) return null

  return (
    <PickerModalShell
      titleId={titleId}
      title={lang === "vi" ? "Giới thiệu cấu trúc đề thi" : "Exam Structure Overview"}
      subtitle={
        lang === "vi"
          ? "Đề thi mẫu Tiếng Anh Đầu Vào · 6 Part · 50 câu hỏi · 60 phút"
          : "English Placement Sample Exam · 6 Parts · 50 questions · 60 mins"
      }
      closeLabel={lang === "vi" ? "Đóng" : "Close"}
      state={state}
      onClose={onClose}
      footer={
        <>
          <button
            type="button"
            className="lp-btn lp-btn--secondary lp-btn--sm"
            onClick={onClose}
          >
            {lang === "vi" ? "Hủy" : "Cancel"}
          </button>
          <button
            type="button"
            className="lp-btn lp-btn--primary lp-btn--sm"
            onClick={() => onSelect(defaultOptionId)}
          >
            {lang === "vi" ? "Tiếp tục" : "Continue"}
          </button>
        </>
      }
    >
      <div className="space-y-3.5">
        {/* Listening room rule callout */}
        <div className="flex items-start gap-3 rounded-[14px] border-2 border-[#BAE6FD] bg-[#EBF7FF] px-3.5 py-3 dark:border-sky-500/25 dark:bg-sky-500/12">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[12px] bg-[#1CB0F6] text-white shadow-[0_2px_0_#189CD8]">
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 text-[12.5px] leading-relaxed text-[#100F3E] dark:text-slate-100">
            <p className="font-extrabold text-[#129BDC] dark:text-sky-300">
              {lang === "vi" ? "Lưu ý phần Listening (Part 1 – Part 2)" : "Listening Room Rules (Part 1 – Part 2)"}
            </p>
            <p className="mt-0.5 font-semibold text-slate-700 dark:text-slate-200">
              {lang === "vi"
                ? "Khi thi thật, cả phòng sẽ nghe chung qua loa; mỗi Part 1 và Part 2 đều được nghe 2 lần."
                : "In the actual exam, the entire room listens together on speakers; both Part 1 and Part 2 are played twice."}
            </p>
          </div>
        </div>

        {/* 6 Parts in order */}
        <div className="space-y-2">
          {tadvExamParts.map((part) => {
            const isListening = part.skill === "listening"
            const cleanName = part.name[lang].replace(/^Part \d+:\s*/i, "")

            return (
              <div
                key={part.partNumber}
                className="flex items-start gap-3 rounded-[14px] border border-[#E5E5E5] bg-[#F8FAFD] px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]",
                    isListening
                      ? "bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/20 dark:text-sky-300"
                      : "bg-[#EFEAFF] text-violet-600 dark:bg-violet-500/20 dark:text-violet-300",
                  )}
                >
                  {isListening ? (
                    <Headphones className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[13px] font-extrabold text-[#100F3E] dark:text-white">
                      Part {part.partNumber}: {cleanName}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[10.5px] font-extrabold",
                        isListening
                          ? "bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/20 dark:text-sky-300"
                          : "bg-slate-200/80 text-slate-700 dark:bg-white/10 dark:text-slate-200",
                      )}
                    >
                      {part.questionCount} {lang === "vi" ? "câu" : "Qs"}
                    </span>
                  </div>

                  <p className="mt-0.5 text-[11.5px] font-medium leading-4 text-slate-500 dark:text-slate-400">
                    {isListening
                      ? lang === "vi"
                        ? `Listening · Nghe 2 lần · ${part.optionsCount} · ${part.questionRange}`
                        : `Listening · Played twice · ${part.optionsCount} · ${part.questionRange}`
                      : lang === "vi"
                        ? `Reading · ${part.optionsCount} · ${part.questionRange}`
                        : `Reading · ${part.optionsCount} · ${part.questionRange}`}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </PickerModalShell>
  )
}
