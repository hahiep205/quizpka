import { useEffect, useMemo, useState } from "react"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  GraduationCap,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Square,
  Target,
  Volume2,
  XCircle,
} from "lucide-react"
import { tadvRoadmapStages } from "@/data/tadvRoadmap"
import { getTadvSampleWalkthrough } from "@/data/tadvSampleWalkthrough"
import { tadvStageLessons } from "@/data/tadvStageLessons"
import {
  TADV_THEORY_GROUPS,
  TADV_THEORY_TOPICS,
  type TadvTheoryPracticeQuestion,
  type TadvTheoryTopic,
} from "@/data/tadvTheoryHandbook"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { TadvSampleWalkthrough } from "./TadvSampleWalkthrough"
import { stripSpeakerNames } from "./tadvSpeech"
import { TadvMobileDrawer } from "./TadvMobileDrawer"
import { tadvBannerClass, tadvCardClass, tadvPageTitleClass } from "./tadvStyles"

const STORAGE_PREFIX = "quizpka-tadv-theory-read-v1"

function readLearnedTopics(userId?: string): string[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}:${userId ?? "guest"}`)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : []
  } catch {
    return []
  }
}

function writeLearnedTopics(ids: string[], userId?: string) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(`${STORAGE_PREFIX}:${userId ?? "guest"}`, JSON.stringify(ids))
  } catch {
    /* noop */
  }
}

/** Mở đúng chủ đề khi vào bằng liên kết /tadv/theory?topic=… */
function readTopicFromUrl(): string {
  const requested =
    typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("topic")
  return TADV_THEORY_TOPICS.some((t) => t.id === requested)
    ? (requested as string)
    : TADV_THEORY_TOPICS[0].id
}

export function TadvTheoryHub({
  lang,
  userId,
  onOpenRoadmap,
  onOpenTests,
  menuOpen = false,
  onCloseMenu,
}: {
  lang: Language
  userId?: string
  onOpenRoadmap: () => void
  onOpenTests: () => void
  menuOpen?: boolean
  onCloseMenu?: () => void
}) {
  const [activeTopicId, setActiveTopicId] = useState<string>(readTopicFromUrl)
  const [mobileTocOpen, setMobileTocOpen] = useState(false)
  const [learnedIds, setLearnedIds] = useState<string[]>(() => readLearnedTopics(userId))
  const [pickedAnswers, setPickedAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({})
  const [revealedTranscripts, setRevealedTranscripts] = useState<Record<string, boolean>>({})
  const [speakingQuestionId, setSpeakingQuestionId] = useState<string | null>(null)

  useEffect(() => {
    setLearnedIds(readLearnedTopics(userId))
  }, [userId])

  // Stop speech synthesis on topic change or unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [activeTopicId])

  const handleSpeak = (questionId: string, text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return
    window.speechSynthesis.cancel()
    if (speakingQuestionId === questionId) {
      setSpeakingQuestionId(null)
      return
    }
    const cleanText = stripSpeakerNames(text)
    const utterance = new SpeechSynthesisUtterance(cleanText)
    utterance.lang = "en-GB"
    utterance.rate = 0.94
    utterance.onend = () => setSpeakingQuestionId(null)
    utterance.onerror = () => setSpeakingQuestionId(null)
    setSpeakingQuestionId(questionId)
    window.speechSynthesis.speak(utterance)
  }

  const filteredTopics = TADV_THEORY_TOPICS

  const activeTopic: TadvTheoryTopic = useMemo(() => {
    const found = filteredTopics.find((t) => t.id === activeTopicId)
    return found ?? filteredTopics[0] ?? TADV_THEORY_TOPICS[0]
  }, [activeTopicId, filteredTopics])

  const syncedStage = useMemo(() => {
    if (!activeTopic.syncRoadmapStageId) return null
    return tadvRoadmapStages.find((s) => s.id === activeTopic.syncRoadmapStageId) ?? null
  }, [activeTopic.syncRoadmapStageId])

  const syncedLesson = useMemo(() => {
    if (!activeTopic.syncRoadmapStageId) return null
    return tadvStageLessons[activeTopic.syncRoadmapStageId] ?? null
  }, [activeTopic.syncRoadmapStageId])

  const sampleItems = useMemo(
    () => getTadvSampleWalkthrough(activeTopic.sampleQuestions ?? []),
    [activeTopic.sampleQuestions],
  )

  const activeMnemonic = activeTopic.mnemonic ?? syncedStage?.mnemonic[lang] ?? null

  const activeIndex = filteredTopics.findIndex((t) => t.id === activeTopic.id)
  const prevTopic = activeIndex > 0 ? filteredTopics[activeIndex - 1] : null
  const nextTopic =
    activeIndex >= 0 && activeIndex < filteredTopics.length - 1
      ? filteredTopics[activeIndex + 1]
      : null

  const toggleLearned = (topicId: string) => {
    setLearnedIds((prev) => {
      const next = prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
      writeLearnedTopics(next, userId)
      return next
    })
  }

  const selectTopic = (topicId: string) => {
    setActiveTopicId(topicId)
    setMobileTocOpen(false)
    onCloseMenu?.()
    setSpeakingQuestionId(null)
    if (typeof window !== "undefined") {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel()
      const url = new URL(window.location.href)
      url.searchParams.set("topic", topicId)
      window.history.replaceState(window.history.state, "", url)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const resetCurrentPractice = (questions: TadvTheoryPracticeQuestion[]) => {
    setPickedAnswers((prev) => {
      const next = { ...prev }
      for (const q of questions) delete next[q.id]
      return next
    })
  }

  // Chỉ đếm các bài còn tồn tại: người dùng cũ có thể đã lưu id của bài đã gộp.
  const learnedCount = TADV_THEORY_TOPICS.filter((t) => learnedIds.includes(t.id)).length
  const totalCount = TADV_THEORY_TOPICS.length
  const progressPct = Math.round((learnedCount / totalCount) * 100)
  const isCurrentLearned = learnedIds.includes(activeTopic.id)

  return (
    <div className="space-y-5 lg:space-y-6">
      {onCloseMenu ? (
        <TadvMobileDrawer
          open={menuOpen}
          onClose={onCloseMenu}
          lang={lang}
          title={lang === "vi" ? "Mục lục lý thuyết" : "Table of contents"}
          summary={
            lang === "vi"
              ? `Đã học ${learnedCount}/${totalCount} chuyên đề`
              : `${learnedCount}/${totalCount} topics learned`
          }
        >
          {renderSidebarGroups(filteredTopics, activeTopic.id, learnedIds, selectTopic)}
        </TadvMobileDrawer>
      ) : null}

      {/* Compact Header Banner + Part Filter + Search */}
      <section className={cn(tadvCardClass, "p-4 sm:p-6")}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7FE] px-3 py-1 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === "vi"
                  ? "Bám sát 50 câu của đề mẫu"
                  : "Built around the 50 Sample Exam questions"}
              </span>
            </div>
            <h1 className={cn(tadvPageTitleClass, "mt-1.5 text-[23px] leading-[1.35] sm:text-[28px] sm:leading-[1.35] lg:text-[32px] lg:leading-[1.35]")}>
              {lang === "vi" ? "Kho Lý thuyết & Kỹ năng làm bài TADV" : "TADV Theory & Skills Handbook"}
            </h1>
            <p className="mt-1 max-w-2xl text-[13px] font-medium leading-5 text-slate-600 dark:text-slate-300 sm:text-[14px]">
              {lang === "vi"
                ? "Học từ con số 0: mỗi bài một điểm kiến thức có trong đề mẫu, giải thích bằng lời đơn giản, có ví dụ và câu luyện ngay bên dưới."
                : "Start from zero: each lesson covers one point from the Sample Exam in simple words, with examples and practice."}
            </p>
          </div>

          {/* Learned Progress Pill */}
          <div className="flex shrink-0 items-center gap-3 rounded-[12px] border-2 border-[#BAE6FD] bg-[#F0F9FF] px-4 py-3 dark:border-sky-500/25 dark:bg-sky-500/10">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#129BDC] dark:text-sky-300">
                {lang === "vi" ? "Tiến độ lý thuyết" : "Theory progress"}
              </p>
              <p className="mt-0.5 text-[15px] font-extrabold text-[#100F3E] dark:text-white">
                {learnedCount}/{totalCount} {lang === "vi" ? "chuyên đề" : "topics"}{" "}
                <span className="text-[#129BDC] dark:text-sky-300">({progressPct}%)</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile & Tablet (<1024px) Collapsible TOC */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTocOpen((v) => !v)}
          aria-expanded={mobileTocOpen}
          className={cn(tadvCardClass, "flex w-full items-center justify-between px-4 py-3 text-left")}
        >
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#129BDC] dark:text-sky-300">
              {lang === "vi" ? "Mục lục lý thuyết" : "Table of contents"} ({filteredTopics.length})
            </p>
            <p className="truncate text-[14px] font-extrabold text-[#100F3E] dark:text-white">
              {activeTopic.shortTitle}
            </p>
          </div>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-slate-500 transition-transform",
              mobileTocOpen && "rotate-180",
            )}
          />
        </button>

        {mobileTocOpen ? (
          <div className={cn(tadvCardClass, "mt-2 max-h-[60vh] overflow-y-auto p-3")}>
            {renderSidebarGroups(
              filteredTopics,
              activeTopic.id,
              learnedIds,
              selectTopic,
            )}
          </div>
        ) : null}
      </div>

      {/* Main 2-Column Documentation Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[290px_minmax(0,1fr)] xl:grid-cols-[310px_minmax(0,1fr)]">
        {/* Desktop Sticky TOC Sidebar */}
        <aside
          aria-label="Mục lục chuyên đề lý thuyết"
          className={cn(tadvCardClass, "sticky top-[92px] hidden max-h-[calc(100vh-112px)] overflow-y-auto p-4 dark:[color-scheme:dark] lg:block")}
        >
          {filteredTopics.length === 0 ? (
            <p className="p-3 text-center text-[13px] font-medium text-slate-500">
              {lang === "vi" ? "Không tìm thấy chuyên đề phù hợp." : "No matching topics."}
            </p>
          ) : (
            renderSidebarGroups(filteredTopics, activeTopic.id, learnedIds, selectTopic)
          )}
        </aside>

        {/* Right Editorial Theory Reader */}
        <article className={cn(tadvCardClass, "min-w-0 p-5 sm:p-7 lg:p-9")}>
          {/* Article Top Meta */}
              <div className="flex items-center justify-end border-b border-slate-100 pb-4 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => toggleLearned(activeTopic.id)}
                  className={cn(
                    "lp-chip gap-1.5",
                    isCurrentLearned && "is-active",
                  )}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isCurrentLearned
                      ? lang === "vi"
                        ? "Đã học xong"
                        : "Completed"
                      : lang === "vi"
                        ? "Đánh dấu đã học"
                        : "Mark as learned"}
                  </span>
                </button>
              </div>

              {/* Title & Curated Scope Note */}
              <header className="mt-5">
                <h2 className="text-[22px] leading-snug text-[#100F3E] dark:text-white sm:text-[26px]">
                  {activeTopic.title}
                </h2>
                <p className="mt-1.5 text-[14px] font-medium leading-6 text-slate-600 dark:text-slate-300">
                  {activeTopic.subtitle}
                </p>

                <div className="mt-4 flex items-start gap-2.5 rounded-[12px] border-2 border-[#BAE6FD] bg-[#F0F9FF] px-4 py-3 text-[13px] font-medium leading-5 text-[#100F3E] dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-200">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#129BDC]" aria-hidden="true" />
                  <span>{activeTopic.curatedNote}</span>
                </div>

                {/* Beginner-Friendly "Hiểu trong 30 giây" Box */}
                <div className="mt-3.5 rounded-[12px] border-2 border-emerald-200/80 bg-emerald-50/70 p-4 dark:border-emerald-500/25 dark:bg-emerald-500/10">
                  <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === "vi"
                        ? "Góc cho người mất gốc · Hiểu trong 30 giây"
                        : "Beginner Guide · Understand in 30s"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] font-medium leading-6 text-emerald-950 dark:text-emerald-100">
                    {activeTopic.beginnerGuide}
                  </p>
                </div>

                {/* Mnemonic Catchphrase (own or synced from Roadmap) */}
                {activeMnemonic ? (
                  <div className="mt-3.5 flex items-start gap-2.5 rounded-[12px] border-2 border-[#1CB0F6]/35 bg-gradient-to-r from-[#E8F7FE] to-[#F0F9FF] px-4 py-3 text-[13.5px] font-extrabold text-[#0E7490] dark:border-sky-400/30 dark:from-sky-500/15 dark:to-sky-900/20 dark:text-sky-200">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#129BDC]" aria-hidden="true" />
                    <span>
                      {lang === "vi" ? "Khẩu quyết nhớ nhanh: " : "Quick Mnemonic: "}
                      {activeMnemonic}
                    </span>
                  </div>
                ) : null}
              </header>

              {/* Synced Roadmap Theory Blocks (Part 1–6 / Overview / Mock) */}
              {syncedStage && syncedLesson ? (
                <div className="mt-7 space-y-6">
                  {/* Opening Example (Synced from Roadmap) */}
                  <div className="rounded-[12px] border-2 border-amber-200 bg-amber-50 p-4 dark:border-amber-500/25 dark:bg-amber-500/10">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      {syncedLesson.openingExample.label[lang]}
                    </p>
                    <p className="mt-1.5 text-[14px] font-bold leading-6 text-[#100F3E] dark:text-white">
                      {syncedLesson.openingExample.sentence}
                    </p>
                    <p className="mt-1.5 inline-block rounded-[10px] bg-amber-200/70 px-2.5 py-0.5 text-[12px] font-extrabold text-amber-950 dark:bg-amber-500/25 dark:text-amber-200">
                      {syncedLesson.openingExample.highlight}
                    </p>
                    <p className="mt-2 text-[13px] font-medium leading-5 text-slate-700 dark:text-slate-200">
                      → {syncedLesson.openingExample.takeaway[lang]}
                    </p>
                  </div>

                  {/* 2-Column Formulas + Step-by-Step Timeline (Synced from Roadmap) */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-[12px] border-2 border-[#E5E5E5] bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                      <h3 className="text-[16px] text-[#100F3E] dark:text-white">
                        {lang === "vi" ? "Công thức & Quy tắc cốt lõi" : "Core Formulas"}
                      </h3>
                      <div className="mt-3 space-y-2.5">
                        {syncedLesson.formulas.map((item, idx) => (
                          <div
                            key={idx}
                            className="rounded-[12px] border-2 border-[#BAE6FD] bg-white p-3 dark:border-sky-500/25 dark:bg-slate-900"
                          >
                            <p className="text-[11.5px] font-extrabold text-[#129BDC] dark:text-sky-300">
                              {item.title[lang]}
                            </p>
                            <p className="mt-1 text-[13px] font-bold text-[#100F3E] dark:text-white">
                              {item.formula}
                            </p>
                            <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">
                              {item.example}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[12px] border-2 border-[#E5E5E5] bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                      <h3 className="text-[16px] text-[#100F3E] dark:text-white">
                        {lang === "vi" ? "Các bước làm bài chuẩn" : "Step-by-step workflow"}
                      </h3>
                      <ol className="mt-3 space-y-2.5">
                        {syncedStage.steps.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-[13px] leading-5">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1CB0F6] text-[10.5px] font-extrabold text-white">
                              {`0${idx + 1}`}
                            </span>
                            <span className="text-slate-700 dark:text-slate-200">{step[lang]}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Synced Reference Table */}
                  <div className="space-y-2">
                    <h3 className="text-[17px] text-[#100F3E] dark:text-white">
                      {syncedLesson.table.title[lang]}
                    </h3>
                    <div className="overflow-x-auto rounded-[12px] border-2 border-[#E5E5E5] dark:border-white/10">
                      <table className="w-full min-w-[460px] border-collapse text-left text-[13px]">
                        <thead>
                          <tr className="bg-[#F0F9FF] text-[#0E7490] dark:bg-sky-500/15 dark:text-sky-200">
                            {syncedLesson.table.headers.map((header, i) => (
                              <th
                                key={i}
                                className="border-b border-slate-200 px-3.5 py-2.5 font-extrabold dark:border-white/10"
                              >
                                {header[lang]}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                          {syncedLesson.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="bg-white transition-colors hover:bg-slate-50/80 dark:bg-slate-900 dark:hover:bg-white/[0.03]"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={cn(
                                    "px-3.5 py-2.5 align-top leading-5",
                                    cIdx === 0
                                      ? "font-bold text-[#100F3E] dark:text-white"
                                      : "text-slate-600 dark:text-slate-300",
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

                  {/* Synced Common Traps (Chưa đúng vs Cách xử lý đúng) */}
                  {syncedStage.traps.length > 0 ? (
                    <div className="space-y-2.5">
                      <h3 className="flex items-center gap-2 text-[17px] text-[#100F3E] dark:text-white">
                        <AlertTriangle className="h-4 w-4 text-amber-500" aria-hidden="true" />
                        <span>
                          {lang === "vi"
                            ? "Bẫy hay mắc & Cách xử lý đúng"
                            : "Common Traps & How to Fix"}
                        </span>
                      </h3>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {syncedStage.traps.map((item, idx) => (
                          <div
                            key={idx}
                            className="rounded-[12px] border-2 border-[#E5E5E5] bg-white p-3.5 dark:border-white/10 dark:bg-slate-800"
                          >
                            <p className="text-[12.5px] font-bold text-rose-600 dark:text-rose-400">
                              ✕ {item.trap[lang]}
                            </p>
                            <p className="mt-1.5 text-[12.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                              ✓ {item.fix[lang]}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {/* Synced Quick Checklist */}
                  <div className="rounded-[12px] border-2 border-[#BAE6FD] bg-[#F0F9FF]/80 p-4 dark:border-sky-500/25 dark:bg-sky-500/10">
                    <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#129BDC] dark:text-sky-300">
                      {lang === "vi" ? "Checklist tự kiểm tra trước khi làm bài" : "Quick Self-Check"}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {syncedLesson.quickChecklist.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-[13px] font-semibold text-[#100F3E] dark:text-slate-200"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#129BDC]"
                            aria-hidden="true"
                          />
                          <span>{item[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}

              {/* Sections */}
              <div className="mt-7 space-y-8">
                {activeTopic.sections.map((section) => (
                  <section key={section.id} className="space-y-3.5">
                    <h3 className="text-[18px] leading-snug text-[#100F3E] dark:text-white sm:text-[20px]">
                      {section.heading}
                    </h3>

                    {section.summary ? (
                      <p className="text-[14px] leading-6 text-slate-700 dark:text-slate-300">
                        {section.summary}
                      </p>
                    ) : null}

                    {section.formulas && section.formulas.length > 0 ? (
                      <div className="flex flex-col gap-2">
                        {section.formulas.map((formula, idx) => (
                          <div
                            key={idx}
                            className="rounded-[12px] border-2 border-[#BAE6FD] bg-[#E8F7FE]/70 px-3.5 py-2.5 text-[13px] font-bold text-[#100F3E] dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200"
                          >
                            {formula}
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {section.table?.caption ? (
                      <p className="text-[13.5px] font-bold text-[#100F3E] dark:text-white">
                        {section.table.caption}
                      </p>
                    ) : null}
                    {section.table ? (
                      <div className="overflow-x-auto rounded-[12px] border-2 border-[#E5E5E5] dark:border-white/10">
                        <table className="w-full min-w-[460px] border-collapse text-left text-[13px]">
                          <thead>
                            <tr className="bg-[#F0F9FF] text-[#0E7490] dark:bg-sky-500/15 dark:text-sky-200">
                              {section.table.headers.map((header, i) => (
                                <th
                                  key={i}
                                  className="border-b border-slate-200 px-3.5 py-2.5 font-extrabold dark:border-white/10"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-white/10">
                            {section.table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="bg-white transition-colors hover:bg-slate-50/80 dark:bg-slate-900 dark:hover:bg-white/[0.03]"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={cn(
                                      "px-3.5 py-2.5 align-top leading-5",
                                      cIdx === 0
                                        ? "font-bold text-[#100F3E] dark:text-white"
                                        : "text-slate-600 dark:text-slate-300",
                                    )}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}

                    {section.bullets && section.bullets.length > 0 ? (
                      <ul className="space-y-2.5">
                        {section.bullets.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-[14px] leading-6 text-slate-700 dark:text-slate-300"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1CB0F6]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {section.examples && section.examples.length > 0 ? (
                      <div className="space-y-2.5">
                        {section.examples.map((ex, idx) => (
                          <div
                            key={idx}
                            className="rounded-[12px] border-2 border-amber-200 bg-amber-50 px-4 py-3 dark:border-amber-500/25 dark:bg-amber-500/10"
                          >
                            <p className="text-[13.5px] font-bold text-[#100F3E] dark:text-white">
                              {ex.en}
                            </p>
                            <p className="mt-1 text-[13px] font-medium text-slate-600 dark:text-slate-300">
                              → {ex.vi}
                            </p>
                            {ex.note ? (
                              <p className="mt-1.5 text-[12px] font-bold text-amber-800 dark:text-amber-300">
                                {ex.note}
                              </p>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {section.tadvTip ? (
                      <div className="flex items-start gap-2.5 rounded-[12px] border-2 border-[#BAE6FD] bg-[#E8F7FE]/60 px-4 py-3 text-[13px] font-semibold leading-5 text-[#0E7490] dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-200">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#129BDC]" aria-hidden="true" />
                        <span>
                          <strong className="font-extrabold">Mẹo TADV: </strong>
                          {section.tadvTip}
                        </span>
                      </div>
                    ) : null}
                  </section>
                ))}
              </div>

              {/* Các câu của đề mẫu dùng tới bài này */}
              {sampleItems.length > 0 ? (
                <section className="mt-8 space-y-3">
                  <h3 className="text-[18px] leading-snug text-[#100F3E] dark:text-white sm:text-[20px]">
                    {lang === "vi"
                      ? sampleItems.length > 1
                        ? `${sampleItems.length} câu trong đề mẫu dùng bài này`
                        : "Câu này trong đề mẫu"
                      : "In the Sample Exam"}
                  </h3>
                  <TadvSampleWalkthrough
                    key={activeTopic.id}
                    items={sampleItems}
                    lang={lang}
                    currentTopicId={activeTopic.id}
                    onOpenTopic={selectTopic}
                  />
                </section>
              ) : null}

              {/* Common Mistakes for Beginners (Sai ❌ vs Đúng ✅) */}
              {activeTopic.commonMistakes && activeTopic.commonMistakes.length > 0 ? (
                <section className="mt-8 space-y-3">
                  <h3 className="flex items-center gap-2 text-[18px] text-[#100F3E] dark:text-white">
                    <AlertTriangle className="h-4 w-4 text-rose-500" aria-hidden="true" />
                    <span>
                      {lang === "vi"
                        ? "Lỗi người mất gốc hay sai"
                        : "Common Beginner Mistakes to Avoid"}
                    </span>
                  </h3>
                  <div className="space-y-3">
                    {activeTopic.commonMistakes.map((m, idx) => (
                      <div
                        key={idx}
                        className="rounded-[12px] border-2 border-[#E5E5E5] bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                      >
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <div className="rounded-[12px] border-2 border-rose-200/80 bg-rose-50/70 px-3 py-2 text-[13px] font-semibold text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
                            <span className="font-extrabold">✕ Sai: </span>
                            {m.wrong}
                          </div>
                          <div className="rounded-[12px] border-2 border-emerald-200/80 bg-emerald-50/70 px-3 py-2 text-[13px] font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
                            <span className="font-extrabold">✓ Đúng: </span>
                            {m.right}
                          </div>
                        </div>
                        <p className="mt-2 text-[12.5px] font-medium leading-5 text-slate-600 dark:text-slate-300">
                          <strong className="font-bold text-[#100F3E] dark:text-white">
                            Giải thích:{" "}
                          </strong>
                          {m.why}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {/* Interactive Practice Examples */}
              {activeTopic.practiceQuestions.length > 0 ? (
                <section
                  id="tadv-theory-practice"
                  aria-label="Ví dụ thực hành ngay"
                  className="mt-9 scroll-mt-24 rounded-[16px] border-2 border-sky-100 bg-[#F4FBFF] p-4 dark:border-sky-500/30 dark:bg-sky-950/20 sm:p-6"
                >
                  {(() => {
                    const questions = activeTopic.practiceQuestions
                    const answeredCount = questions.filter((q) => Boolean(pickedAnswers[q.id])).length
                    const correctCount = questions.filter(
                      (q) => pickedAnswers[q.id] === q.answer,
                    ).length

                    return (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#BAE6FD]/80 pb-4 dark:border-sky-500/20">
                          <div>
                            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1CB0F6] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                              <span>
                                {lang === "vi" ? "Ví dụ thực hành ngay" : "Interactive Practice"}
                              </span>
                            </div>
                            <h3 className="mt-2 text-[19px] leading-snug text-[#100F3E] dark:text-white sm:text-[21px]">
                              {lang === "vi"
                                ? "Luyện ngay với câu hỏi theo dạng đề thi"
                                : "Practise right away with exam-style questions"}
                            </h3>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-white px-3 py-1 text-[12px] font-extrabold text-[#129BDC] ring-1 ring-[#BAE6FD] dark:bg-slate-900 dark:text-sky-300 dark:ring-sky-500/30">
                              {lang === "vi" ? "Đúng" : "Score"}: {correctCount}/{questions.length}
                            </span>
                            {answeredCount > 0 ? (
                              <button
                                type="button"
                                onClick={() => resetCurrentPractice(questions)}
                                className="inline-flex items-center gap-1 rounded-full border-2 border-[#E5E5E5] bg-white px-3 py-1 text-[12px] font-bold text-slate-600 transition hover:border-[#1CB0F6] hover:text-[#129BDC] dark:border-white/15 dark:bg-slate-900 dark:text-slate-300"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{lang === "vi" ? "Làm lại" : "Reset"}</span>
                              </button>
                            ) : null}
                          </div>
                        </div>

                        <div className="mt-5 space-y-5">
                          {questions.map((q, qIdx) => {
                            const picked = pickedAnswers[q.id]
                            const isAnswered = Boolean(picked)
                            const isCorrect = picked === q.answer
                            const isTranscriptShown =
                              !q.isListening || Boolean(revealedTranscripts[q.id]) || isAnswered
                            const isSpeaking = speakingQuestionId === q.id

                            return (
                              <div
                                key={q.id}
                                className="rounded-[12px] border-2 border-[#E5E5E5] bg-white p-4 dark:border-white/10 dark:bg-slate-900 sm:p-5"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#129BDC] dark:text-sky-300">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E8F7FE] text-[11px] dark:bg-sky-500/20">
                                      {qIdx + 1}
                                    </span>
                                    <span>{q.sourceLabel}</span>
                                  </span>

                                  {q.isListening && q.contextText ? (
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => handleSpeak(q.id, q.contextText!)}
                                        className={cn(
                                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-bold transition",
                                          isSpeaking
                                            ? "bg-rose-500 text-white"
                                            : "bg-[#1CB0F6] text-white shadow-[0_2px_0_#189CD8] hover:bg-[#129BDC]",
                                        )}
                                      >
                                        {isSpeaking ? (
                                          <Square className="h-3 w-3" aria-hidden="true" />
                                        ) : (
                                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        )}
                                        <span>
                                          {isSpeaking
                                            ? lang === "vi"
                                              ? "Dừng nghe"
                                              : "Stop"
                                            : lang === "vi"
                                              ? "Nghe hội thoại mẫu"
                                              : "Play audio"}
                                        </span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setRevealedTranscripts((prev) => ({
                                            ...prev,
                                            [q.id]: !prev[q.id],
                                          }))
                                        }
                                        className="inline-flex items-center gap-1 rounded-full border-2 border-[#E5E5E5] bg-slate-50 px-2.5 py-1 text-[11.5px] font-bold text-slate-600 transition hover:border-[#1CB0F6] hover:text-[#129BDC] dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300"
                                      >
                                        {isTranscriptShown ? (
                                          <EyeOff className="h-3 w-3" aria-hidden="true" />
                                        ) : (
                                          <Eye className="h-3 w-3" aria-hidden="true" />
                                        )}
                                        <span>
                                          {isTranscriptShown
                                            ? lang === "vi"
                                              ? "Ẩn lời thoại"
                                              : "Hide script"
                                            : lang === "vi"
                                              ? "Xem lời thoại"
                                              : "Show script"}
                                        </span>
                                      </button>
                                    </div>
                                  ) : null}
                                </div>

                                {/* Optional Context (Transcript / Notice / Passage) */}
                                {q.contextText && isTranscriptShown ? (
                                  <div className="mt-3 rounded-[12px] border-2 border-[#E5E5E5] bg-slate-50/90 p-3.5 text-[13px] leading-6 text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200">
                                    {q.contextTitle ? (
                                      <p className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        {q.contextTitle}
                                      </p>
                                    ) : null}
                                    <p className="whitespace-pre-line">{q.contextText}</p>
                                  </div>
                                ) : null}

                                {/* Question Prompt */}
                                <p className="mt-3 text-[14.5px] font-bold leading-6 text-[#100F3E] dark:text-white">
                                  {q.question}
                                </p>

                                {/* Options */}
                                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                  {q.options.map((opt) => {
                                    const selected = picked === opt.key
                                    const correctOpt = opt.key === q.answer
                                    return (
                                      <button
                                        key={opt.key}
                                        type="button"
                                        onClick={() =>
                                          setPickedAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                                        }
                                        className={cn(
                                          "flex items-center justify-between gap-2 rounded-[12px] border-2 px-3.5 py-3 text-left text-[15px] font-bold leading-6 transition",
                                          !isAnswered &&
                                            "border-slate-200 bg-white text-slate-700 hover:border-[#1CB0F6] hover:bg-[#F0F9FF] dark:border-white/10 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-400",
                                          isAnswered &&
                                            correctOpt &&
                                            "border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-500/60 dark:bg-emerald-500/15 dark:text-emerald-200",
                                          isAnswered &&
                                            selected &&
                                            !correctOpt &&
                                            "border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500/60 dark:bg-rose-500/15 dark:text-rose-200",
                                          isAnswered &&
                                            !selected &&
                                            !correctOpt &&
                                            "border-slate-100 bg-slate-50/70 text-slate-400 dark:border-white/5 dark:bg-white/[0.02] dark:text-slate-500",
                                        )}
                                      >
                                        <span className="flex items-start gap-2">
                                          <span className="font-extrabold">{opt.key}.</span>
                                          <span>{opt.text}</span>
                                        </span>
                                        {isAnswered && correctOpt ? (
                                          <CheckCircle2
                                            className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                                            aria-hidden="true"
                                          />
                                        ) : null}
                                        {isAnswered && selected && !correctOpt ? (
                                          <XCircle
                                            className="h-4 w-4 shrink-0 text-rose-500"
                                            aria-hidden="true"
                                          />
                                        ) : null}
                                      </button>
                                    )
                                  })}
                                </div>

                                {/* Instant Explanation */}
                                {isAnswered ? (
                                  <div
                                    className={cn(
                                      "mt-3 rounded-[12px] border px-3.5 py-2.5 text-[13px] leading-5",
                                      isCorrect
                                        ? "border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200"
                                        : "border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200",
                                    )}
                                  >
                                    <p className="font-bold">
                                      {isCorrect
                                        ? lang === "vi"
                                          ? `Chính xác! Đáp án ${q.answer}`
                                          : `Correct! Answer ${q.answer}`
                                        : lang === "vi"
                                          ? `Chưa đúng — Đáp án đúng là ${q.answer}`
                                          : `Not quite — Correct answer is ${q.answer}`}
                                    </p>
                                    <p className="mt-1">{q.explanation}</p>
                                    <p className="mt-1 text-[12px] font-semibold opacity-85">
                                      → {q.theoryLink}
                                    </p>
                                  </div>
                                ) : null}
                              </div>
                            )
                          })}
                        </div>
                      </>
                    )
                  })()}
                </section>
              ) : null}

              {/* Action Footer: Apply to Roadmap / Mock Tests + Prev/Next */}
              <footer className="mt-9 space-y-5 border-t border-slate-100 pt-6 dark:border-white/10">
                <div className={cn(tadvBannerClass, "flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5")}>
                  <div className="flex items-start gap-3">
                    <Target className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[14px] font-extrabold">
                        {lang === "vi"
                          ? "Vừa học lý thuyết xong — áp dụng ngay vào bài tập!"
                          : "Apply this theory right away!"}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-white/90">
                        {lang === "vi"
                          ? "Luyện từng chặng trong Lộ trình hoặc bấm giờ thử sức với 1 Đề mẫu + 8 Bộ đề."
                          : "Practice stage-by-stage in Roadmap or test yourself with 1 Sample + 8 Mock sets."}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={onOpenRoadmap}
                      className="lp-btn lp-btn--secondary lp-btn--sm"
                    >
                      <span>{lang === "vi" ? "Vào Lộ trình" : "Open Roadmap"}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={onOpenTests}
                      className="lp-btn lp-btn--sm bg-white/15 text-white transition hover:bg-white/25"
                    >
                      <span>{lang === "vi" ? "Luyện tập" : "Practice"}</span>
                    </button>
                  </div>
                </div>

                {/* Prev / Next Topic Navigation */}
                <div className="flex items-center justify-between gap-3">
                  {prevTopic ? (
                    <button
                      type="button"
                      onClick={() => selectTopic(prevTopic.id)}
                      className="lp-btn lp-btn--secondary lp-btn--sm min-w-0"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0" />
                      <span className="truncate text-[14px] normal-case leading-normal tracking-normal">{prevTopic.shortTitle}</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  {nextTopic ? (
                    <button
                      type="button"
                      onClick={() => selectTopic(nextTopic.id)}
                      className="lp-btn lp-btn--secondary lp-btn--sm min-w-0"
                    >
                      <span className="truncate text-[14px] normal-case leading-normal tracking-normal">{nextTopic.shortTitle}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                  ) : null}
                </div>
              </footer>
        </article>
      </div>
    </div>
  )
}

function renderSidebarGroups(
  topics: TadvTheoryTopic[],
  activeTopicId: string,
  learnedIds: string[],
  onSelect: (id: string) => void,
) {
  return (
    <div className="space-y-4">
      {TADV_THEORY_GROUPS.map((group) => {
        const groupTopics = topics.filter((t) => t.groupId === group.id)
        if (groupTopics.length === 0) return null
        return (
          <div key={group.id}>
            <p className="px-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-slate-400">
              {group.label}
            </p>
            <div className="mt-1.5 space-y-0.5">
              {groupTopics.map((topic) => {
                const isActive = topic.id === activeTopicId
                const isDone = learnedIds.includes(topic.id)
                return (
                  <button
                    key={topic.id}
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => onSelect(topic.id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2.5 py-2 text-left text-[14px] font-bold transition",
                      isActive
                        ? "bg-sky-50 text-[#129BDC] dark:bg-sky-500/10 dark:text-sky-300"
                        : "text-slate-600 hover:bg-slate-100/80 hover:text-[#100F3E] dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white",
                    )}
                  >
                    <span className="truncate">{topic.shortTitle}</span>
                    {isDone ? (
                      <CheckCircle2
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-emerald-500"
                      />
                    ) : null}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
