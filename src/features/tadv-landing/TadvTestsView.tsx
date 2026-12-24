import { useMemo } from "react"
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileText,
  Lock,
  Play,
  Sparkles,
  Unlock,
} from "lucide-react"
import { tadvPaidExamOptions, tadvPaidPartExamOptions } from "@/data/tadvPaidExams"
import { tadvExamParts } from "@/data/tadvRoadmap"
import type { PracticeHistoryItem } from "@/lib/practiceSession"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { tadvPartImages } from "./tadvImages"
import { tadvCardClass, tadvPageTitleClass } from "./tadvStyles"

export function TadvTestsView({
  lang,
  hasPaidAccess,
  paidPriceLabel,
  sampleCtaLabel,
  paidOwnedCtaLabel,
  history,
  onOpenSample,
  onOpenPaid,
  onOpenDirectPaidSet,
  onOpenPartPractice,
}: {
  lang: Language
  hasPaidAccess: boolean
  paidPriceLabel: string
  sampleCtaLabel: string
  paidOwnedCtaLabel: string
  history: PracticeHistoryItem[]
  onOpenSample: () => void
  onOpenPaid: () => void
  onOpenDirectPaidSet: (optionId: string) => void
  onOpenPartPractice: (partNumber: 1 | 2 | 3 | 4 | 5 | 6) => void
}) {
  // Best score & attempt count per examId from TADV history
  const statsByExamId = useMemo(() => {
    const map = new Map<string, { bestScore: number; attempts: number }>()
    for (const item of history) {
      const prev = map.get(item.examId)
      if (!prev) {
        map.set(item.examId, { bestScore: item.score, attempts: 1 })
      } else {
        map.set(item.examId, {
          bestScore: Math.max(prev.bestScore, item.score),
          attempts: prev.attempts + 1,
        })
      }
    }
    return map
  }, [history])

  const sampleBest = useMemo(() => {
    let best: number | null = null
    let attempts = 0
    for (const item of history) {
      if (item.subjectId === "tieng-anh-dau-vao") {
        attempts += 1
        best = best === null ? item.score : Math.max(best, item.score)
      }
    }
    return { best, attempts }
  }, [history])

  const completedPaidSetsCount = useMemo(
    () => tadvPaidExamOptions.filter((opt) => statsByExamId.has(opt.id)).length,
    [statsByExamId],
  )

  return (
    <div className="dashboard-reveal space-y-6">
      {/* 1. Desktop Page Title (Hidden on mobile <768px since Mobile Header shows "Luyện tập") */}
      <div className="hidden items-end justify-between gap-4 md:flex">
        <div>
          <h1 className={tadvPageTitleClass}>
            {lang === "vi" ? "Kho đề luyện tập" : "Practice Tests"}
          </h1>
          <p className="mt-1 text-[14px] font-medium text-slate-500 dark:text-slate-400">
            {lang === "vi"
              ? "Kho đề chuẩn cấu trúc 6 Part · 50 câu Nghe & Đọc - Với độ khó tương đương với đề thi mẫu mới nhất của Đại học Phenikaa"
              : "Exact 6-Part format · 50 Listening & Reading questions - as hard as the latest Phenikaa University sample exam"}
          </p>
        </div>
        {hasPaidAccess ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF2E8] px-3.5 py-1.5 text-[12px] font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
            <Unlock className="h-3.5 w-3.5" />
            {lang === "vi"
              ? `Đã mở khóa · ${completedPaidSetsCount}/8 đề đã làm`
              : `Unlocked · ${completedPaidSetsCount}/8 done`}
          </span>
        ) : null}
      </div>

      {/* 2. Two Featured Pastel Exam Cards (Matching /tadv Home Aesthetic) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        {/* Card A: Free Sample Exam — QuizPKA Clean White Card */}
        <article className="group relative flex flex-col justify-center overflow-hidden rounded-[20px] border-2 border-[#E5E5E5] bg-white shadow-[0_4px_0_#DCDCDC] transition-transform hover:-translate-y-0.5 dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]">
          <div className="relative p-4 pl-5 sm:p-6 sm:pl-7">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300 sm:h-12 sm:w-12">
                    <Sparkles className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex rounded-full bg-[#E8F7FE] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.06em] text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">
                        {lang === "vi" ? "Miễn phí" : "Free"}
                      </span>
                      {sampleBest.best !== null ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#DCF2E8] px-2.5 py-1 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          {lang === "vi"
                            ? `Cao nhất ${sampleBest.best.toFixed(1)}/10`
                            : `Best ${sampleBest.best.toFixed(1)}/10`}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-black leading-7 tracking-[-0.02em] text-[#100F3E] dark:text-white sm:text-xl">
                  {lang === "vi"
                    ? "Đề thi mẫu Tiếng Anh Đầu Vào của trường"
                    : "Official Phenikaa Sample Exam"}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">
                  {lang === "vi"
                    ? "Làm thử bộ đề mẫu mới nhất của Đại học Phenikaa để biết ngay trình độ hiện tại."
                    : "Try the latest Phenikaa placement sample exam to benchmark your current level."}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#E8F7FE] px-3 py-2 text-xs font-bold text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    50 {lang === "vi" ? "câu hỏi" : "questions"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#E8F7FE] px-3 py-2 text-xs font-bold text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    60 {lang === "vi" ? "phút" : "minutes"}
                  </span>
                </div>
              </div>

              <div className="md:w-44 md:shrink-0">
                <button
                  type="button"
                  onClick={onOpenSample}
                  className="lp-btn lp-btn--primary lp-btn--block min-h-11 md:w-full"
                >
                  <span>{sampleCtaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <p className="mt-2 hidden text-center text-[10px] font-bold text-slate-400 dark:text-slate-400 md:block">
                  {lang === "vi" ? "Thi thử không giới hạn" : "Unlimited free attempts"}
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Card B: 8 Equivalent Practice Sets — QuizPKA Signature Blue Gradient Card */}
        <article className="group relative flex flex-col justify-center overflow-hidden rounded-[20px] bg-gradient-to-br from-[#1CB0F6] via-[#1593d6] to-[#0B5ED7] text-white shadow-[0_4px_0_#0b6cb8] transition-transform hover:-translate-y-0.5 dark:shadow-[0_4px_0_rgba(0,0,0,0.45)]">
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-8 -bottom-10 h-28 w-28 rounded-full bg-white/10" />

          <div className="relative p-4 pl-5 sm:p-6 sm:pl-7">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-white/15 text-white sm:h-12 sm:w-12">
                    {hasPaidAccess ? (
                      <CheckCircle2 className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      <Lock className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.06em] text-white">
                        {hasPaidAccess
                          ? lang === "vi"
                            ? "Đã mở khóa"
                            : "Unlocked"
                          : lang === "vi"
                            ? "Bộ đề thực chiến"
                            : "Practice Bundle"}
                      </span>
                      {completedPaidSetsCount > 0 ? (
                        <span className="inline-flex rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-black text-white">
                          {completedPaidSetsCount}/8 {lang === "vi" ? "đã làm" : "done"}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 hidden text-[11px] font-extrabold uppercase tracking-[0.08em] text-white/80">
                      TADV02
                    </p>
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-black leading-7 tracking-[-0.02em] text-white sm:text-xl">
                  {lang === "vi"
                    ? "8 Bộ đề quiz ôn tập Tiếng Anh đầu vào mới"
                    : "8 Equivalent TADV Practice Sets"}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm font-semibold leading-6 text-white/80">
                  {lang === "vi"
                    ? "Gồm 8 bộ đề ôn tập có độ khó tương đương với đề thi mẫu của trường, mỗi đề có 50 câu Nghe và Đọc giống hệt theo cấu trúc đề thi mẫu của trường. Dùng để ôn tập, tham khảo."
                    : "8 practice sets matching the official Phenikaa placement exam (50 Listening & Reading questions each)."}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-white/15 px-3 py-2 text-xs font-extrabold text-white">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    400 {lang === "vi" ? "câu hỏi" : "questions"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-white/15 px-3 py-2 text-xs font-extrabold text-white">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    60 {lang === "vi" ? "phút" : "minutes"}
                  </span>
                </div>
              </div>

              <div className="md:w-44 md:shrink-0">
                <button
                  type="button"
                  onClick={onOpenPaid}
                  className="lp-btn lp-btn--secondary lp-btn--block min-h-11 shadow-[0_3px_0_rgba(0,0,0,0.25)] md:w-full"
                >
                  <span>{hasPaidAccess ? paidOwnedCtaLabel : paidPriceLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <p className="mt-2 hidden text-center text-[10px] font-bold text-white/75 md:block">
                  {hasPaidAccess
                    ? lang === "vi"
                      ? "Truy cập không giới hạn"
                      : "Unlimited access"
                    : lang === "vi"
                      ? "Mở khóa trọn bộ 8 đề"
                      : "Unlock all 8 sets"}
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* 3. Interactive 8-Set Practice Grid (Locked until 8-set bundle is purchased) */}
      <section className={cn(tadvCardClass, "relative overflow-hidden p-4 sm:p-6")}>
        <div className="mb-4">
          <h2 className="text-[18px] leading-tight text-[#100F3E] dark:text-white sm:text-[20px]">
            {lang === "vi" ? "Chọn nhanh trong 8 Bộ đề" : "Pick from 8 Practice Sets"}
          </h2>
          <p className="mt-0.5 text-[13px] font-medium text-slate-500 dark:text-slate-400">
            {lang === "vi"
              ? "Mỗi đề gồm 50 câu (10 câu Nghe · 40 câu Đọc) bấm giờ 60 phút."
              : "Each set has 50 questions (10 Listening · 40 Reading) timed at 60 mins."}
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden={!hasPaidAccess}
            className={cn(
              "grid grid-cols-2 gap-3 sm:grid-cols-4",
              !hasPaidAccess && "pointer-events-none select-none opacity-45 blur-[2px]",
            )}
          >
            {tadvPaidExamOptions.map((opt, idx) => {
              const setStats = statsByExamId.get(opt.id)
              const done = Boolean(setStats)
              const numLabel = String(idx + 1).padStart(2, "0")

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={!hasPaidAccess}
                  tabIndex={hasPaidAccess ? 0 : -1}
                  onClick={() => onOpenDirectPaidSet(opt.id)}
                  className={cn(
                    "tadv-track-card group flex flex-col justify-between rounded-[15px] border-2 p-3.5 text-left sm:rounded-[16px] sm:p-4",
                    done
                      ? "border-emerald-200 bg-emerald-50/60 shadow-[0_3px_0_#A7F3D0] dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:shadow-[0_3px_0_rgba(0,0,0,0.35)]"
                      : "border-[#E5E5E5] bg-white shadow-[0_3px_0_#DCDCDC] hover:border-[#7DD3FC] dark:border-white/10 dark:bg-slate-800 dark:shadow-[0_3px_0_rgba(0,0,0,0.35)]",
                  )}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="inline-flex h-7 items-center rounded-[10px] bg-[#DDF3FD] px-2 text-[11.5px] font-black text-[#129BDC] dark:bg-sky-500/20 dark:text-sky-300">
                      {lang === "vi" ? `Đề ${numLabel}` : `Set ${numLabel}`}
                    </span>
                    {done && setStats ? (
                      <span className="rounded-full bg-[#DCF2E8] px-2 py-0.5 text-[11px] font-extrabold text-emerald-800 tabular-nums dark:bg-emerald-500/25 dark:text-emerald-200">
                        {setStats.bestScore.toFixed(1)}/10
                      </span>
                    ) : hasPaidAccess ? (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1CB0F6] transition-transform group-hover:translate-x-0.5 dark:bg-white/10">
                        <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                      </span>
                    ) : (
                      <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    )}
                  </div>

                  <div className="mt-3">
                    <p className="text-[14px] font-bold leading-snug text-[#100F3E] dark:text-white">
                      50 {lang === "vi" ? "câu hỏi" : "questions"}
                    </p>
                    <p className="mt-0.5 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                      {done && setStats
                        ? lang === "vi"
                          ? `Đã làm ${setStats.attempts} lần`
                          : `${setStats.attempts} attempt(s)`
                        : lang === "vi"
                          ? "60 phút · Nghe & Đọc"
                          : "60 mins · L & R"}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {!hasPaidAccess ? (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="max-w-[380px] rounded-[16px] border-2 border-[#E5E5E5] bg-white px-5 py-4 text-center shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.45)]">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#E8F7FE] text-[#1CB0F6] dark:bg-sky-500/20">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-2.5 text-[13.5px] font-bold leading-relaxed text-[#100F3E] dark:text-white">
                  {lang === "vi"
                    ? 'Tính năng này sẽ tự mở khóa ngay sau khi bạn mua "8 Bộ đề quiz ôn tập Tiếng Anh đầu vào mới"'
                    : 'This feature unlocks automatically right after you purchase "8 Bộ đề quiz ôn tập Tiếng Anh đầu vào mới"'}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* 4. Practice by Part — Merged across all 8 Paid TADV Sets (Locked until purchased) */}
      <section className={cn(tadvCardClass, "relative overflow-hidden p-4 sm:p-6")}>
        <div className="mb-4">
          <h2 className="text-[18px] leading-tight text-[#100F3E] dark:text-white sm:text-[20px]">
            {lang === "vi" ? "Ôn theo từng Part" : "Practice by Part"}
          </h2>
          <p className="mt-0.5 text-[13px] font-medium text-slate-500 dark:text-slate-400">
            {lang === "vi"
              ? "Gom trọn tất cả câu hỏi của từng Part từ 8 bộ đề để luyện chuyên sâu trong 1 lần."
              : "All questions of each Part merged from all 8 sets into one focused drill."}
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden={!hasPaidAccess}
            className={cn(
              "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
              !hasPaidAccess && "pointer-events-none select-none opacity-45 blur-[2px]",
            )}
          >
            {tadvExamParts.map((part, idx) => {
              const partOpt = tadvPaidPartExamOptions[idx]
              const mergedCount = partOpt?.questionCount ?? part.questionCount * 8
              const partStats = partOpt ? statsByExamId.get(partOpt.id) : undefined
              const done = Boolean(partStats)
              const partNum = part.partNumber as 1 | 2 | 3 | 4 | 5 | 6

              return (
                <button
                  key={part.partNumber}
                  type="button"
                  disabled={!hasPaidAccess}
                  tabIndex={hasPaidAccess ? 0 : -1}
                  onClick={() => onOpenPartPractice(partNum)}
                  className={cn(
                    "tadv-track-card group flex w-full items-center gap-3.5 rounded-[15px] border-2 p-3.5 text-left sm:rounded-[16px]",
                    done
                      ? "border-emerald-200 bg-emerald-50/60 shadow-[0_3px_0_#A7F3D0] dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:shadow-[0_3px_0_rgba(0,0,0,0.35)]"
                      : "border-[#E5E5E5] bg-white shadow-[0_3px_0_#DCDCDC] hover:border-[#7DD3FC] dark:border-white/10 dark:bg-slate-800 dark:shadow-[0_3px_0_rgba(0,0,0,0.35)]",
                  )}
                >
                  <img
                    src={tadvPartImages[idx % tadvPartImages.length]}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-13 w-13 shrink-0 rounded-[14px] object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-[8px] bg-[#DDF3FD] px-2 py-0.5 text-[11px] font-black text-[#129BDC] dark:bg-sky-500/20 dark:text-sky-300">
                        Part {part.partNumber} · {mergedCount} {lang === "vi" ? "câu" : "Qs"}
                      </span>
                      {done && partStats ? (
                        <span className="rounded-full bg-[#DCF2E8] px-2 py-0.5 text-[10.5px] font-extrabold text-emerald-800 tabular-nums dark:bg-emerald-500/25 dark:text-emerald-200">
                          {partStats.bestScore.toFixed(1)}/10
                        </span>
                      ) : hasPaidAccess ? (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#1CB0F6] transition-transform group-hover:translate-x-0.5 dark:bg-white/10">
                          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                        </span>
                      ) : (
                        <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-1.5 line-clamp-2 whitespace-normal text-[14px] font-bold leading-snug text-[#100F3E] dark:text-white">
                      {part.name[lang].replace(/^Part \d+:\s*/i, "")}
                    </p>
                    <p className="mt-0.5 text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
                      {done && partStats
                        ? lang === "vi"
                          ? `Gom 8 đề · Đã làm ${partStats.attempts} lần`
                          : `8 sets merged · ${partStats.attempts} attempt(s)`
                        : lang === "vi"
                          ? `Gom từ 8 bộ đề · ${part.optionsCount}`
                          : `Merged from 8 sets · ${part.optionsCount}`}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {!hasPaidAccess ? (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="max-w-[380px] rounded-[16px] border-2 border-[#E5E5E5] bg-white px-5 py-4 text-center shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.45)]">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#E8F7FE] text-[#1CB0F6] dark:bg-sky-500/20">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-2.5 text-[13.5px] font-bold leading-relaxed text-[#100F3E] dark:text-white">
                  {lang === "vi"
                    ? 'Tính năng này sẽ tự mở khóa ngay sau khi bạn mua "8 Bộ đề quiz ôn tập Tiếng Anh đầu vào mới"'
                    : 'This feature unlocks automatically right after you purchase "8 Bộ đề quiz ôn tập Tiếng Anh đầu vào mới"'}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  )
}
