import { useEffect } from "react"
import { BookOpen, Headphones, Volume2 } from "lucide-react"
import { useAuth } from "@/auth/AuthProvider"
import { examCatalog } from "@/data/subjects"
import { tadvExamParts } from "@/data/tadvRoadmap"
import { logActivityEvent } from "@/features/activity/lib/activityLog"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { TadvInfoPage } from "./TadvInfoPage"
import { tadvInfoCardClass } from "./tadvStyles"

/** Bản mobile của TadvSampleIntroModal: giới thiệu đề mẫu rồi vào cấu hình quiz. */
export function TadvSampleIntroPage({
  lang,
  open,
  onClose,
  onStart,
}: {
  lang: Language
  open: boolean
  onClose: () => void
  onStart: () => void
}) {
  const vi = lang === "vi"
  const { user } = useAuth()
  const userId = user?.id

  useEffect(() => {
    if (!open || !userId) return
    const exam = examCatalog.find((e) => e.subjectId === "tieng-anh-dau-vao" && !e.hideFromCatalog)
    if (exam) logActivityEvent(userId, "view_exam_detail", { examId: exam.id, subjectId: exam.subjectId })
  }, [open, userId])

  return (
    <TadvInfoPage
      lang={lang}
      open={open}
      onClose={onClose}
      title={vi ? "Làm thử đề thi mẫu của trường" : "Try the official sample exam"}
      heading={vi ? "Làm thử đề" : "Try the exam"}
      footer={
        <button type="button" className="lp-btn lp-btn--primary w-full" onClick={onStart}>
          {vi ? "Bắt đầu làm bài" : "Start the exam"}
        </button>
      }
    >
      <section className={cn(tadvInfoCardClass, "grid grid-cols-3 text-center")}>
        {[
          ["6", "Part"],
          ["50", vi ? "câu hỏi" : "questions"],
          ["60", vi ? "phút" : "minutes"],
        ].map(([value, label]) => (
          <p key={label} className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">
            <span className="block text-2xl font-black leading-8 text-[#100F3E] dark:text-white">{value}</span>
            {label}
          </p>
        ))}
      </section>

      <section className={cn(tadvInfoCardClass, "flex items-start gap-3")}>
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300">
          <Volume2 className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-black leading-5">
            {vi ? "Lưu ý phần Listening" : "Listening room rules"}
          </h2>
          <p className="mt-1 text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">
            {vi
              ? "Khi thi thật, cả phòng sẽ nghe chung qua loa; mỗi Part 1 và Part 2 đều được nghe 2 lần."
              : "In the actual exam, the entire room listens together on speakers; both Part 1 and Part 2 are played twice."}
          </p>
        </div>
      </section>

      {tadvExamParts.map((part) => {
        const listening = part.skill === "listening"
        const Icon = listening ? Headphones : BookOpen
        return (
          <article key={part.partNumber} className={cn(tadvInfoCardClass, "flex items-start gap-3")}>
            <span
              className={cn(
                "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                listening
                  ? "bg-sky-50 text-sky-500 dark:bg-sky-500/10 dark:text-sky-300"
                  : "bg-violet-50 text-violet-500 dark:bg-violet-500/10 dark:text-violet-300",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-black leading-5">{part.name[lang]}</h2>
              <p className="mt-1 text-[13px] font-semibold leading-5 text-slate-500 dark:text-slate-400">
                {part.questionCount} {vi ? "câu" : "Qs"} · {part.optionsCount}
                {listening ? (vi ? " · Nghe 2 lần" : " · Played twice") : ""}
              </p>
            </div>
          </article>
        )
      })}
    </TadvInfoPage>
  )
}
