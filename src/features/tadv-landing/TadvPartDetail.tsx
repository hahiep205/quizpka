import { useEffect, useState } from "react"
import { ArrowRight, BookOpen, CheckCircle2, FlaskConical } from "lucide-react"
import { cn } from "@/lib/utils"
import type { TadvRoadmapStage } from "@/data/tadvRoadmap"
import { getTadvSampleWalkthroughByPart } from "@/data/tadvSampleWalkthrough"
import { tadvStageLessons } from "@/data/tadvStageLessons"
import { TADV_THEORY_TOPICS } from "@/data/tadvTheoryHandbook"
import type { Language } from "@/shared/types/app"
import type { TadvCopy } from "./tadvCopy"
import { TadvSampleWalkthrough } from "./TadvSampleWalkthrough"
import { TadvStagePracticeRunner, type DifficultyTier } from "./TadvStagePracticeRunner"
import { tadvBannerClass, tadvCardClass } from "./tadvStyles"

type LessonTab = "theory" | "practice"

export function TadvPartDetail({
  stage,
  lang,
  t,
  onPractice,
  completed,
  onToggleComplete,
  onEarnStars,
  initialTab = "theory",
  difficulty = 2,
  onChangeDifficulty,
  hasNextStage = false,
  onNextStage,
  onOpenTheoryTopic,
}: {
  stage: TadvRoadmapStage
  lang: Language
  t: TadvCopy
  onPractice: (target: "sample" | "paid") => void
  completed?: boolean
  onToggleComplete?: () => void
  onEarnStars?: (minStars: number) => void
  initialTab?: LessonTab
  difficulty?: DifficultyTier
  onChangeDifficulty?: (next: DifficultyTier) => void
  hasNextStage?: boolean
  onNextStage?: () => void
  onOpenTheoryTopic?: (topicId: string) => void
}) {
  const [tab, setTab] = useState<LessonTab>(initialTab)
  const [localDifficulty, setLocalDifficulty] = useState<DifficultyTier>(difficulty)
  const lesson = tadvStageLessons[stage.id]
  // stage-2 … stage-7 tương ứng Part 1 … Part 6
  const samplePartNumber = stage.stageNumber - 1
  const sampleItems = getTadvSampleWalkthroughByPart(samplePartNumber)

  const studyTopics = (stage.studyFirst ?? []).flatMap(
    (id) => TADV_THEORY_TOPICS.find((topic) => topic.id === id) ?? [],
  )

  const activeDifficulty = onChangeDifficulty ? difficulty : localDifficulty
  const setDifficulty = (next: DifficultyTier) => {
    if (onChangeDifficulty) onChangeDifficulty(next)
    else setLocalDifficulty(next)
  }

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab, stage.id])

  const ruleText =
    activeDifficulty === 1
      ? lang === "vi"
        ? "Mức Dễ · Có gợi ý · Không giới hạn giờ · Đúng ≥ 67% là đạt"
        : "Easy · Hints ON · Untimed · ≥ 67% to pass"
      : activeDifficulty === 2
        ? lang === "vi"
          ? "Mức Vừa · 35 giây/câu · Đúng ≥ 67% là đạt"
          : "Medium · 35s/question · ≥ 67% to pass"
        : lang === "vi"
          ? "Mức Khó · 25 giây/câu · Phải đúng 100% mới đạt"
          : "Hard · 25s/question · 100% to pass"

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Subtle 2-Tab Switcher (Lý thuyết | Bài kiểm tra) */}
      {lesson ? (
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <button
            type="button"
            onClick={() => setTab("theory")}
            className={cn(
              "lp-chip flex-1 gap-2 sm:flex-none",
              tab === "theory" && "is-active",
            )}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>{lang === "vi" ? "Lý thuyết" : "Theory"}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("practice")}
            className={cn(
              "lp-chip flex-1 gap-2 sm:flex-none",
              tab === "practice" && "is-active",
            )}
          >
            <FlaskConical className="h-4 w-4 shrink-0" />
            <span>
              {lang === "vi"
                ? `Bài tập (${lesson.practiceExamples.length} câu)`
                : `Practice (${lesson.practiceExamples.length})`}
            </span>
          </button>
        </div>
      ) : null}

      {/* ====================================================================
          TAB 1: FORUMFLASH-IDENTICAL EDITORIAL THEORY VIEW (Airy, 1px borders, Cal Sans)
         ==================================================================== */}
      {tab === "theory" ? (
        <div className="space-y-7 sm:space-y-8">
          {/* 1. Mục tiêu của Part */}
          <div className={cn(tadvCardClass, "p-5 sm:p-7")}>
            <p className="text-[13px] font-bold text-slate-400">{t.roadmap.goalLabel}</p>
            <p className="mt-2.5 text-[15px] font-medium leading-[1.75] text-[#100F3E] dark:text-slate-100 sm:text-[16px]">
              {lesson?.summary[lang] ?? stage.goal[lang]}
            </p>
          </div>

          {/* Bài Lý thuyết nên học trước khi làm Part này */}
          {onOpenTheoryTopic && studyTopics.length > 0 ? (
            <section className={cn(tadvCardClass, "p-5 sm:p-7")}>
              <h2 className="text-[20px] font-black text-[#100F3E] dark:text-white">
                {lang === "vi" ? "Học trước" : "Study first"}
              </h2>
              <p className="mt-1 text-[13.5px] font-medium leading-6 text-slate-600 dark:text-slate-300">
                {lang === "vi"
                  ? "Học lần lượt từ trái sang phải. Ít thời gian thì học các bài đầu trước."
                  : "Go in order. Short of time? Start with the first ones."}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {studyTopics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => onOpenTheoryTopic(topic.id)}
                    className="lp-chip gap-1.5"
                  >
                    <span>{topic.shortTitle}</span>
                  </button>
                ))}
              </div>
            </section>
          ) : null}

          {/* 2. VÍ DỤ MỞ ĐẦU (.pilot-example-hero — Warm Amber Editorial Callout) */}
          {lesson?.openingExample ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 rounded-[16px] border-2 border-amber-200 bg-amber-50 p-5 dark:border-amber-500/25 dark:bg-amber-500/10 sm:rounded-[20px] sm:p-7 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-6">
                <div className="border-b border-amber-200 dark:border-amber-500/25 pb-3.5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-5">
                  <p className="text-[13px] font-bold text-amber-700 dark:text-amber-300">
                    {lang === "vi" ? "Ví dụ mở đầu" : "Opening Example"}
                  </p>
                  <p className="mt-1.5 text-[14px] font-bold leading-5 text-[#100F3E] dark:text-amber-50">
                    {lesson.openingExample.label[lang]}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-[clamp(20px,2.5vw,30px)] font-black leading-[1.2] tracking-[-0.03em] text-[#100F3E] dark:text-white">
                    {lesson.openingExample.sentence}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <span className="rounded-[10px] border-2 border-[#BAE6FD] bg-[#E8F7FE] px-2.5 py-1 text-[12px] font-bold text-[#0E7490] dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200">
                      {lesson.openingExample.highlight}
                    </span>
                    <span className="text-[13.5px] font-medium leading-6 text-slate-700 dark:text-amber-100/90">
                      {lesson.openingExample.takeaway[lang]}
                    </span>
                  </div>
                </div>
              </div>

              {/* 3 Editorial Outcome Strips (.pilot-outcomes — border-top only, zero boxes!) */}
              {stage.keyTopics.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-3">
                  {stage.keyTopics.slice(0, 3).map((topic, idx) => (
                    <div
                      key={idx}
                      className="border-t-2 border-[#1CB0F6] pt-3 text-[14px] font-bold leading-6 text-[#100F3E] dark:text-slate-100"
                    >
                      {topic[lang]}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          {/* 3. CHAPTER: CẤU TRÚC & TRÌNH TỰ (.pilot-chapter + 2-Col .pilot-structure-grid) */}
          {lesson ? (
            <section className="border-t border-slate-200/90 pt-7 dark:border-white/10 sm:pt-9">
              <h2 className="text-[clamp(23px,2.4vw,30px)] font-black leading-[1.15] text-[#100F3E] dark:text-white">
                {lang === "vi" ? "Công thức & Trình tự làm bài" : "Formulas & Step-by-Step Method"}
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8">
                {/* Left: Công thức cốt lõi (.pilot-form-list) */}
                <div>
                  <div className="mb-4">
                    <p className="text-[12.5px] font-bold text-slate-400">
                      {lang === "vi" ? "Mẫu câu & Quy tắc" : "Patterns & Rules"}
                    </p>
                    <h3 className="text-[20px] font-black text-[#100F3E] dark:text-white">
                      {lang === "vi" ? "Công thức cần nhớ" : "Core Formulas"}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {lesson.formulas.map((f, idx) => (
                      <div
                        key={idx}
                        className={cn(tadvCardClass, "p-4 sm:p-5")}
                      >
                        <p className="text-[13px] font-bold text-[#129BDC] dark:text-sky-300">
                          {f.title[lang]}
                        </p>
                        <p className="mt-2 whitespace-pre-line rounded-[12px] border-2 border-[#BAE6FD] bg-[#E8F7FE]/80 px-3.5 py-2.5 text-[13px] font-bold leading-5 text-[#0E7490] dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200">
                          {f.formula}
                        </p>
                        <blockquote className="mt-2.5 whitespace-pre-line rounded-[12px] bg-amber-50 px-3.5 py-2.5 text-[13.5px] font-semibold leading-6 text-[#100F3E] dark:bg-amber-500/10 dark:text-amber-50">
                          {f.example}
                        </blockquote>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Trình tự làm bài 01-03 (.pilot-timeline) */}
                <div>
                  <div className="mb-4">
                    <p className="text-[12.5px] font-bold text-slate-400">
                      {lang === "vi" ? "Quy trình phòng thi" : "Exam Workflow"}
                    </p>
                    <h3 className="text-[20px] font-black text-[#100F3E] dark:text-white">
                      {t.roadmap.stepsLabel}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {stage.steps.map((step, i) => (
                      <div
                        key={i}
                        className="grid grid-cols-[28px_18px_minmax(0,1fr)] items-stretch gap-2.5 sm:gap-3"
                      >
                        <span className="pt-4 text-[13px] font-black text-[#129BDC] dark:text-sky-300">
                          {`0${i + 1}`}
                        </span>
                        <div className="relative flex flex-col items-center">
                          <span className="mt-[18px] h-3 w-3 shrink-0 rounded-full bg-[#1CB0F6] ring-4 ring-[#E8F7FE] dark:ring-sky-500/20" />
                          {i < stage.steps.length - 1 ? (
                            <span className="mt-1 w-0.5 flex-1 bg-slate-200 dark:bg-white/10" />
                          ) : null}
                        </div>
                        <div className={cn(tadvCardClass, "p-4 text-[14.5px] font-medium leading-[1.65] text-[#100F3E] dark:text-slate-100 sm:p-5")}>
                          {step[lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          {/* 4. CHAPTER: BẢNG TRA CỨU & ĐỐI CHIẾU */}
          {lesson ? (
            <section className="border-t border-slate-200/90 pt-7 dark:border-white/10 sm:pt-9">
              <h2 className="text-[clamp(23px,2.4vw,30px)] font-black leading-[1.15] text-[#100F3E] dark:text-white">
                {lesson.table.title[lang]}
              </h2>

              <div className={cn(tadvCardClass, "mt-5 overflow-hidden")}>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[500px] border-collapse text-left text-[14px]">
                    <thead>
                      <tr className="border-b border-slate-200/80 bg-[#F0F9FF] text-[12px] font-bold text-[#129BDC] dark:border-white/10 dark:bg-sky-500/10 dark:text-sky-300">
                        {lesson.table.headers.map((h, i) => (
                          <th key={i} className="px-4 py-3.5">
                            {h[lang]}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                      {lesson.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="odd:bg-white even:bg-slate-50/40 dark:odd:bg-slate-900 dark:even:bg-white/[0.02]"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={cn(
                                "px-4 py-3.5 leading-6",
                                cIdx === 0
                                  ? "font-bold text-[#100F3E] dark:text-white"
                                  : "font-medium text-slate-600 dark:text-slate-300",
                              )}
                            >
                              {cell[lang]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          ) : null}

          {/* CHAPTER: GIẢI LẠI TỪNG CÂU CỦA ĐỀ MẪU */}
          {sampleItems.length > 0 ? (
            <section className="border-t border-slate-200/90 pt-7 dark:border-white/10 sm:pt-9">
              <h2 className="text-[clamp(23px,2.4vw,30px)] font-black leading-[1.15] text-[#100F3E] dark:text-white">
                {lang === "vi"
                  ? `Giải lại ${sampleItems.length} câu Part ${samplePartNumber} của đề mẫu`
                  : `The ${sampleItems.length} Part ${samplePartNumber} questions, explained`}
              </h2>
              <p className="mb-4 mt-2 text-[14.5px] leading-6 text-slate-600 dark:text-slate-300">
                {lang === "vi"
                  ? "Bấm vào từng câu để xem dịch nghĩa, chỗ cần nhìn và vì sao các đáp án khác sai."
                  : "Open a question to see its meaning, the clue and why the other choices are wrong (in Vietnamese)."}
              </p>
              <TadvSampleWalkthrough
                key={stage.id}
                items={sampleItems}
                lang={lang}
                onOpenTopic={onOpenTheoryTopic}
              />
            </section>
          ) : null}

          {/* 5. CHAPTER: ĐỐI CHIẾU & TỰ SỬA (.pilot-error-list — Chưa đúng vs Đã sửa) */}
          <section className="border-t border-slate-200/90 pt-7 dark:border-white/10 sm:pt-9">
            <h2 className="text-[clamp(23px,2.4vw,30px)] font-black leading-[1.15] text-[#100F3E] dark:text-white">
              {lang === "vi" ? "Đối chiếu & Tự sửa lỗi thường gặp" : "Common Traps & Fixes"}
            </h2>

            <div className="mt-5 space-y-3.5">
              {stage.traps.map((item, i) => (
                <div
                  key={i}
                  className={cn(tadvCardClass, "grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5")}
                >
                  {/* Chưa đúng (soft coral tint) */}
                  <div className="rounded-[12px] bg-rose-50/90 p-3.5 dark:bg-rose-500/12">
                    <p className="text-[12px] font-bold text-rose-600 dark:text-rose-300">
                      {lang === "vi" ? "Chưa đúng / Dễ sập bẫy" : "Common Trap"}
                    </p>
                    <p className="mt-1.5 text-[14px] font-medium leading-6 text-slate-700 dark:text-rose-100">
                      {item.trap[lang]}
                    </p>
                  </div>

                  {/* Đã sửa (soft sky/emerald tint) */}
                  <div className="rounded-[12px] bg-emerald-50/90 p-3.5 dark:bg-emerald-500/12">
                    <p className="text-[12px] font-bold text-emerald-700 dark:text-emerald-300">
                      {lang === "vi" ? "Cách xử lý đúng" : "Correct Fix"}
                    </p>
                    <p className="mt-1.5 text-[14px] font-bold leading-6 text-[#100F3E] dark:text-emerald-50">
                      {item.fix[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6. FULL-WIDTH QUIZPKA BLUE CHECKLIST (.pilot-checklist — 220px / 1fr) */}
          {lesson?.quickChecklist?.length ? (
            <section className={cn(tadvBannerClass, "grid grid-cols-1 gap-4 p-5 sm:p-7 md:grid-cols-[220px_minmax(0,1fr)] md:items-center md:gap-6")}>
              <div>
                <p className="text-[12px] font-bold text-[#E0F7FF]">
                  {lang === "vi" ? "Tự kiểm tra" : "Self-check"}
                </p>
                <h3 className="mt-1 text-[21px] font-black leading-snug text-white">
                  {lang === "vi" ? "Trước khi làm bài tập" : "Before the practice test"}
                </h3>
              </div>
              <ul className="space-y-2.5 border-t border-white/25 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                {lesson.quickChecklist.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[14.5px] font-medium leading-6 text-white"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FEF08A]" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* 7. CENTERED FORUMFLASH-STYLE TRANSITION CTA (.study-navigation) */}
          {lesson ? (
            <div className="flex flex-col items-center gap-3.5 border-t border-slate-200/90 pt-7 text-center dark:border-white/10">
              <div className="inline-flex items-center gap-1 rounded-full border-2 border-[#E5E5E5] bg-white p-1 dark:border-white/10 dark:bg-slate-900">
                {([1, 2, 3] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setDifficulty(tier)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-[12px] font-bold transition",
                      activeDifficulty === tier
                        ? "bg-[#1CB0F6] text-white"
                        : "text-slate-500 hover:text-[#100F3E] dark:text-slate-300",
                    )}
                  >
                    {tier === 1
                      ? lang === "vi"
                        ? "Dễ"
                        : "Easy"
                      : tier === 2
                        ? lang === "vi"
                          ? "Vừa"
                          : "Med"
                        : lang === "vi"
                          ? "Khó"
                          : "Hard"}
                  </button>
                ))}
              </div>

              <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-300">
                {ruleText}
              </p>

              <div className="flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    onEarnStars?.(1)
                    setTab("practice")
                  }}
                  className="lp-btn lp-btn--primary w-full px-7 sm:w-auto"
                >
                  {lang === "vi" ? "Sang Ví dụ thực hành" : "Continue to Practice"}
                  <ArrowRight className="h-4 w-4" />
                </button>

                {onToggleComplete ? (
                  <button
                    type="button"
                    onClick={onToggleComplete}
                    className={cn(
                      "lp-btn w-full sm:w-auto",
                      completed
                        ? "border-2 border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : "lp-btn--secondary",
                    )}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {completed ? t.roadmap.markedDone : t.roadmap.markDone}
                  </button>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* ====================================================================
          TAB 2: FORUMFLASH-GRADE 3-TIER INTERACTIVE PRACTICE RUNNER
         ==================================================================== */}
      {tab === "practice" && lesson ? (
        <div className="space-y-6">
          <TadvStagePracticeRunner
            stage={stage}
            difficulty={activeDifficulty}
            examples={lesson.practiceExamples}
            lang={lang}
            hasNextStage={hasNextStage}
            onBackToTheory={() => setTab("theory")}
            onCompleteResult={(earnedStars, passedHard) => {
              onEarnStars?.(earnedStars)
              if (passedHard && !completed) {
                onToggleComplete?.()
              }
            }}
            onChangeDifficulty={(next) => setDifficulty(next)}
            onNextStage={onNextStage}
            onPracticeRealExam={() => onPractice(stage.practiceTarget)}
          />

          {onToggleComplete ? (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-white/10">
              <p className="text-[12.5px] font-semibold text-slate-500 dark:text-slate-400">
                {stage.practiceHint[lang]}
              </p>
              <button
                type="button"
                onClick={onToggleComplete}
                className={cn(
                  "lp-btn lp-btn--sm",
                  completed
                    ? "border-2 border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300"
                    : "lp-btn--secondary",
                )}
              >
                <CheckCircle2 className="h-4 w-4" />
                {completed ? t.roadmap.markedDone : t.roadmap.markDone}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
