import { lazy, Suspense } from "react"
import { TadvInfoPage, useTadvInfoPage } from "./TadvInfoPage"
import { TadvSampleIntroPage } from "./TadvSampleIntroPage"
import { TadvPracticeBundleCard } from "./TadvPracticeBundleCard"
import { TadvScoreGuide } from "./TadvScoreGuide"
import { TadvSamplePreview } from "./TadvSamplePreview"
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react"
import { computeTadvXp } from "@/data/tadvFlashcards"
import { TADV_THEORY_LESSON_COUNT, tadvExamParts } from "@/data/tadvRoadmap"
import type { Language } from "@/shared/types/app"
import type { TadvCopy } from "./tadvCopy"
import { TadvGrowthCard } from "./TadvGrowthCard"
import { TadvPlant } from "./TadvPlant"
import { tadvImages, tadvPartImages } from "./tadvImages"
import { cn } from "@/lib/utils"
import { tadvBannerClass, tadvCardClass } from "./tadvStyles"

// Tải riêng vì kéo theo toàn bộ nội dung bài lý thuyết.
const TadvTheoryToc = lazy(() => import("./TadvTheoryToc"))

export function TadvHomeView({
  lang,
  t,
  paidPriceLabel = t.tests.paidCta,
  authenticated,
  hasPaidAccess = false,
  xpInfo: xpInfoProp,
  streakCount = 0,
  streakDays = [],
  completedStages = [],
  onOpenRoadmap,
  onOpenPart,
  onOpenTheory,
  onOpenTheoryTopic,
  onOpenSample,
  onStartSample = onOpenSample,
  onOpenPaidOrTests,
  onPrimaryAction,
}: {
  lang: Language
  t: TadvCopy
  paidPriceLabel?: string
  authenticated: boolean
  hasPaidAccess?: boolean
  xpInfo?: ReturnType<typeof computeTadvXp>
  streakCount?: number
  streakDays?: string[]
  completedStages?: string[]
  onOpenRoadmap: () => void
  onOpenPart: (partNumber: number) => void
  onOpenTheory?: () => void
  /** Mobile: chọn một bài trong mục lục. */
  onOpenTheoryTopic: (topicId: string) => void
  onOpenSample: () => void
  /** Mobile: bấm "Bắt đầu" ở trang giới thiệu đề mẫu. */
  onStartSample?: () => void
  onOpenPaidOrTests: () => void
  onPrimaryAction: () => void
}) {
  const completedParts = tadvExamParts.filter((part) =>
    completedStages.includes(`stage-${part.partNumber + 1}`),
  ).length
  const xpInfo =
    xpInfoProp ??
    computeTadvXp({
      completedStagesCount: 0,
      totalStars: 0,
      masteredCardsCount: 0,
      attemptsCount: 0,
    })
  const samplePage = useTadvInfoPage("lam-thu")
  const theoryPage = useTadvInfoPage("muc-luc")
  const openSample = samplePage.mobile ? samplePage.openPage : onOpenSample
  const openTheory = theoryPage.mobile ? theoryPage.openPage : (onOpenTheory ?? onOpenRoadmap)

  return (
    <div className="space-y-5 sm:space-y-6 lg:space-y-8">
      {samplePage.mobile ? (
        <TadvSampleIntroPage
          lang={lang}
          open={samplePage.open}
          onClose={samplePage.closePage}
          onStart={() => {
            // Đã đăng nhập: bảng cấu hình hiện ngay trên trang này. Khách: nhường chỗ cho hộp đăng nhập.
            if (!authenticated) samplePage.closePage()
            onStartSample()
          }}
        />
      ) : null}
      {theoryPage.mobile ? (
        <TadvInfoPage
          lang={lang}
          open={theoryPage.open}
          onClose={theoryPage.closePage}
          title={lang === "vi" ? "Mục lục lý thuyết trọng tâm" : "Core theory table of contents"}
          heading={lang === "vi" ? "Lý thuyết" : "Theory"}
        >
          <Suspense
            fallback={
              <p role="status" className="py-10 text-center text-sm font-bold text-slate-500">
                {lang === "vi" ? "Đang tải mục lục…" : "Loading contents…"}
              </p>
            }
          >
            <TadvTheoryToc
              lang={lang}
              onSelect={(topicId) => {
                // Khách phải đăng nhập trước: đóng trang để hộp đăng nhập không bị che.
                if (!authenticated) theoryPage.closePage()
                onOpenTheoryTopic(topicId)
              }}
            />
          </Suspense>
        </TadvInfoPage>
      ) : null}

      <h1 className="sr-only">
        {lang === "vi" ? "Ôn thi Tiếng Anh Đầu Vào Phenikaa" : "Phenikaa English Placement Prep"}
      </h1>

      {/* ====================================================================
          2. FEATURED HERO CARD + GROWTH SUMMARY
         ==================================================================== */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Featured Roadmap Card */}
        <section
          aria-labelledby="tadv-hero-card-title"
          className={cn(
            tadvBannerClass,
            "flex flex-col justify-between gap-6 p-5 sm:p-6 lg:col-span-7 lg:p-7",
          )}
        >
          {/* Same background circles as the "8 Bộ đề" card in TadvTestsView */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-white/10" />

          <div className="relative">
            <h2
              id="tadv-hero-card-title"
              className="text-balance text-[24px] leading-[1.2] text-white sm:text-[28px] lg:text-[32px]"
            >
              {lang === "vi" ? "Lộ trình ôn tập Tiếng anh đầu vào - Đại học Phenikaa" : "Phenikaa English Placement Study Roadmap"}
            </h2>
          </div>

          <div className="relative">
            <p className="text-[14px] font-bold text-white/90">
              {lang === "vi"
                ? `Đã hoàn thành ${completedParts}/${tadvExamParts.length} Part`
                : `${completedParts}/${tadvExamParts.length} Parts completed`}
            </p>
            <div className="mt-2 grid grid-cols-6 gap-1.5" aria-hidden="true">
              {tadvExamParts.map((part, idx) => (
                <span
                  key={part.partNumber}
                  className={cn(
                    "h-2 rounded-full",
                    idx < completedParts ? "bg-white" : "bg-white/25",
                  )}
                />
              ))}
            </div>
          </div>

          <div className="relative flex flex-col items-center gap-2.5 sm:flex-row sm:gap-5">
            <button
              type="button"
              onClick={authenticated ? onOpenRoadmap : onPrimaryAction}
              className="lp-btn lp-btn--secondary w-full sm:w-auto sm:min-w-[200px]"
            >
              <span>
                {authenticated
                  ? lang === "vi"
                    ? "Học ngay"
                    : "Study now"
                  : lang === "vi"
                    ? "Bắt đầu miễn phí"
                    : "Start for free"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={openSample}
              className="inline-flex items-center gap-1 py-1 text-[13.5px] font-bold text-white underline-offset-4 transition hover:underline"
            >
              <span>{lang === "vi" ? "Thi thử đề mẫu miễn phí" : "Try Free Sample Exam"}</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        <TadvGrowthCard
          lang={lang}
          xpInfo={xpInfo}
          streakCount={streakCount}
          studyDays={streakDays}
        />
      </div>

      {/* ====================================================================
          3. FEATURE CARDS (khung thẻ Quizpka, ô ảnh màu nhạt)
         ==================================================================== */}
      <section aria-labelledby="tadv-tracks-heading" className="space-y-3">
        <h2
          id="tadv-tracks-heading"
          className="sr-only md:not-sr-only md:!mb-3 md:text-[20px] md:text-[#100F3E] md:dark:text-white"
        >
          {lang === "vi" ? "Chọn nội dung học" : "Choose your study track"}
        </h2>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4">
          <button
            type="button"
            onClick={authenticated ? onOpenRoadmap : onPrimaryAction}
            className={cn(tadvCardClass, "tadv-track-card group hidden w-full items-center gap-4 p-4 text-left md:col-span-2 md:flex lg:hidden")}
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[14px] bg-emerald-50 dark:bg-emerald-500/10 sm:h-20 sm:w-20">
              <TadvPlant
                stage={xpInfo.stage.index}
                className="absolute inset-0 h-full w-full p-1 transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[16px] font-black leading-snug tracking-[-0.02em] text-[#100F3E] sm:text-lg dark:text-white">
                  {lang === "vi" ? "Cây học tập" : "Learning Tree"}
                </p>
                <p className="mt-0.5 text-[18px] font-black leading-tight text-emerald-700 dark:text-emerald-300">
                  {xpInfo.xp} XP
                </p>
                <p className="mt-0.5 truncate text-[13px] font-semibold text-slate-500 dark:text-slate-300">
                  {xpInfo.stage.name[lang]}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#1CB0F6]" />
            </div>
          </button>

          {/* auto-rows-fr: 4 thẻ luôn cao bằng nhau, kể cả khi tiêu đề xuống dòng */}
          <div className="grid auto-rows-fr grid-cols-1 gap-3.5 md:col-span-2 md:grid-cols-2 md:gap-4">
            <TadvSamplePreview lang={lang} />
            <TadvScoreGuide lang={lang} />

            <button
              type="button"
              onClick={openSample}
              className={cn(tadvCardClass, "tadv-track-card group flex h-full w-full items-center gap-3.5 p-3.5 text-left sm:gap-4 sm:p-4")}
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[14px] bg-indigo-50 dark:bg-indigo-500/10 sm:h-20 sm:w-20">
                <img
                  src={tadvImages.cardSample}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[16px] font-black leading-snug tracking-[-0.02em] text-[#100F3E] sm:text-lg dark:text-white">
                    {lang === "vi" ? "Làm thử đề thi mẫu của trường" : "Try the official sample exam"}
                  </p>
                  <p className="mt-0.5 text-[13px] font-semibold leading-5 text-slate-500 dark:text-slate-300">
                    {lang === "vi" ? "Miễn phí · 50 câu · 60 phút" : "Free · 50 Qs · 60 mins"}
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#1CB0F6]" />
              </div>
            </button>

            <button
              type="button"
              onClick={openTheory}
              className={cn(tadvCardClass, "tadv-track-card group flex h-full w-full items-center gap-3.5 p-3.5 text-left sm:gap-4 sm:p-4")}
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[14px] bg-amber-50 dark:bg-amber-500/10 sm:h-20 sm:w-20">
                <img
                  src={tadvImages.cardTheory}
                  alt={lang === "vi" ? "Lý thuyết trọng tâm" : "Core Theory"}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[16px] font-black leading-snug tracking-[-0.02em] text-[#100F3E] sm:text-lg dark:text-white">
                    {lang === "vi" ? "Lý thuyết trọng tâm" : "Core Theory"}
                  </p>
                  <p className="mt-0.5 text-[13px] font-semibold leading-5 text-slate-500 dark:text-slate-300">
                    {lang === "vi" ? `${TADV_THEORY_LESSON_COUNT} bài ngắn cho người mất gốc` : `${TADV_THEORY_LESSON_COUNT} beginner-friendly topics`}
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#1CB0F6]" />
              </div>
            </button>
          </div>

          <div className="md:col-span-2">
            <TadvPracticeBundleCard
              lang={lang}
              hasPaidAccess={hasPaidAccess}
              actionLabel={hasPaidAccess ? t.tests.paidOwnedCta : paidPriceLabel}
              onOpenPaid={onOpenPaidOrTests}
            />
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. "6 PART CHUẨN ĐỀ THI" LIST (2-line full titles, zero ellipsis clip!)
         ==================================================================== */}
      <section aria-labelledby="tadv-parts-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <h2
            id="tadv-parts-heading"
            className="text-[20px] leading-tight text-[#100F3E] dark:text-white sm:text-[22px]"
          >
            {lang === "vi" ? "Lộ trình ôn tập theo từng Part" : "Study Roadmap by Part"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tadvExamParts.map((part, idx) => (
            <button
              key={part.partNumber}
              type="button"
              onClick={() => onOpenPart(part.partNumber)}
              className={cn(tadvCardClass, "tadv-track-card group flex w-full items-center gap-3.5 p-3.5 text-left")}
            >
              <img
                src={tadvPartImages[idx % tadvPartImages.length]}
                alt={part.name[lang]}
                loading="lazy"
                className="h-14 w-14 shrink-0 rounded-[16px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 whitespace-normal text-[15px] font-black leading-snug tracking-[-0.02em] text-[#100F3E] dark:text-white">
                  {part.name[lang]}
                </p>
                <p className="mt-1 text-[13px] font-medium text-slate-500 dark:text-slate-400">
                  {part.questionCount} {lang === "vi" ? "câu" : "Qs"} · {part.minutes} ·{" "}
                  {part.optionsCount}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#1CB0F6]" />
            </button>
          ))}
        </div>
      </section>

      {/* ====================================================================
          5. SIMPLE QUIZPKA BRAND CARD (quizpka.online)
         ==================================================================== */}
      <section
        aria-label={lang === "vi" ? "Giới thiệu về Quizpka" : "About Quizpka"}
        className={cn(tadvCardClass, "p-4 sm:px-6 sm:py-5")}
      >
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-[17px] leading-tight text-[#100F3E] dark:text-white sm:text-[19px]">
              Quizpka.online
            </h2>
            <p className="mt-0.5 text-[12.5px] font-semibold text-slate-500 dark:text-slate-400 sm:text-[13px]">
              {lang === "vi"
                ? "Nền tảng ôn thi trắc nghiệm dành cho sinh viên Đại học Phenikaa."
                : "Exam prep platform for Phenikaa University students."}
            </p>
          </div>

          <a
            href="https://quizpka.online"
            target="_blank"
            rel="noopener noreferrer"
            className="lp-btn lp-btn--secondary lp-btn--sm w-full shrink-0 sm:w-auto"
          >
            <span>{lang === "vi" ? "Truy cập ngay" : "Visit now"}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  )
}
