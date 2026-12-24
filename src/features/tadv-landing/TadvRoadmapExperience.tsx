import { useMemo, useState } from "react"
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  FlaskConical,
} from "lucide-react"
import { tadvExamParts, tadvRoadmapStages, type TadvRoadmapStage } from "@/data/tadvRoadmap"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import type { TadvCopy } from "./tadvCopy"
import { TadvMobileDrawer } from "./TadvMobileDrawer"
import { TadvPartBankRunner } from "./TadvPartBankRunner"
import { TadvPartDetail } from "./TadvPartDetail"
import { tadvImages, tadvPartImages } from "./tadvImages"
import { tadvBannerClass, tadvCardClass, tadvPageTitleClass, tadvTintClass } from "./tadvStyles"

type PartStepKey = "sample" | "theory" | "practice1" | "practice2"

type RoadmapPartItem = {
  partNumber: number
  stageId: string
  image: string
  stage: TadvRoadmapStage
  partMeta: (typeof tadvExamParts)[number]
}

/** Maps the 6 Parts of the Sample Exam to their synced Roadmap theory stages (stage-2 .. stage-7). */
const SIX_PART_ROADMAP: RoadmapPartItem[] = tadvExamParts.map((partMeta, idx) => {
  const stageId = `stage-${partMeta.partNumber + 1}`
  const stage =
    tadvRoadmapStages.find((s) => s.id === stageId) ??
    tadvRoadmapStages[Math.min(idx + 1, tadvRoadmapStages.length - 1)]
  return {
    partNumber: partMeta.partNumber,
    stageId,
    image: tadvPartImages[idx % tadvPartImages.length],
    stage,
    partMeta,
  }
})

/** Mở thẳng một Part khi vào bằng liên kết /tadv/roadmap?part=1…6 */
function readPartFromUrl(): number | null {
  if (typeof window === "undefined") return null
  const requested = Number(new URLSearchParams(window.location.search).get("part"))
  return SIX_PART_ROADMAP.some((p) => p.partNumber === requested) ? requested : null
}

/** Giữ URL khớp với màn hình để tải lại trang không nhảy sang Part khác. */
function writePartToUrl(partNumber: number | null) {
  if (typeof window === "undefined") return
  const url = new URL(window.location.href)
  if (partNumber === null) url.searchParams.delete("part")
  else url.searchParams.set("part", String(partNumber))
  window.history.replaceState(window.history.state, "", url)
}

export function TadvRoadmapExperience({
  lang,
  t,
  zenMode = false,
  completedStages,
  onToggleComplete,
  onEarnStars,
  onPractice,
  stageStars,
  onOpenTheoryTopic,
  menuOpen = false,
  onCloseMenu,
}: {
  lang: Language
  t: TadvCopy
  zenMode?: boolean
  completedStages: string[]
  onToggleComplete?: (stageId: string) => void
  onEarnStars?: (stageId: string, minStars: number) => void
  onPractice: (target: "sample" | "paid") => void
  stageStars: Record<string, number>
  onOpenTheoryTopic?: (topicId: string) => void
  menuOpen?: boolean
  onCloseMenu?: () => void
}) {
  const [activePartNumber, setActivePartNumber] = useState<number | null>(readPartFromUrl)
  const [activeStep, setActiveStep] = useState<PartStepKey>("sample")
  const [doneStepsByPart, setDoneStepsByPart] = useState<Record<number, PartStepKey[]>>({})

  const completedPartsCount = useMemo(
    () => SIX_PART_ROADMAP.filter((p) => completedStages.includes(p.stageId)).length,
    [completedStages],
  )

  const completedPercent = Math.round((completedPartsCount / SIX_PART_ROADMAP.length) * 100)

  const [lastPart, setLastPart] = useState<number | null>(null)
  const unfinished = SIX_PART_ROADMAP.filter((part) => !completedStages.includes(part.stageId))
  const inProgress =
    unfinished.find((part) => part.partNumber === lastPart) ??
    unfinished.find((part) => stageStars[part.stageId] > 0)
  const nextRecommendedPart = (inProgress ?? unfinished[0] ?? SIX_PART_ROADMAP[0]).partNumber
  const allDone = unfinished.length === 0
  const isNew = !inProgress && completedPartsCount === 0
  const vi = lang === "vi"
  const bannerTitle = allDone
    ? vi ? "Bạn đã hoàn thành cả 6 Part" : "You’ve completed all 6 Parts"
    : isNew
      ? vi ? "Bắt đầu ôn tập từ Part 1" : "Start studying with Part 1"
      : vi ? `Tiếp tục ôn tập Part ${nextRecommendedPart}` : `Continue studying Part ${nextRecommendedPart}`
  const actionLabel = allDone
    ? vi ? "Ôn lại Part 1" : "Review Part 1"
    : isNew
      ? vi ? "Bắt đầu" : "Start"
      : vi ? "Tiếp tục" : "Continue"

  const markStepDone = (partNumber: number, step: PartStepKey, stageId: string) => {
    setDoneStepsByPart((prev) => {
      const current = prev[partNumber] ?? []
      if (current.includes(step)) return prev
      return { ...prev, [partNumber]: [...current, step] }
    })
    if (step === "sample") onEarnStars?.(stageId, 1)
    else if (step === "practice1") onEarnStars?.(stageId, 2)
    else if (step === "practice2") onEarnStars?.(stageId, 3)
  }

  const closePartWorkspace = () => {
    setLastPart(activePartNumber)
    setActivePartNumber(null)
    writePartToUrl(null)
  }

  const openPartWorkspace = (partNumber: number, step: PartStepKey = "sample") => {
    setActivePartNumber(partNumber)
    writePartToUrl(partNumber)
    setActiveStep(step)
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const partNavItems = SIX_PART_ROADMAP.map((item) => {
    const done = completedStages.includes(item.stageId)
    const isActive = item.partNumber === activePartNumber
    return (
      <button
        key={item.partNumber}
        type="button"
        aria-current={isActive ? "true" : undefined}
        onClick={() => {
          onCloseMenu?.()
          openPartWorkspace(item.partNumber, "sample")
        }}
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-[12px] px-2.5 py-2 text-left transition hover:bg-[#E8F7FE]/70 dark:hover:bg-white/5",
          isActive && "bg-sky-50 dark:bg-sky-500/10",
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <img
            src={item.image}
            alt=""
            aria-hidden="true"
            className="h-9 w-9 shrink-0 rounded-[10px] object-cover lg:h-7 lg:w-7"
          />
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold text-[#100F3E] dark:text-white lg:text-[12.5px]">
              Part {item.partNumber}
            </p>
            <p className="truncate text-[12px] text-slate-500 dark:text-slate-400 lg:text-[10.5px]">
              {item.partMeta.questionCount} {lang === "vi" ? "câu" : "Qs"} ·{" "}
              {item.partMeta.minutes}
            </p>
          </div>
        </div>
        {done ? (
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-emerald-500"
            aria-label={lang === "vi" ? "Đã hoàn thành" : "Completed"}
          />
        ) : (
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        )}
      </button>
    )
  })

  const mobileMenu = onCloseMenu ? (
    <TadvMobileDrawer
      open={menuOpen}
      onClose={onCloseMenu}
      lang={lang}
      title={lang === "vi" ? "Lộ trình 6 Part" : "6-Part Roadmap"}
      summary={
        lang === "vi"
          ? `Đã hoàn thành ${completedPartsCount}/6 Part`
          : `${completedPartsCount}/6 Parts completed`
      }
    >
      <div className="space-y-1">{partNavItems}</div>
    </TadvMobileDrawer>
  ) : null

  /* ========================================================================
     MODE B: 4-STEP PART WORKSPACE (Sample → Theory/Skill → Practice 1 → Practice 2)
     ======================================================================== */
  if (activePartNumber !== null) {
    const activeIndex = Math.max(
      0,
      SIX_PART_ROADMAP.findIndex((p) => p.partNumber === activePartNumber),
    )
    const item = SIX_PART_ROADMAP[activeIndex] ?? SIX_PART_ROADMAP[0]
    const done = completedStages.includes(item.stageId)
    const doneSteps = doneStepsByPart[item.partNumber] ?? []
    const hasPrev = activeIndex > 0
    const hasNext = activeIndex < SIX_PART_ROADMAP.length - 1
    const nextPartItem = hasNext ? SIX_PART_ROADMAP[activeIndex + 1] : null

    const stepTabs: Array<{
      key: PartStepKey
      num: string
      label: string
      Icon: typeof FileCheck2
    }> = [
      {
        key: "sample",
        num: "1",
        label: lang === "vi" ? "Làm thử Đề mẫu" : "Try Sample",
        Icon: FileCheck2,
      },
      {
        key: "theory",
        num: "2",
        label: lang === "vi" ? "Lý thuyết & Skill" : "Theory & Skills",
        Icon: BookOpen,
      },
      {
        key: "practice1",
        num: "3",
        label: lang === "vi" ? "Thực hành 1" : "Practice 1",
        Icon: FlaskConical,
      },
      {
        key: "practice2",
        num: "4",
        label: lang === "vi" ? "Thực hành 2" : "Practice 2",
        Icon: FlaskConical,
      },
    ]

    return (
      <div className={cn("mx-auto w-full pb-12", zenMode ? "max-w-[960px]" : "max-w-[1080px]")}>
        {mobileMenu}
        {/* Top Back & Part Switcher Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/10 sm:flex-nowrap sm:pb-5">
          <button
            type="button"
            onClick={closePartWorkspace}
            className="lp-btn lp-btn--secondary lp-btn--sm shrink-0"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>{lang === "vi" ? "Lộ trình 6 Part" : "6-Part Roadmap"}</span>
          </button>

          <div className="order-3 w-full min-w-0 sm:order-none sm:flex-1 sm:px-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#E8F7FE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/20 dark:text-sky-300">
                Part {item.partNumber} / 6 · {item.partMeta.questionCount}{" "}
                {lang === "vi" ? "câu" : "Qs"}
              </span>
              {done ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {lang === "vi" ? "Đã hoàn thành" : "Completed"}
                </span>
              ) : null}
            </div>
            <h1 className="mt-1 truncate text-[20px] leading-tight text-[#100F3E] dark:text-white sm:text-[24px]">
              {item.partMeta.name[lang]}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              disabled={!hasPrev}
              aria-label={lang === "vi" ? "Part trước" : "Previous Part"}
              onClick={() => hasPrev && openPartWorkspace(SIX_PART_ROADMAP[activeIndex - 1].partNumber)}
              className="lp-btn lp-btn--secondary lp-btn--icon"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={!hasNext}
              aria-label={lang === "vi" ? "Part tiếp theo" : "Next Part"}
              onClick={() => hasNext && openPartWorkspace(SIX_PART_ROADMAP[activeIndex + 1].partNumber)}
              className="lp-btn lp-btn--secondary lp-btn--icon"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* 4-Step Segmented Workflow Bar (Sample → Theory → Practice 1 → Practice 2) */}
        <div
          role="tablist"
          aria-label={lang === "vi" ? "4 bước học theo Part" : "4-step Part workflow"}
          className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3"
        >
          {stepTabs.map(({ key, num, label, Icon }) => {
            const isActive = activeStep === key
            const isStepDone = doneSteps.includes(key)
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStep(key)}
                className={cn(
                  "lp-chip w-full min-w-0 gap-1.5",
                  isActive && "is-active",
                )}
              >
                {isStepDone ? (
                  <CheckCircle2
                    className={cn(
                      "h-3.5 w-3.5 shrink-0",
                      isActive ? "text-white" : "text-emerald-500",
                    )}
                    aria-hidden="true"
                  />
                ) : (
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span className="truncate">
                  {num}. {label}
                </span>
              </button>
            )
          })}
        </div>

        {/* Active Step Content */}
        <div className="mt-5">
          {activeStep === "sample" ? (
            <TadvPartBankRunner
              lang={lang}
              bankKey="sample"
              partNumber={item.partNumber}
              badgeLabel={
                lang === "vi"
                  ? `Bước 1/4 · Làm thử Part ${item.partNumber} Đề thi mẫu`
                  : `Step 1/4 · Sample Exam Part ${item.partNumber}`
              }
              nextStepLabel={
                lang === "vi" ? "Bước 2: Học Lý thuyết & Skill" : "Step 2: Theory & Skills"
              }
              onComplete={() => markStepDone(item.partNumber, "sample", item.stageId)}
              onNextStep={() => {
                setActiveStep("theory")
                if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
              }}
            />
          ) : null}

          {activeStep === "theory" ? (
            <div className="space-y-6">
              <TadvPartDetail
                stage={item.stage}
                lang={lang}
                t={t}
                initialTab="theory"
                difficulty={1}
                onPractice={onPractice}
                onOpenTheoryTopic={onOpenTheoryTopic}
                completed={done}
                onToggleComplete={onToggleComplete ? () => onToggleComplete(item.stageId) : undefined}
                onEarnStars={onEarnStars ? (minStars) => onEarnStars(item.stageId, minStars) : undefined}
              />

              {/* Direct Next-Step Bar to Practice 1 */}
              <div className={cn(tadvTintClass, "flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5")}>
                <div>
                  <p className="text-[15px] font-extrabold text-[#100F3E] dark:text-white">
                    {lang === "vi"
                      ? `Đã nắm vững lý thuyết & kỹ năng Part ${item.partNumber}?`
                      : `Ready to apply Part ${item.partNumber} skills?`}
                  </p>
                  <p className="mt-0.5 text-[12.5px] font-medium text-[#0E7490] dark:text-sky-200">
                    {lang === "vi"
                      ? "Làm ngay Thực hành 1 và Thực hành 2 của Part này, miễn phí, để quen tay trước khi thi."
                      : "Try Practice 1 and Practice 2 for this Part right now, for free."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    markStepDone(item.partNumber, "theory", item.stageId)
                    setActiveStep("practice1")
                    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                  className="lp-btn lp-btn--primary lp-btn--sm shrink-0"
                >
                  <span>
                    {lang === "vi" ? "Bước 3: Thực hành 1" : "Step 3: Practice 1"}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}

          {activeStep === "practice1" ? (
            <TadvPartBankRunner
              lang={lang}
              bankKey="practice1"
              partNumber={item.partNumber}
              badgeLabel={
                lang === "vi"
                  ? `Bước 3/4 · Thực hành 1 · Part ${item.partNumber}`
                  : `Step 3/4 · Practice 1 · Part ${item.partNumber}`
              }
              nextStepLabel={
                lang === "vi" ? "Bước 4: Thực hành 2" : "Step 4: Practice 2"
              }
              onComplete={() => markStepDone(item.partNumber, "practice1", item.stageId)}
              onNextStep={() => {
                setActiveStep("practice2")
                if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
              }}
            />
          ) : null}

          {activeStep === "practice2" ? (
            <TadvPartBankRunner
              lang={lang}
              bankKey="practice2"
              partNumber={item.partNumber}
              badgeLabel={
                lang === "vi"
                  ? `Bước 4/4 · Thực hành 2 · Part ${item.partNumber}`
                  : `Step 4/4 · Practice 2 · Part ${item.partNumber}`
              }
              nextStepLabel={
                nextPartItem
                  ? lang === "vi"
                    ? `Sang Part ${nextPartItem.partNumber}`
                    : `Next: Part ${nextPartItem.partNumber}`
                  : lang === "vi"
                    ? "Quay về Lộ trình 6 Part"
                    : "Back to 6-Part Roadmap"
              }
              onComplete={() => {
                markStepDone(item.partNumber, "practice2", item.stageId)
                if (!done) onToggleComplete?.(item.stageId)
              }}
              onNextStep={() => {
                if (nextPartItem) openPartWorkspace(nextPartItem.partNumber, "sample")
                else closePartWorkspace()
              }}
            />
          ) : null}
        </div>
      </div>
    )
  }

  /* ========================================================================
     MODE A: 6-PART WINDING ROADMAP (/tadv/roadmap)
     ======================================================================== */
  return (
    <div className="dashboard-reveal space-y-4">
      {mobileMenu}
      {/* Compact Single-Row Header (Hidden on mobile <768px since Mobile Sub-Header shows title & stats) */}
      <div className="hidden items-center justify-between gap-2 md:flex">
        <h2 className={tadvPageTitleClass}>
          {lang === "vi" ? "Lộ trình 6 Part" : "6-Part Roadmap"}
        </h2>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="rounded-full bg-[#E3F4FF] px-2.5 py-1 text-[11.5px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
            {completedPartsCount}/6 Part
          </span>
        </div>
      </div>

      {/* Main 2-Column Body: Slim Desktop 6-Part Sidebar (260px) + Winding Pastel Road */}
      <div className="grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Slim Desktop 6-Part Quick-Jump Sidebar */}
        <aside className="hidden lg:sticky lg:top-[92px] lg:block">
          <div className={cn(tadvCardClass, "p-3.5")}>
            <div className="flex items-center justify-between text-[11.5px] font-extrabold">
              <span className="text-slate-400">
                {lang === "vi" ? "Tiến độ 6 Part" : "6-Part Progress"}
              </span>
              <span className="text-[#129BDC]">{completedPercent}%</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
              <div
                className="tadv-progress-fill h-full rounded-full"
                style={{ width: `${Math.max(4, completedPercent)}%` }}
              />
            </div>

            <div className="mt-3 space-y-1">
              {partNavItems}
            </div>
          </div>
        </aside>

        {/* Right Main Pastel Winding Road Canvas */}
        <div className="space-y-3.5">
          {/* Roadmap recommendation */}
          <div className={cn(tadvBannerClass, "flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5")}>
            <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/15" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 left-1/3 h-28 w-28 rounded-full bg-white/10" />
            <div className="relative min-w-0">
              <p className="text-[16px] font-black leading-snug tracking-[-0.02em] sm:text-[18px]">
                {bannerTitle}
              </p>
              <p className="mt-0.5 text-[12.5px] font-semibold leading-5 text-white/85">
                {lang === "vi"
                  ? "Mỗi Part gồm 4 bước: Làm thử Đề mẫu → Lý thuyết & Skill → Thực hành 1 → Thực hành 2"
                  : "Each Part has 4 steps: Try Sample → Theory & Skills → Practice 1 → Practice 2"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openPartWorkspace(nextRecommendedPart, inProgress && lastPart === nextRecommendedPart ? activeStep : "sample")}
              className="lp-btn lp-btn--secondary lp-btn--sm relative w-full shrink-0 sm:w-auto"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* 6-Part Winding Zigzag Pastel Road Map (4-stop gradient + 48px white road + scenery) */}
          <div className="relative overflow-hidden rounded-[16px] border-2 border-sky-100 bg-[#E8F7FE] px-3 py-6 dark:border-white/10 dark:bg-slate-900 sm:rounded-[20px] sm:px-6 sm:py-8">
            <div className="relative mx-auto max-w-[640px]">
              {SIX_PART_ROADMAP.map((item, idx) => {
                const done = completedStages.includes(item.stageId)
                const isNext = !allDone && item.partNumber === nextRecommendedPart
                const isRightSide = idx % 2 === 1
                const hasNextNode = idx < SIX_PART_ROADMAP.length - 1

                return (
                  <div key={item.partNumber} className="relative">
                    <div
                      className={cn(
                        "relative z-10 flex items-center gap-3 sm:gap-6",
                        isRightSide ? "flex-row-reverse" : "flex-row",
                      )}
                    >
                      {/* Portrait Part Card */}
                      <button
                        type="button"
                        onClick={() => openPartWorkspace(item.partNumber, "sample")}
                        aria-label={`Part ${item.partNumber} — ${item.partMeta.name[lang]}`}
                        className={cn(
                          "tadv-track-card group relative flex w-[60%] max-w-[238px] flex-col items-center rounded-[16px] border-2 bg-white p-3.5 text-center dark:bg-slate-800 sm:w-[252px] sm:max-w-none sm:rounded-[20px] sm:p-4",
                          done
                            ? "border-emerald-400 shadow-[0_4px_0_#34D399] dark:border-emerald-500/70 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]"
                            : isNext
                              ? "border-[#1CB0F6] shadow-[0_4px_0_#189CD8] dark:border-sky-400 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]"
                              : "border-[#E5E5E5] shadow-[0_4px_0_#DCDCDC] hover:border-[#7DD3FC] dark:border-white/10 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]",
                        )}
                      >
                        <span
                          className={cn(
                            "absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full text-[10.5px] font-black",
                            done
                              ? "bg-emerald-500 text-white"
                              : isNext
                                ? "bg-[#1CB0F6] text-white"
                                : "bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/20 dark:text-sky-300",
                          )}
                        >
                          {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : `P${item.partNumber}`}
                        </span>

                        <img
                          src={item.image}
                          alt={item.partMeta.name[lang]}
                          loading="lazy"
                          className="mt-0.5 h-16 w-16 rounded-[14px] object-cover transition-transform duration-300 group-hover:scale-105 sm:h-[72px] sm:w-[72px]"
                        />

                        <h3 className="mt-2 text-[16px] leading-tight text-[#100F3E] transition-colors group-hover:text-[#129BDC] dark:text-white dark:group-hover:text-sky-300 sm:text-[17px]">
                          Part {item.partNumber}
                        </h3>
                        <p className="mt-0.5 line-clamp-2 text-[12px] font-medium leading-4 text-slate-500 dark:text-slate-400">
                          {item.partMeta.name[lang].replace(/^Part \d+:\s*/i, "")}
                        </p>

                        <p className="mt-1 text-[11px] font-semibold text-[#129BDC] dark:text-sky-300">
                          {item.partMeta.questionCount} {lang === "vi" ? "câu" : "Qs"} ·{" "}
                          {item.partMeta.minutes}
                        </p>

                        {/* In-card "Học ngay" CTA pill for active Part, or status pill */}
                        {isNext && !done ? (
                          <span className="mt-2.5 inline-flex w-full items-center justify-center gap-1 rounded-[10px] bg-[#1CB0F6] px-3 py-2 text-[12px] font-bold uppercase tracking-[0.3px] text-white shadow-[0_3px_0_#189CD8]">
                            <span>{lang === "vi" ? "Học ngay" : "Study now"}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        ) : (
                          <span
                            className={cn(
                              "mt-2.5 inline-flex w-full items-center justify-center rounded-[10px] px-2.5 py-1.5 text-[12px] font-bold",
                              done
                                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                                : "bg-[#E8F7FE] text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300",
                            )}
                          >
                            {done
                              ? lang === "vi" ? "Đã hoàn thành" : "Completed"
                              : lang === "vi" ? "Vào học" : "Open"}
                          </span>
                        )}
                      </button>

                      {/* Opposite-Side Alternating Scenery (Mascot / House / Hills / Trees) */}
                      <div
                        aria-hidden="true"
                        className="flex flex-1 flex-col items-center justify-center text-center"
                      >
                        <RoadmapScenery index={idx} />
                      </div>
                    </div>

                    {/* Wide 48px White Winding Road with Sky Dashed Centerline */}
                    {hasNextNode ? (
                      <div aria-hidden="true" className="-my-3 flex h-16 w-full justify-center sm:h-20">
                        <svg
                          viewBox="0 0 400 80"
                          fill="none"
                          preserveAspectRatio="none"
                          className="h-full w-full max-w-[460px] overflow-visible"
                        >
                          <path
                            d={
                              isRightSide
                                ? "M 290 0 C 290 48, 110 32, 110 80"
                                : "M 110 0 C 110 48, 290 32, 290 80"
                            }
                            stroke="currentColor"
                            strokeWidth="48"
                            strokeLinecap="round"
                            className="text-white/95 dark:text-slate-800"
                          />
                          <path
                            d={
                              isRightSide
                                ? "M 290 0 C 290 48, 110 32, 110 80"
                                : "M 110 0 C 110 48, 290 32, 290 80"
                            }
                            stroke="currentColor"
                            strokeWidth="3.5"
                            strokeDasharray="10 10"
                            strokeLinecap="round"
                            className="text-[#7DD3FC] dark:text-sky-400/60"
                          />
                        </svg>
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Alternating decorative scenery opposite each Part card on the winding road. */
function RoadmapScenery({ index }: { index: number }) {
  const variant = index % 6

  // 0: Mascot cheering beside Part 1
  if (variant === 0) {
    return (
      <div className="relative flex flex-col items-center">
        <img
          src={tadvImages.cardSample}
          alt=""
          loading="lazy"
          className="h-20 w-20 object-contain sm:h-24 sm:w-24"
        />
      </div>
    )
  }

  // 1: Cozy pastel house on a hill
  if (variant === 1) {
    return (
      <svg viewBox="0 0 120 96" className="h-20 w-24 sm:h-24 sm:w-28" fill="none">
        <ellipse cx="60" cy="84" rx="46" ry="10" fill="#B8EBD0" fillOpacity="0.85" />
        <rect x="34" y="46" width="52" height="36" rx="8" fill="#FFFDF8" />
        <path d="M26 50 60 22l34 28c2 2 1 6-2 6H28c-3 0-4-4-2-6Z" fill="#FF857D" />
        <rect x="52" y="60" width="16" height="22" rx="6" fill="#1CB0F6" />
        <circle cx="44" cy="60" r="5" fill="#FFE28A" />
        <circle cx="76" cy="60" r="5" fill="#FFE28A" />
      </svg>
    )
  }

  // 2: Rolling green hills & twin trees
  if (variant === 2) {
    return (
      <svg viewBox="0 0 120 96" className="h-20 w-24 sm:h-24 sm:w-28" fill="none">
        <path d="M10 82c16-24 44-28 66-10 14-14 26-10 34 10H10Z" fill="#A7E8C3" />
        <rect x="38" y="54" width="6" height="22" rx="3" fill="#B47B56" />
        <circle cx="41" cy="44" r="16" fill="#34D399" />
        <rect x="74" y="60" width="5" height="18" rx="2.5" fill="#B47B56" />
        <circle cx="76.5" cy="52" r="12" fill="#10B981" />
        <circle cx="92" cy="24" r="9" fill="#FDE68A" />
      </svg>
    )
  }

  // 3: Fluffy cloud & pastel stars
  if (variant === 3) {
    return (
      <svg viewBox="0 0 120 84" className="h-18 w-24 sm:h-20 sm:w-28" fill="none">
        <path
          d="M26 62h68a16 16 0 0 0 2-32 22 22 0 0 0-42-6 18 18 0 0 0-24 14 14 14 0 0 0-4 24Z"
          className="fill-white/95 dark:fill-slate-700"
        />
        <circle cx="24" cy="24" r="4" fill="#FBBF24" />
        <circle cx="96" cy="20" r="3.5" fill="#1CB0F6" />
        <circle cx="104" cy="44" r="3" fill="#F472B6" />
      </svg>
    )
  }

  // 4: Cute study cottage & tree
  if (variant === 4) {
    return (
      <svg viewBox="0 0 120 96" className="h-20 w-24 sm:h-24 sm:w-28" fill="none">
        <ellipse cx="60" cy="84" rx="44" ry="9" fill="#DDD6FE" fillOpacity="0.85" />
        <rect x="28" y="48" width="44" height="34" rx="8" fill="#FFFFFF" />
        <path d="M22 52 50 28l28 24H22Z" fill="#A78BFA" />
        <rect x="44" y="62" width="12" height="20" rx="5" fill="#FBBF24" />
        <rect x="86" y="58" width="5" height="20" rx="2.5" fill="#B47B56" />
        <circle cx="88.5" cy="50" r="13" fill="#34D399" />
      </svg>
    )
  }

  // 5: Goal trophy & sparkles beside Part 6
  return (
    <svg viewBox="0 0 120 96" className="h-20 w-24 sm:h-24 sm:w-28" fill="none">
      <ellipse cx="60" cy="84" rx="38" ry="8" fill="#FDE68A" fillOpacity="0.7" />
      <path d="M40 28h40v18c0 12-9 22-20 22s-20-10-20-22V28Z" fill="#FBBF24" />
      <path d="M40 34H30c0 10 4 16 10 16M80 34h10c0 10-4 16-10 16" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
      <rect x="55" y="66" width="10" height="12" rx="3" fill="#F59E0B" />
      <rect x="44" y="76" width="32" height="7" rx="3.5" fill="#D97706" />
      <circle cx="28" cy="22" r="4" fill="#1CB0F6" />
      <circle cx="94" cy="24" r="3.5" fill="#FF857D" />
    </svg>
  )
}
