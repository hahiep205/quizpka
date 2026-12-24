import { useEffect, useMemo, useRef, useState } from "react"
import {
  AlertCircle,
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileCheck2,
  History,
  ListFilter,
  Play,
  RotateCcw,
  Target,
  TrendingDown,
  TrendingUp,
} from "lucide-react"
import type { PracticeHistoryItem } from "@/lib/practiceSession"
import { DashboardStatCard, dashboardStatGridClass } from "@/components/DashboardStatCard"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { tadvCardClass } from "./tadvStyles"

type SourceFilter = "all" | "sample" | "paid" | "byPart" | "hasWrong"
type ModeFilter = "all" | "exam" | "practice" | "hard"
type SortBy = "newest" | "highest" | "lowest"

function formatDuration(seconds: number, lang: Language): string {
  const safe = Math.max(1, Math.round(seconds))
  if (safe < 60) return `${safe}s`
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60)
    const remMins = mins % 60
    return lang === "vi" ? `${hrs}g ${remMins}p` : `${hrs}h ${remMins}m`
  }
  if (secs === 0) return lang === "vi" ? `${mins} phút` : `${mins}m`
  return lang === "vi" ? `${mins}p ${secs}s` : `${mins}m ${secs}s`
}

function formatDateTime(iso: string, lang: Language): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ""
  const datePart = date.toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
  const timePart = date.toLocaleTimeString(lang === "vi" ? "vi-VN" : "en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
  return `${datePart} · ${timePart}`
}

function getModeBadge(mode: string, lang: Language) {
  if (mode === "exam") {
    return {
      label: lang === "vi" ? "Thi thử" : "Mock Exam",
      className:
        "bg-[#EBF7FF] text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300",
    }
  }
  if (mode === "hard") {
    return {
      label: "Practice Hard",
      className:
        "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
    }
  }
  return {
    label: lang === "vi" ? "Luyện tập" : "Practice",
    className:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  }
}

export function TadvHistoryView({
  lang,
  items,
  onGoToTests,
  onOpenSample,
  onRetakeItem,
  onRetryWrongItem,
}: {
  lang: Language
  items: PracticeHistoryItem[]
  onGoToTests: () => void
  onOpenSample: () => void
  onRetakeItem: (item: PracticeHistoryItem) => void
  onRetryWrongItem: (item: PracticeHistoryItem) => void
}) {
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all")
  const [modeFilter, setModeFilter] = useState<ModeFilter>("all")
  const [sortBy, setSortBy] = useState<SortBy>("newest")

  const stats = useMemo(() => {
    const count = items.length
    if (count === 0) {
      return {
        count: 0,
        totalQuestions: 0,
        avgScore: 0,
        bestScore: 0,
        bestAccuracy: 0,
        totalSeconds: 0,
        avgSeconds: 0,
        trendDelta: null as number | null,
      }
    }
    let sumScore = 0
    let bestScore = 0
    let bestAccuracy = 0
    let totalQuestions = 0
    let totalSeconds = 0
    for (const item of items) {
      sumScore += item.score
      if (item.score > bestScore) bestScore = item.score
      if (item.accuracy > bestAccuracy) bestAccuracy = item.accuracy
      totalQuestions += item.total
      totalSeconds += item.durationSeconds
    }
    // items are newest-first: compare latest attempt vs previous attempt
    const trendDelta = count >= 2 ? Number((items[0].score - items[1].score).toFixed(1)) : null
    return {
      count,
      totalQuestions,
      avgScore: sumScore / count,
      bestScore,
      bestAccuracy,
      totalSeconds,
      avgSeconds: Math.round(totalSeconds / count),
      trendDelta,
    }
  }, [items])

  // Last 8 attempts chronologically (oldest -> newest) for trend chart
  const recentTrend = useMemo(() => items.slice(0, 8).reverse(), [items])

  const filteredItems = useMemo(() => {
    const filtered = items.filter((item) => {
      const isPartDrill = item.examId.startsWith("tadv-paid-part-")
      if (sourceFilter === "sample" && item.subjectId !== "tieng-anh-dau-vao") return false
      if (sourceFilter === "paid" && (item.subjectId !== "tadv-traphi" || isPartDrill)) return false
      if (sourceFilter === "byPart" && !isPartDrill) return false
      if (sourceFilter === "hasWrong" && (item.wrongQuestions?.length ?? 0) === 0) return false
      if (modeFilter !== "all" && item.mode !== modeFilter) return false
      return true
    })

    return [...filtered].sort((a, b) => {
      if (sortBy === "highest") return b.score - a.score
      if (sortBy === "lowest") return a.score - b.score
      return Date.parse(b.completedAt) - Date.parse(a.completedAt)
    })
  }, [items, modeFilter, sortBy, sourceFilter])

  const hasActiveFilter = sourceFilter !== "all" || modeFilter !== "all" || sortBy !== "newest"

  /* ========================================================================
     EMPTY STATE: No TADV history yet
     ======================================================================== */
  if (items.length === 0) {
    return (
      <div className="dashboard-reveal space-y-5">
        <ScoreTrendLineChart items={recentTrend} lang={lang} />
        <div className={cn(tadvCardClass, "mx-auto max-w-[600px] p-6 text-center sm:p-9")}>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[12px] bg-[#EBF7FF] text-[#1CB0F6] dark:bg-sky-500/15">
            <History className="h-8 w-8" aria-hidden="true" />
          </div>

          <h1 className="mt-4 text-[21px] leading-tight text-[#100F3E] dark:text-white sm:text-[24px]">
            {lang === "vi" ? "Chưa có lịch sử luyện đề TADV" : "No TADV exam history yet"}
          </h1>
          <p className="mx-auto mt-2 max-w-[440px] text-[13.5px] font-medium leading-6 text-slate-500 dark:text-slate-400">
            {lang === "vi"
              ? "Mỗi lần bạn hoàn thành Đề mẫu hoặc 8 Bộ đề ôn tập, điểm số, thời gian làm bài và danh sách câu sai sẽ tự động lưu lại tại đây."
              : "Every completed Sample or Practice Set will automatically record your score, time spent, and missed questions here."}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2.5 text-left sm:grid-cols-3">
            {[
              {
                icon: BarChart3,
                title: lang === "vi" ? "Biểu đồ tiến bộ" : "Score trend",
                desc: lang === "vi" ? "Theo dõi mức tăng điểm qua từng đề" : "Track growth over time",
              },
              {
                icon: AlertCircle,
                title: lang === "vi" ? "Lưu câu làm sai" : "Missed review",
                desc: lang === "vi" ? "Xem lại & ôn nhanh lỗi hay gặp" : "Review missed questions",
              },
              {
                icon: Clock3,
                title: lang === "vi" ? "Tốc độ làm bài" : "Pacing stats",
                desc: lang === "vi" ? "Kiểm soát thời gian 60 phút" : "Master the 60m clock",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-[12px] bg-[#F6F7FB] p-3.5 dark:bg-white/5"
              >
                <Icon className="h-4 w-4 text-[#1CB0F6]" aria-hidden="true" />
                <p className="mt-2 text-[13px] font-extrabold text-[#100F3E] dark:text-white">
                  {title}
                </p>
                <p className="mt-0.5 text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={onOpenSample}
              className="lp-btn lp-btn--primary lp-btn--sm px-5"
            >
              <span>{lang === "vi" ? "Thi thử Đề mẫu miễn phí" : "Try Free Sample Exam"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onGoToTests}
              className="lp-btn lp-btn--secondary lp-btn--sm px-5"
            >
              <span>{lang === "vi" ? "Mở kho đề luyện tập" : "Open Practice Tests"}</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* ========================================================================
     MAIN HISTORY DASHBOARD
     ======================================================================== */
  return (
    <div className="dashboard-reveal space-y-5">
      {/* 1. 4 Overview KPI Cards (dùng chung thẻ thống kê của dashboard) */}
      <section
        className={dashboardStatGridClass}
        aria-label={lang === "vi" ? "Thống kê luyện đề" : "Practice statistics"}
      >
        <DashboardStatCard
          icon={FileCheck2}
          tone="blue"
          value={`${stats.count}${lang === "vi" ? " lần" : ""}`}
          label={lang === "vi" ? "Tổng lượt làm" : "Attempts"}
          hint={`${stats.totalQuestions} ${lang === "vi" ? "câu đã giải" : "questions solved"}`}
        />
        <DashboardStatCard
          icon={Target}
          tone="green"
          value={`${stats.avgScore.toFixed(1)}/10`}
          label={lang === "vi" ? "Điểm trung bình" : "Avg Score"}
          hint={
            <>
            {stats.trendDelta !== null ? (
              stats.trendDelta > 0 ? (
                <span className="inline-flex items-center gap-0.5 font-bold text-emerald-600 max-sm:text-white dark:text-emerald-400">
                  <TrendingUp className="h-3 w-3" />+{stats.trendDelta}{" "}
                  {lang === "vi" ? "so với lần trước" : "vs last"}
                </span>
              ) : stats.trendDelta < 0 ? (
                <span className="inline-flex items-center gap-0.5 font-bold text-amber-600 max-sm:text-white dark:text-amber-400">
                  <TrendingDown className="h-3 w-3" />
                  {stats.trendDelta} {lang === "vi" ? "so với lần trước" : "vs last"}
                </span>
              ) : (
                <span>{lang === "vi" ? "Ổn định so với lần trước" : "Steady vs last"}</span>
              )
            ) : (
              <span>{lang === "vi" ? "Cần ít nhất 3 điểm để qua môn này" : "You need at least 3 points to pass this course"}</span>
            )}
            </>
          }
        />
        <DashboardStatCard
          icon={Award}
          tone="orange"
          value={`${stats.bestScore.toFixed(1)}/10`}
          label={lang === "vi" ? "Điểm cao nhất" : "Best Score"}
          hint={
            lang === "vi"
              ? `Chính xác cao nhất ${stats.bestAccuracy}%`
              : `Peak accuracy ${stats.bestAccuracy}%`
          }
        />
        <DashboardStatCard
          icon={Clock3}
          tone="violet"
          value={formatDuration(stats.totalSeconds, lang)}
          label={lang === "vi" ? "Thời gian luyện" : "Study Time"}
          hint={
            lang === "vi"
              ? `Trung bình ${formatDuration(stats.avgSeconds, lang)}/đề`
              : `Avg ${formatDuration(stats.avgSeconds, lang)}/test`
          }
        />
      </section>

      <ScoreTrendLineChart items={recentTrend} lang={lang} />

      {/* 4. Refined Filter & Sort Bar */}
      <div className={"flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"}>
        {/* Horizontal-Scrollable Source Filter Chips */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-1 [scrollbar-width:none]"
          role="group"
          aria-label="Lọc lịch sử"
        >
          <span className="mr-0.5 hidden shrink-0 items-center gap-1 text-[11.5px] font-bold text-slate-400 sm:inline-flex">
            <ListFilter className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          {(
            [
              { id: "all", label: lang === "vi" ? `Tất cả (${items.length})` : `All (${items.length})` },
              { id: "sample", label: lang === "vi" ? "Đề mẫu" : "Sample" },
              { id: "paid", label: lang === "vi" ? "8 Bộ đề" : "8 Sets" },
              { id: "byPart", label: lang === "vi" ? "Theo Part" : "By Part" },
              { id: "hasWrong", label: lang === "vi" ? "Có câu sai" : "Missed" },
            ] as const
          ).map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setSourceFilter(chip.id)}
              className={cn(
                "lp-chip shrink-0",
                sourceFilter === chip.id && "is-active",
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Clean Pill Dropdowns for Mode & Sort */}
        <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:items-center">
          <div className="relative">
            <select
              aria-label={lang === "vi" ? "Chế độ làm bài" : "Exam mode"}
              value={modeFilter}
              onChange={(e) => setModeFilter(e.target.value as ModeFilter)}
              className="h-11 w-full appearance-none rounded-[12px] border-2 border-[#E5E5E5] bg-white pl-3 pr-9 text-[13px] font-bold text-[#100F3E] shadow-[0_3px_0_#DCDCDC] outline-none transition focus:border-[#7DD3FC] dark:border-white/10 dark:bg-slate-900 dark:text-white dark:shadow-[0_3px_0_rgba(0,0,0,0.35)]"
            >
              <option value="all">{lang === "vi" ? "Mọi chế độ" : "All modes"}</option>
              <option value="exam">Exam Mode</option>
              <option value="practice">Practice Mode</option>
              <option value="hard">Practice Hard</option>
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            />
          </div>

          <div className="relative">
            <select
              aria-label={lang === "vi" ? "Sắp xếp" : "Sort order"}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="h-11 w-full appearance-none rounded-[12px] border-2 border-[#E5E5E5] bg-white pl-3 pr-9 text-[13px] font-bold text-[#100F3E] shadow-[0_3px_0_#DCDCDC] outline-none transition focus:border-[#7DD3FC] dark:border-white/10 dark:bg-slate-900 dark:text-white dark:shadow-[0_3px_0_rgba(0,0,0,0.35)]"
            >
              <option value="newest">{lang === "vi" ? "Mới nhất" : "Newest"}</option>
              <option value="highest">{lang === "vi" ? "Điểm cao nhất" : "Highest"}</option>
              <option value="lowest">{lang === "vi" ? "Điểm thấp nhất" : "Lowest"}</option>
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* 5. Clean Tactile Attempt Cards (Quizpka Design System) */}
      {filteredItems.length === 0 ? (
        <div className="rounded-[20px] border-2 border-[#E5E5E5] bg-white p-8 text-center shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]">
          <p className="text-[15px] font-bold text-[#100F3E] dark:text-white">
            {lang === "vi"
              ? "Không có lượt làm bài nào khớp với bộ lọc hiện tại."
              : "No attempts match your current filters."}
          </p>
          {hasActiveFilter ? (
            <button
              type="button"
              onClick={() => {
                setSourceFilter("all")
                setModeFilter("all")
                setSortBy("newest")
              }}
              className="lp-btn lp-btn--secondary lp-btn--sm mt-3.5"
            >
              {lang === "vi" ? "Xóa bộ lọc" : "Reset filters"}
            </button>
          ) : null}
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredItems.map((item) => {
            const wrongCount = (item.wrongQuestions ?? []).length
            const modeBadge = getModeBadge(item.mode, lang)
            const canRetryWrong = wrongCount > 0 && item.subjectId !== "tieng-anh-dau-vao"
            const ringColor = getDotHex(item.score)
            const ringRadius = 24
            const ringCircumference = 2 * Math.PI * ringRadius
            const ringProgress = Math.max(0.03, Math.min(1, item.score / 10))
            const ringOffset = ringCircumference * (1 - ringProgress)

            return (
              <article
                key={item.id}
                className="group rounded-[16px] border-2 border-[#E5E5E5] bg-white p-4 shadow-[0_4px_0_#DCDCDC] transition-all hover:-translate-y-0.5 hover:border-[#B3E5FC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)] dark:hover:border-sky-400/35 sm:p-5"
              >
                <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between md:gap-5">
                  {/* Left + Center: Score Ring + Info */}
                  <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:items-center sm:gap-4">
                    {/* Circular Score Ring */}
                    <div
                      className="relative flex h-[60px] w-[60px] shrink-0 items-center justify-center"
                      aria-label={`${item.score.toFixed(1)}/10`}
                    >
                      <svg
                        viewBox="0 0 58 58"
                        className="h-full w-full -rotate-90"
                        aria-hidden="true"
                      >
                        <circle
                          cx="29"
                          cy="29"
                          r={ringRadius}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4.5"
                          className="text-slate-100 dark:text-white/10"
                        />
                        <circle
                          cx="29"
                          cy="29"
                          r={ringRadius}
                          fill="none"
                          stroke={ringColor}
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringOffset}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
                        <span className="text-[16px] font-black leading-none text-[#100F3E] dark:text-white">
                          {item.score.toFixed(1)}
                        </span>
                        <span className="mt-0.5 text-[9.5px] font-bold leading-none text-slate-400">
                          /10
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold",
                            modeBadge.className,
                          )}
                        >
                          {modeBadge.label}
                        </span>
                        {item.retryNumber ? (
                          <span className="inline-flex items-center rounded-full bg-violet-50 px-2 py-0.5 text-[10.5px] font-extrabold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                            {lang === "vi" ? `Ôn lỗi #${item.retryNumber}` : `Retry #${item.retryNumber}`}
                          </span>
                        ) : null}
                        <span className="text-[11.5px] font-semibold text-slate-400 tabular-nums">
                          {formatDateTime(item.completedAt, lang)}
                        </span>
                      </div>

                      <h3 className="mt-1.5 line-clamp-2 text-[14.5px] font-black leading-snug tracking-[-0.015em] text-[#100F3E] dark:text-white sm:text-[15.5px]">
                        {item.title}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px] font-bold text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1 rounded-[10px] bg-[#F6F7FB] px-2 py-0.5 dark:bg-white/[0.06]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                          <span className="tabular-nums">
                            <strong className="font-extrabold text-[#100F3E] dark:text-white">
                              {item.correct}/{item.total}
                            </strong>{" "}
                            ({item.accuracy}%)
                          </span>
                        </span>

                        <span className="inline-flex items-center gap-1 rounded-[10px] bg-[#F6F7FB] px-2 py-0.5 tabular-nums dark:bg-white/[0.06]">
                          <Clock3 className="h-3.5 w-3.5 text-[#1CB0F6]" aria-hidden="true" />
                          <span>{formatDuration(item.durationSeconds, lang)}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Action Buttons */}
                  <div className="flex items-center gap-2 border-t border-slate-100 pt-3 dark:border-white/[0.08] md:shrink-0 md:border-t-0 md:pt-0">
                    {canRetryWrong ? (
                      <button
                        type="button"
                        onClick={() => onRetryWrongItem(item)}
                        className="lp-btn lp-btn--secondary lp-btn--sm flex-1 justify-center px-3 text-[12px] md:flex-none"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {lang === "vi" ? `Ôn ${wrongCount} câu sai` : `Retry ${wrongCount}`}
                        </span>
                      </button>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => onRetakeItem(item)}
                      className="lp-btn lp-btn--primary lp-btn--sm flex-1 justify-center px-4 text-[12px] md:flex-none"
                    >
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                      <span>{lang === "vi" ? "Làm lại" : "Retake"}</span>
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

function getDotHex(score: number): string {
  if (score >= 8) return "#10B981"
  if (score >= 6.5) return "#1CB0F6"
  return "#F59E0B"
}

function buildSmoothLinePath(points: Array<{ x: number; y: number }>): string {
  if (points.length === 0) return ""
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const midX = (p0.x + p1.x) / 2
    d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`
  }
  return d
}

function ScoreTrendLineChart({
  items,
  lang,
}: {
  items: PracticeHistoryItem[]
  lang: Language
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  const chartRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(320)
  useEffect(() => {
    const chart = chartRef.current
    if (!chart || typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width) setWidth(Math.round(entry.contentRect.width))
    })
    observer.observe(chart)
    return () => observer.disconnect()
  }, [])

  const height = width < 480 ? 180 : 216
  const padLeft = 28
  const padRight = 16
  const padTop = 26
  const padBottom = 28
  const plotW = width - padLeft - padRight
  const plotH = height - padTop - padBottom

  const toY = (score: number) => {
    const clamped = Math.max(0, Math.min(10, score))
    return padTop + plotH - (clamped / 10) * plotH
  }

  const points = items.map((entry, idx) => {
    const x =
      items.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (items.length - 1)) * plotW
    const y = toY(entry.score)
    return { x, y, entry, idx }
  })

  const linePath = buildSmoothLinePath(points)
  const baselineY = padTop + plotH
  const areaPath =
    points.length >= 2
      ? `${linePath} L ${points[points.length - 1].x} ${baselineY} L ${points[0].x} ${baselineY} Z`
      : ""

  const goalY = toY(3)
  const activePoint = points[activeIdx ?? points.length - 1] ?? points[points.length - 1]
  const vi = lang === "vi"

  return (
    <section className={cn(tadvCardClass, "min-w-0 p-3.5 sm:p-5")}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="rounded-xl bg-sky-50 p-2 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300">
            <TrendingUp className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base font-black leading-tight text-[#100F3E] dark:text-white">
              {vi ? "Xu hướng điểm số" : "Score trend"}
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {items.length} {vi ? (items.length ? "lần làm gần nhất" : "lượt làm bài") : items.length === 1 ? "attempt" : "attempts"}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
          <span className="w-5 border-t-2 border-dashed border-emerald-500" />
          {vi ? "Qua môn" : "Pass"} ≥ 3.0
        </span>
      </div>

      <div ref={chartRef} className="mt-2 w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="group"
          aria-label={
            lang === "vi"
              ? `Biểu đồ đường điểm số ${items.length} lần làm gần nhất`
              : `Score line chart for last ${items.length} attempts`
          }
          height={height}
          className="block w-full overflow-visible"
        >
          <defs>
            <linearGradient id="tadv-line-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1CB0F6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#1CB0F6" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines (0, 5, 10) */}
          {[0, 5, 10].map((tick) => {
            const y = toY(tick)
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-slate-200/80 dark:text-white/10"
                />
                <text
                  x={padLeft - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-slate-400 text-[11px] font-bold tabular-nums"
                >
                  {tick}
                </text>
              </g>
            )
          })}

          {/* Passing score */}
          <line
            x1={padLeft}
            y1={goalY}
            x2={width - padRight}
            y2={goalY}
            stroke="#10B981"
            strokeOpacity="0.55"
            strokeWidth="1.25"
            strokeDasharray="5 5"
          />
          {/* Soft Area Gradient Under Curve */}
          {areaPath ? <path d={areaPath} fill="url(#tadv-line-area-grad)" /> : null}

          {/* Smooth QuizPKA Blue Trend Line */}
          <path
            d={linePath}
            fill="none"
            stroke="#1CB0F6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive Data Points + Score Labels + X-axis (#1..#N) */}
          {points.map((pt) => {
            const isSelected = activePoint.idx === pt.idx
            const dotColor = getDotHex(pt.entry.score)
            const labelY = Math.abs(pt.y - 14 - goalY) < 9 ? pt.y + 21 : pt.y - 12

            return (
              <g
                key={pt.entry.id}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`#${pt.idx + 1} · ${pt.entry.title} · ${pt.entry.score.toFixed(1)}/10`}
                onFocus={() => setActiveIdx(pt.idx)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActiveIdx(pt.idx)
                }}
                onClick={() => setActiveIdx(pt.idx)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    setActiveIdx(pt.idx)
                  }
                }}
              >
                <title>
                  {`${pt.entry.title} — ${pt.entry.score.toFixed(1)}/10 (${pt.entry.accuracy}%)`}
                </title>

                {/* Invisible larger hit target for easy touch on mobile */}
                <rect x={pt.x - Math.min(22, plotW / 2 / Math.max(1, points.length - 1))} y={0} width={Math.min(44, plotW / Math.max(1, points.length - 1))} height={height} fill="transparent" />

                {/* Active halo */}
                {isSelected ? (
                  <circle cx={pt.x} cy={pt.y} r={10} fill={dotColor} fillOpacity="0.2" />
                ) : null}

                {/* Visible crisp dot */}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? 6 : 4.8}
                  fill={dotColor}
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                />

                {/* Score label above (or below if near top) */}
                <text
                  x={pt.x}
                  y={labelY}
                  textAnchor="middle"
                  className="fill-[#100F3E] text-[12px] font-extrabold tabular-nums dark:fill-slate-200"
                >
                  {pt.entry.score.toFixed(1)}
                </text>

                {/* X-axis attempt label */}
                <text
                  x={pt.x}
                  y={height - 6}
                  textAnchor="middle"
                  className={cn(
                    "text-[10px] font-bold tabular-nums",
                    isSelected ? "fill-[#129BDC] dark:fill-sky-300" : "fill-slate-400",
                  )}
                >
                  #{pt.idx + 1}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      {activePoint ? (
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-white/5">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-sky-700 dark:text-sky-300">
              {vi ? "Lần làm" : "Attempt"} #{activePoint.idx + 1}
              {activePoint.idx === points.length - 1 && (vi ? " · Mới nhất" : " · Latest")}
            </p>
            <p className="mt-0.5 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-[#100F3E] sm:min-h-0 sm:line-clamp-1 dark:text-white">
              {activePoint.entry.title}
            </p>
          </div>
          <div className="shrink-0 text-right tabular-nums">
            <p className="text-lg font-black text-[#100F3E] dark:text-white">
              {activePoint.entry.score.toFixed(1)}<span className="text-xs text-slate-500 dark:text-slate-400">/10</span>
            </p>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{activePoint.entry.accuracy}%</p>
          </div>
        </div>
      ) : (
        <p className="rounded-xl bg-slate-50 p-3 text-center text-sm font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-300">
          {vi ? "Điểm sẽ xuất hiện sau lần làm bài đầu tiên." : "Your score will appear after your first attempt."}
        </p>
      )}
    </section>
  )
}
