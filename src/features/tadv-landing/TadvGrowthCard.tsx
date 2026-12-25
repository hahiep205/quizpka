import { Flame } from "lucide-react"
import type { computeTadvXp } from "@/data/tadvFlashcards"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { TadvPlant } from "./TadvPlant"
import { tadvCardClass } from "./tadvStyles"

const WEEKDAYS = {
  vi: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
  en: ["M", "T", "W", "T", "F", "S", "S"],
}

function toDateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

/** Tuần hiện tại, thứ Hai đến Chủ nhật. */
function getCurrentWeek(studyDays: string[]) {
  const now = new Date()
  const todayIndex = (now.getDay() + 6) % 7
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - todayIndex + i)
    return { studied: studyDays.includes(toDateKey(day)), isToday: i === todayIndex }
  })
}

/** Thẻ Cây học tập ở trang chủ (desktop) hoặc trong popover tài khoản (mobile). */
export function TadvGrowthCard({
  lang,
  xpInfo,
  streakCount,
  studyDays,
  variant = "card",
}: {
  lang: Language
  xpInfo: ReturnType<typeof computeTadvXp>
  streakCount: number
  studyDays: string[]
  variant?: "card" | "popover"
}) {
  const vi = lang === "vi"
  const isPopover = variant === "popover"
  const week = getCurrentWeek(studyDays)
  const studiedThisWeek = week.filter((d) => d.studied).length

  return (
    <section
      aria-label={vi ? "Tiến độ học tập" : "Learning progress"}
      className={
        isPopover
          ? "mt-3 flex flex-col gap-2.5 rounded-[14px] border border-slate-200/80 bg-slate-50/80 p-3 dark:border-white/10 dark:bg-white/[0.04] md:hidden"
          : cn(tadvCardClass, "hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:gap-5 lg:p-6")
      }
    >
      <div className={cn("flex items-center", isPopover ? "gap-2.5" : "gap-3 lg:gap-5")}>
        <TadvPlant
          stage={xpInfo.stage.index}
          className={
            isPopover
              ? "h-12 w-12 shrink-0 rounded-xl bg-emerald-50 p-1 dark:bg-emerald-500/10"
              : "h-16 w-16 shrink-0 rounded-2xl bg-emerald-50 p-1 dark:bg-emerald-500/10 lg:h-28 lg:w-[104px] lg:bg-transparent lg:p-0 lg:dark:bg-transparent"
          }
        />
        <div className="min-w-0 flex-1">
          <p className={cn("sr-only text-slate-500 dark:text-slate-400", !isPopover && "lg:not-sr-only lg:text-[13px] lg:font-bold")}>
            {vi ? "Cây học tập" : "Learning Tree"}
          </p>
          <div className={cn("mt-0.5 flex flex-wrap items-baseline justify-between gap-x-2", !isPopover && "lg:flex-nowrap lg:gap-3")}>
            <p
              className={cn(
                "font-black leading-tight tracking-[-0.02em] text-[#100F3E] dark:text-white",
                isPopover ? "text-[15px]" : "text-[17px] lg:text-[22px]",
              )}
            >
              {xpInfo.stage.name[lang]}
            </p>
            <p
              className={cn(
                "shrink-0 font-extrabold tabular-nums text-[#100F3E] dark:text-white",
                isPopover ? "text-[13.5px]" : "text-[15px]",
              )}
            >
              {xpInfo.xp} XP
            </p>
          </div>
          <div
            role="progressbar"
            aria-label={vi ? "Tiến độ lên cấp tiếp theo" : "Progress to next level"}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={xpInfo.percentToNext}
            className={cn(
              "h-2 overflow-hidden rounded-full",
              isPopover ? "mt-1.5 bg-slate-200/80 dark:bg-white/10" : "mt-2 bg-slate-100 dark:bg-white/10 lg:mt-3",
            )}
          >
            <div
              className="h-full rounded-full bg-[#3E9F66] transition-[width] duration-700"
              style={{ width: `${Math.max(3, xpInfo.percentToNext)}%` }}
            />
          </div>
          <p className={cn("hidden text-slate-500 dark:text-slate-400", !isPopover && "lg:mt-2 lg:block lg:text-[13px] lg:font-medium")}>
            {xpInfo.nextStage
              ? vi
                ? `Còn ${xpInfo.xpRemaining} XP để lên “${xpInfo.nextStage.name.vi}”`
                : `${xpInfo.xpRemaining} XP to “${xpInfo.nextStage.name.en}”`
              : vi
                ? "Cây đã lớn hết cỡ"
                : "Fully grown"}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "flex items-center justify-between border-t pt-2.5 dark:border-white/10",
          isPopover
            ? "gap-2 border-slate-200/80"
            : "flex-wrap gap-x-3 gap-y-3 border-slate-200 lg:gap-x-4 lg:pt-4",
        )}
      >
        <div className={cn("flex shrink-0 items-center", isPopover ? "gap-1" : "gap-1 lg:gap-2.5")}>
          <Flame
            className={cn(
              "shrink-0",
              isPopover ? "h-4 w-4" : "h-5 w-5",
              streakCount > 0 ? "fill-orange-400 text-orange-500" : "text-slate-400",
            )}
            aria-hidden="true"
          />
          <span
            aria-hidden="true"
            className={cn(
              "whitespace-nowrap font-extrabold tabular-nums text-[#100F3E] dark:text-white",
              isPopover ? "text-[13px]" : "text-sm lg:hidden",
            )}
          >
            {streakCount} {vi ? "ngày" : streakCount === 1 ? "day" : "days"}
          </span>
          <div className={cn("sr-only", !isPopover && "lg:not-sr-only")}>
            <p className="text-[14px] font-extrabold leading-tight text-[#100F3E] dark:text-white">
              {streakCount > 0
                ? vi
                  ? `${streakCount} ngày học liên tiếp`
                  : `${streakCount}-day streak`
                : vi
                  ? "Chưa có chuỗi ngày học"
                  : "No streak yet"}
            </p>
            <p className="mt-0.5 text-[12.5px] font-medium text-slate-500 dark:text-slate-400">
              {streakCount > 0
                ? vi
                  ? "Mỗi ngày 1 bài để giữ lửa"
                  : "One lesson a day keeps it going"
                : vi
                  ? "Học 1 bài hôm nay để bắt đầu"
                  : "Do one lesson today to start"}
            </p>
          </div>
        </div>

        <div
          role="img"
          aria-label={vi ? `Tuần này đã học ${studiedThisWeek} ngày` : `Studied ${studiedThisWeek} days this week`}
          className={cn(
            "flex flex-1 justify-between",
            isPopover ? "gap-0.5" : "gap-1 lg:flex-none lg:gap-2.5",
          )}
        >
          {week.map((day, i) => (
            <span key={i} className="flex w-4 flex-col items-center gap-1.5">
              <span
                className={cn(
                  "font-bold leading-none",
                  isPopover ? "text-[10.5px]" : "text-[11px]",
                  day.isToday ? "text-[#100F3E] dark:text-white" : "text-slate-400",
                )}
              >
                {WEEKDAYS[lang][i]}
              </span>
              <span
                data-studied={day.studied}
                className={cn(
                  "rounded-full",
                  isPopover ? "h-2 w-2" : "h-2.5 w-2.5",
                  day.studied
                    ? "bg-orange-400"
                    : day.isToday
                      ? "border-2 border-orange-400"
                      : "bg-slate-200 dark:bg-white/15",
                )}
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
