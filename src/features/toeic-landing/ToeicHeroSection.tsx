import { useEffect, useRef, useState } from "react"
import { BookOpen, CheckCircle2, Eye, Headphones, Pause, Play, RefreshCw, Sparkles, Volume2, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { toeicSubdomainData } from "@/data/toeicSubdomainData"
import type { ToeicCopy } from "./toeicCopy"

type StudioTab = "quiz" | "vocab" | "dictation"

function CheckNoteIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      className="shrink-0 text-[#1CB0F6]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
    >
      <path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z" />
      <path d="M8 12.5L10.5 15L16 9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ToeicInteractiveStudio({ t }: { t: ToeicCopy }) {
  const [tab, setTab] = useState<StudioTab>("quiz")

  // Quiz state
  const [qIdx, setQIdx] = useState(0)
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null)
  const question = toeicSubdomainData.sampleQuestions[qIdx]

  // Vocab state
  const [wIdx, setWIdx] = useState(0)
  const [showMeaning, setShowMeaning] = useState(true)
  const word = toeicSubdomainData.sampleWords[wIdx]

  // Dictation state
  const [dIdx, setDIdx] = useState(0)
  const [revealDict, setRevealDict] = useState(false)
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const stopTimerRef = useRef<number | null>(null)
  const dict = toeicSubdomainData.sampleDictation[dIdx]

  const stopAudio = () => {
    if (stopTimerRef.current !== null) {
      window.clearTimeout(stopTimerRef.current)
      stopTimerRef.current = null
    }
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setPlaying(false)
  }

  useEffect(() => {
    return () => stopAudio()
  }, [tab, dIdx])

  const handleToggleDictAudio = () => {
    if (!dict) return
    if (playing) {
      stopAudio()
      return
    }
    try {
      if (!audioRef.current || audioRef.current.src !== dict.audio_url) {
        audioRef.current = new Audio(dict.audio_url)
      }
      const audio = audioRef.current
      const startSec = Math.max(0, dict.audio_start_ms / 1000)
      const durationMs = Math.max(800, dict.audio_end_ms - dict.audio_start_ms)
      audio.currentTime = startSec
      void audio.play().then(() => {
        setPlaying(true)
        stopTimerRef.current = window.setTimeout(() => {
          stopAudio()
        }, durationMs + 150)
      }).catch(() => {
        setPlaying(false)
      })
    } catch {
      setPlaying(false)
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-[540px] rounded-[20px] border-2 border-[#E5E5E5] bg-white p-4 shadow-[0_6px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_6px_0_rgba(0,0,0,0.45)] sm:p-5">
      {/* Studio header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-white/10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7FE] px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
          <Sparkles className="h-3.5 w-3.5" />
          {t.studio.badge}
        </span>
        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          {(
            [
              { key: "quiz", label: t.studio.tabQuiz },
              { key: "vocab", label: t.studio.tabVocab },
              { key: "dictation", label: t.studio.tabDictation },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={cn(
                "rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition-all",
                tab === item.key
                  ? "bg-white text-[#100F3E] shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Part 5 Quiz */}
      {tab === "quiz" && question ? (
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>TOEIC Part 5 • {qIdx + 1}/{toeicSubdomainData.sampleQuestions.length}</span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              ETS 2028
            </span>
          </div>
          <p className="mt-2.5 text-[14px] font-bold leading-6 text-[#100F3E] dark:text-white sm:text-[15px]">
            {question.prompt}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {question.choices.map((choice, idx) => {
              const isSelected = selectedChoice === idx
              const isCorrect = idx === question.correct_index
              const answered = selectedChoice !== null
              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setSelectedChoice(idx)}
                  className={cn(
                    "flex items-center gap-2 rounded-xl border-2 px-3 py-2.5 text-left text-[13px] font-bold transition-all",
                    !answered && "border-[#E5E5E5] bg-slate-50/70 text-slate-700 hover:border-[#1CB0F6] hover:bg-[#E8F7FE]/50 dark:border-white/10 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-sky-400",
                    answered && isCorrect && "border-[#22c55e] bg-[#f0fdf4] text-[#15803d] dark:border-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-300",
                    answered && isSelected && !isCorrect && "border-[#ef4444] bg-red-50 text-red-700 dark:border-red-500 dark:bg-red-500/15 dark:text-red-300",
                    answered && !isSelected && !isCorrect && "border-[#E5E5E5] opacity-60 dark:border-white/10",
                  )}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white text-[11px] font-black shadow-xs dark:bg-slate-900">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="truncate">{choice}</span>
                </button>
              )
            })}
          </div>
          {selectedChoice !== null ? (
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-5 dark:border-white/10 dark:bg-slate-800/70">
              <div className="flex items-center gap-1.5 font-extrabold">
                {selectedChoice === question.correct_index ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    {t.studio.correct}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-red-600 dark:text-red-400">
                    <XCircle className="h-4 w-4" />
                    {t.studio.incorrect}
                  </span>
                )}
              </div>
              <p className="mt-1 font-medium text-slate-600 dark:text-slate-300">{question.explanation}</p>
            </div>
          ) : null}
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setSelectedChoice(null)
                setQIdx((prev) => (prev + 1) % toeicSubdomainData.sampleQuestions.length)
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#E8F7FE] px-3 py-1.5 text-xs font-extrabold text-[#129BDC] transition hover:bg-[#d5f0fd] dark:bg-sky-500/15 dark:text-sky-300"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {t.studio.nextQuestion}
            </button>
          </div>
        </div>
      ) : null}

      {/* Tab 2: Vocab IPA */}
      {tab === "vocab" && word ? (
        <div className="mt-4">
          <div className="rounded-2xl border-2 border-[#E5E5E5] bg-slate-50/70 p-4 dark:border-white/10 dark:bg-slate-800/50">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-black text-[#100F3E] dark:text-white">{word.word}</h3>
                  <span className="rounded-md bg-[#E8F7FE] px-2 py-0.5 text-[11px] font-extrabold text-[#129BDC] dark:bg-sky-500/15 dark:text-sky-300">
                    {word.pos}
                  </span>
                </div>
                <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400">{word.ipa}</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#1CB0F6] shadow-xs dark:bg-slate-900">
                <BookOpen className="h-4 w-4" />
              </span>
            </div>

            {showMeaning ? (
              <div className="mt-3 border-t border-slate-200/80 pt-3 dark:border-white/10">
                <p className="text-sm font-extrabold text-[#129BDC] dark:text-sky-300">{word.meaning_vi}</p>
                <p className="mt-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  “{word.example_en}”
                </p>
                {word.example_vi ? (
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{word.example_vi}</p>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setShowMeaning((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
            >
              <Eye className="h-3.5 w-3.5" />
              {showMeaning ? t.studio.hideMeaning : t.studio.flipMeaning}
            </button>
            <button
              type="button"
              onClick={() => setWIdx((prev) => (prev + 1) % toeicSubdomainData.sampleWords.length)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#E8F7FE] px-3 py-1.5 text-xs font-extrabold text-[#129BDC] hover:bg-[#d5f0fd] dark:bg-sky-500/15 dark:text-sky-300"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {t.studio.nextWord}
            </button>
          </div>
        </div>
      ) : null}

      {/* Tab 3: Dictation */}
      {tab === "dictation" && dict ? (
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Headphones className="h-3.5 w-3.5 text-[#1CB0F6]" />
              Part {dict.part} Dictation
            </span>
            <span>
              {(dict.audio_start_ms / 1000).toFixed(1)}s – {(dict.audio_end_ms / 1000).toFixed(1)}s
            </span>
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-2xl border-2 border-[#E5E5E5] bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
            <button
              type="button"
              onClick={handleToggleDictAudio}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1CB0F6] text-white shadow-[0_3px_0_#189CD8] transition active:translate-y-0.5"
              aria-label={playing ? t.studio.stopAudio : t.studio.playAudio}
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
            </button>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap gap-1.5 text-[14px] font-extrabold text-[#100F3E] dark:text-white">
                {dict.tokens.map((tok, i) =>
                  tok.blank && !revealDict ? (
                    <span
                      key={`${tok.w}-${i}`}
                      className="inline-block min-w-[54px] rounded-md border-b-2 border-[#1CB0F6] bg-[#E8F7FE] px-2 text-center text-transparent select-none dark:bg-sky-500/20"
                    >
                      {tok.w}
                    </span>
                  ) : (
                    <span
                      key={`${tok.w}-${i}`}
                      className={tok.blank ? "rounded-md bg-emerald-100 px-1.5 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300" : ""}
                    >
                      {tok.w}
                    </span>
                  ),
                )}
              </p>
              {revealDict ? (
                <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {dict.translation_vi}
                </p>
              ) : (
                <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                  <Volume2 className="h-3.5 w-3.5" />
                  {t.studio.playAudio}
                </p>
              )}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setRevealDict((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
            >
              <Eye className="h-3.5 w-3.5" />
              {t.studio.revealAnswer}
            </button>
            <button
              type="button"
              onClick={() => {
                stopAudio()
                setRevealDict(false)
                setDIdx((prev) => (prev + 1) % toeicSubdomainData.sampleDictation.length)
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#E8F7FE] px-3 py-1.5 text-xs font-extrabold text-[#129BDC] hover:bg-[#d5f0fd] dark:bg-sky-500/15 dark:text-sky-300"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {t.studio.nextSentence}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export function ToeicHeroSection({ t }: { t: ToeicCopy }) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-76px)] w-full flex-col justify-center"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-center px-6 py-10 sm:py-12 md:py-8 lg:px-8 max-[479px]:px-4 2xl:max-w-[1200px]">
        <div className="lp-eyebrow-wrap">
          <div className="lp-eyebrow lp-eyebrow-blue">
            <span>{t.hero.eyebrowBadge}</span>
            <span>{t.hero.eyebrowText}</span>
          </div>
        </div>

        <div className="grid w-full items-center gap-10 sm:gap-12 md:gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8 max-[479px]:gap-8">
          <div className="mx-auto w-full max-w-[620px] min-w-0 lg:mx-0">
            <h1 className="lp-heading">
              {t.hero.titleLine1}
              <br />
              {t.hero.titleLine2}{" "}
              <span className="name-logo">{t.brand}</span>
            </h1>

            <p className="lp-subheading mt-2">{t.hero.desc}</p>

            <div className="lp-cta-row mt-9 max-[479px]:flex-col max-[479px]:items-stretch">
              <button
                type="button"
                className="lp-btn lp-btn--primary max-[479px]:w-full"
                onClick={() => {
                  document.getElementById("tests")?.scrollIntoView({ behavior: "smooth", block: "start" })
                }}
              >
                {t.hero.primaryCta}
              </button>
              <button
                type="button"
                className="lp-btn lp-btn--secondary max-[479px]:w-full"
                onClick={() => {
                  document.getElementById("roadmap")?.scrollIntoView({ behavior: "smooth", block: "start" })
                }}
              >
                {t.hero.secondaryCta}
              </button>
            </div>

            <div className="lp-note mt-7 flex items-center gap-2.5">
              <CheckNoteIcon />
              <span>{t.hero.note1}</span>
            </div>
            <div className="lp-note mt-2 flex items-center gap-2.5">
              <CheckNoteIcon />
              <span>{t.hero.note2}</span>
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-end">
            <ToeicInteractiveStudio t={t} />
          </div>
        </div>
      </div>
    </section>
  )
}
