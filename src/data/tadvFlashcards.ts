import type { LocalizedText } from "@/data/subjects"

export type TadvFlashcard = {
  id: string
  stageId: string
  partLabel: string
  term: string
  ipa: string
  pos: string
  meaningVi: string
  usage: string
  exampleEn: string
  exampleVi: string
  custom?: boolean
}

export type TadvCardProgress = {
  status: "due" | "mastered"
  starred?: boolean
  reviews: number
  updatedAt: string
}

export type TadvStudyState = {
  cards: Record<string, TadvCardProgress>
  customCards: TadvFlashcard[]
  stageStars: Record<string, number> // 0..3 stars per stage
  streakDays: string[] // YYYY-MM-DD dates studied
  scratchpad: string
  fontSize: "sm" | "md" | "lg"
}

export type GrowthStageInfo = {
  index: number
  name: LocalizedText
  minXp: number
  nextXp: number | null
  emoji: string
}

export const TADV_GROWTH_STAGES: GrowthStageInfo[] = [
  { index: 1, name: { en: "Seed", vi: "Hạt giống" }, minXp: 0, nextXp: 300, emoji: "🌱" },
  { index: 2, name: { en: "Sprout", vi: "Nảy mầm" }, minXp: 300, nextXp: 700, emoji: "🌿" },
  { index: 3, name: { en: "Growing Stem", vi: "Phát triển thân" }, minXp: 700, nextXp: 1200, emoji: "🪴" },
  { index: 4, name: { en: "Branching", vi: "Phân cành" }, minXp: 1200, nextXp: 1800, emoji: "🌳" },
  { index: 5, name: { en: "Full Leaves", vi: "Ra lá" }, minXp: 1800, nextXp: 2500, emoji: "🍃" },
  { index: 6, name: { en: "Fruitful", vi: "Kết trái" }, minXp: 2500, nextXp: null, emoji: "🏆" },
]

export const tadvCoreFlashcards: TadvFlashcard[] = [
  // Stage 2 — Part 1 Listening
  {
    id: "fc-p1-1",
    stageId: "stage-2",
    partLabel: "Part 1 • Listening",
    term: "half an hour",
    ipa: "/hɑːf ən ˈaʊə(r)/",
    pos: "phrase",
    meaningVi: "nửa tiếng (30 phút)",
    usage: "for half an hour / in half an hour",
    exampleEn: "I'll be at the dentist's for ___.",
    exampleVi: "Mình sẽ ở phòng khám nha khoa trong nửa tiếng.",
  },
  {
    id: "fc-p1-2",
    stageId: "stage-2",
    partLabel: "Part 1 • Listening",
    term: "delayed",
    ipa: "/dɪˈleɪd/",
    pos: "adj",
    meaningVi: "bị trễ, bị hoãn (tàu/xe/chuyến bay)",
    usage: "be delayed by + time",
    exampleEn: "The last time we took the train, it was ___.",
    exampleVi: "Lần trước bọn mình đi tàu, chuyến tàu bị trễ.",
  },
  {
    id: "fc-p1-3",
    stageId: "stage-2",
    partLabel: "Part 1 • Listening",
    term: "actually",
    ipa: "/ˈæktʃuəli/",
    pos: "adv",
    meaningVi: "thực ra là (tín hiệu đổi ý trong Part 1)",
    usage: "Actually, let's do Tuesday instead.",
    exampleEn: "___, I'm not free on Thursday — let's meet Tuesday.",
    exampleVi: "Thực ra thứ Năm mình bận rồi — gặp nhau thứ Ba nhé.",
  },
  // Stage 3 — Part 2 Listening
  {
    id: "fc-p2-1",
    stageId: "stage-3",
    partLabel: "Part 2 • Listening",
    term: "advertisement",
    ipa: "/ədˈvɜːtɪsmənt/",
    pos: "n",
    meaningVi: "mẩu quảng cáo (trên báo, tạp chí, web)",
    usage: "see an advertisement for sth",
    exampleEn: "He saw a magazine ___ for the computer game.",
    exampleVi: "Cậu ấy thấy một mẩu quảng cáo tạp chí về trò chơi máy tính.",
  },
  {
    id: "fc-p2-2",
    stageId: "stage-3",
    partLabel: "Part 2 • Listening",
    term: "find out",
    ipa: "/faɪnd aʊt/",
    pos: "phrasal v",
    meaningVi: "tìm ra, biết được thông tin",
    usage: "find out about sth / find out if...",
    exampleEn: "Where did Louis first ___ about the game?",
    exampleVi: "Louis biết về trò chơi đó lần đầu ở đâu?",
  },
  {
    id: "fc-p2-3",
    stageId: "stage-3",
    partLabel: "Part 2 • Listening",
    term: "complain",
    ipa: "/kəmˈpleɪn/",
    pos: "v",
    meaningVi: "phàn nàn, kêu ca",
    usage: "complain about sth",
    exampleEn: "What does he ___ about the new game?",
    exampleVi: "Cậu ấy phàn nàn điều gì về trò chơi mới?",
  },
  // Stage 4 — Part 3 Grammar
  {
    id: "fc-p3-1",
    stageId: "stage-4",
    partLabel: "Part 3 • Grammar",
    term: "since",
    ipa: "/sɪns/",
    pos: "prep/conj",
    meaningVi: "kể từ khi (dấu hiệu Hiện tại hoàn thành)",
    usage: "have/has + V3 + since + mốc thời gian",
    exampleEn: "She has lived in Hanoi ___ 2021.",
    exampleVi: "Cô ấy đã sống ở Hà Nội kể từ năm 2021.",
  },
  {
    id: "fc-p3-2",
    stageId: "stage-4",
    partLabel: "Part 3 • Grammar",
    term: "enjoy",
    ipa: "/ɪnˈdʒɔɪ/",
    pos: "v",
    meaningVi: "thích thú (+ V-ing, không dùng to-V)",
    usage: "enjoy + V-ing",
    exampleEn: "Most students ___ practicing with flashcards.",
    exampleVi: "Hầu hết sinh viên thích ôn tập bằng thẻ ghi nhớ.",
  },
  {
    id: "fc-p3-3",
    stageId: "stage-4",
    partLabel: "Part 3 • Grammar",
    term: "although",
    ipa: "/ɔːlˈðəʊ/",
    pos: "conj",
    meaningVi: "mặc dù (+ mệnh đề S + V)",
    usage: "Although + S + V, S + V",
    exampleEn: "___ it rained lightly, eighty people came to the party.",
    exampleVi: "Mặc dù trời mưa nhẹ, 80 người vẫn tới dự tiệc.",
  },
  // Stage 5 — Part 4 Vocabulary
  {
    id: "fc-p4-1",
    stageId: "stage-5",
    partLabel: "Part 4 • Vocabulary",
    term: "lifestyle",
    ipa: "/ˈlaɪfstaɪl/",
    pos: "n",
    meaningVi: "lối sống, thói quen sinh hoạt",
    usage: "healthy lifestyle / active lifestyle",
    exampleEn: "My new ___ includes walking to work and eating vegetables.",
    exampleVi: "Lối sống mới của tôi gồm đi bộ đi làm và ăn nhiều rau.",
  },
  {
    id: "fc-p4-2",
    stageId: "stage-5",
    partLabel: "Part 4 • Vocabulary",
    term: "pay attention",
    ipa: "/peɪ əˈtenʃn/",
    pos: "collocation",
    meaningVi: "chú ý, tập trung vào",
    usage: "pay attention to sth/sb",
    exampleEn: "Please ___ to the instructions before starting.",
    exampleVi: "Vui lòng chú ý hướng dẫn trước khi bắt đầu.",
  },
  {
    id: "fc-p4-3",
    stageId: "stage-5",
    partLabel: "Part 4 • Vocabulary",
    term: "make a decision",
    ipa: "/meɪk ə dɪˈsɪʒn/",
    pos: "collocation",
    meaningVi: "đưa ra quyết định (dùng MAKE, không dùng DO)",
    usage: "make a decision about sth",
    exampleEn: "She needs more time to ___ about her major.",
    exampleVi: "Cô ấy cần thêm thời gian để quyết định chuyên ngành.",
  },
  {
    id: "fc-p4-4",
    stageId: "stage-5",
    partLabel: "Part 4 • Vocabulary",
    term: "interested in",
    ipa: "/ˈɪntrəstɪd ɪn/",
    pos: "adj + prep",
    meaningVi: "hứng thú, quan tâm tới",
    usage: "be interested in + N / V-ing",
    exampleEn: "He is really ___ learning foreign languages.",
    exampleVi: "Cậu ấy rất hứng thú với việc học ngoại ngữ.",
  },
  {
    id: "fc-p4-5",
    stageId: "stage-5",
    partLabel: "Part 4 • Vocabulary",
    term: "take part in",
    ipa: "/teɪk pɑːt ɪn/",
    pos: "collocation",
    meaningVi: "tham gia vào (= participate in)",
    usage: "take part in an activity / event",
    exampleEn: "Over 500 students will ___ the English club.",
    exampleVi: "Hơn 500 sinh viên sẽ tham gia câu lạc bộ Tiếng Anh.",
  },
  // Stage 6 — Part 5 Notices & Signs
  {
    id: "fc-p5-1",
    stageId: "stage-6",
    partLabel: "Part 5 • Notices",
    term: "time off",
    ipa: "/taɪm ɒf/",
    pos: "n phrase",
    meaningVi: "thời gian nghỉ phép (nghỉ làm / nghỉ học)",
    usage: "have time off / take a week off",
    exampleEn: "Elsa will ask her boss if she can have ___ next month.",
    exampleVi: "Elsa sẽ hỏi sếp xem tháng sau có xin nghỉ phép được không.",
  },
  {
    id: "fc-p5-2",
    stageId: "stage-6",
    partLabel: "Part 5 • Notices",
    term: "not allowed",
    ipa: "/nɒt əˈlaʊd/",
    pos: "phrase",
    meaningVi: "không được phép (= mustn't / NO + V-ing)",
    usage: "be not allowed to + V0",
    exampleEn: "Visitors are ___ to take photos inside the museum.",
    exampleVi: "Khách tham quan không được phép chụp ảnh trong bảo tàng.",
  },
  {
    id: "fc-p5-3",
    stageId: "stage-6",
    partLabel: "Part 5 • Notices",
    term: "reusable",
    ipa: "/ˌriːˈjuːzəbl/",
    pos: "adj",
    meaningVi: "có thể tái sử dụng",
    usage: "reusable cup / reusable bag",
    exampleEn: "Free coffee if you bring your own ___ cup.",
    exampleVi: "Miễn phí cà phê nếu bạn mang theo cốc tái sử dụng cá nhân.",
  },
  // Stage 7 — Part 6 Reading
  {
    id: "fc-p6-1",
    stageId: "stage-7",
    partLabel: "Part 6 • Reading",
    term: "surprised",
    ipa: "/səˈpraɪzd/",
    pos: "adj",
    meaningVi: "ngạc nhiên (= amazed / couldn't believe)",
    usage: "be surprised by / that...",
    exampleEn: "Will was ___ when his father suggested a street party.",
    exampleVi: "Will rất ngạc nhiên khi bố cậu đề xuất tổ chức tiệc phố.",
  },
  {
    id: "fc-p6-2",
    stageId: "stage-7",
    partLabel: "Part 6 • Reading",
    term: "however",
    ipa: "/haʊˈevə(r)/",
    pos: "adv",
    meaningVi: "tuy nhiên (tín hiệu đảo chiều ý trong bài đọc)",
    usage: "Sentence 1. However, Sentence 2.",
    exampleEn: "It rained at first. ___, the sun came out by 2 p.m.",
    exampleVi: "Lúc đầu trời mưa. Tuy nhiên, nắng đã lên vào lúc 2 giờ chiều.",
  },
  {
    id: "fc-p6-3",
    stageId: "stage-7",
    partLabel: "Part 6 • Reading",
    term: "suggest",
    ipa: "/səˈdʒest/",
    pos: "v",
    meaningVi: "đề xuất, gợi ý (+ V-ing)",
    usage: "suggest + V-ing / suggest that...",
    exampleEn: "His dad was the one who ___ed organizing the party.",
    exampleVi: "Bố cậu ấy chính là người đề xuất tổ chức bữa tiệc.",
  },
]

const TADV_STUDY_STATE_KEY = "quizpka-tadv-study-state-v1"

export function getTodayDateKey(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

export function getDefaultStudyState(): TadvStudyState {
  const initialCards: Record<string, TadvCardProgress> = {}
  // Seed first 5 cards as "due" so learners immediately see an active SRS review queue
  for (const card of tadvCoreFlashcards.slice(0, 5)) {
    initialCards[card.id] = {
      status: "due",
      starred: false,
      reviews: 0,
      updatedAt: new Date().toISOString(),
    }
  }
  return {
    cards: initialCards,
    customCards: [],
    stageStars: {},
    streakDays: [],
    scratchpad: "",
    fontSize: "md",
  }
}

export function readTadvStudyState(userId?: string): TadvStudyState {
  try {
    const key = userId ? `${TADV_STUDY_STATE_KEY}:${userId}` : TADV_STUDY_STATE_KEY
    const raw = localStorage.getItem(key)
    if (!raw) return getDefaultStudyState()
    const parsed = JSON.parse(raw) as Partial<TadvStudyState>
    if (!parsed || typeof parsed !== "object") return getDefaultStudyState()
    return {
      cards: parsed.cards && typeof parsed.cards === "object" ? parsed.cards : getDefaultStudyState().cards,
      customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
      stageStars: parsed.stageStars && typeof parsed.stageStars === "object" ? parsed.stageStars : {},
      streakDays: Array.isArray(parsed.streakDays)
        ? parsed.streakDays.filter((d): d is string => typeof d === "string")
        : [],
      scratchpad: typeof parsed.scratchpad === "string" ? parsed.scratchpad : "",
      fontSize: parsed.fontSize === "sm" || parsed.fontSize === "lg" ? parsed.fontSize : "md",
    }
  } catch {
    return getDefaultStudyState()
  }
}

export function writeTadvStudyState(state: TadvStudyState, userId?: string): void {
  try {
    const key = userId ? `${TADV_STUDY_STATE_KEY}:${userId}` : TADV_STUDY_STATE_KEY
    localStorage.setItem(key, JSON.stringify(state))
  } catch { /* best-effort */ }
}

export function recordStudyActivityToday(streakDays: string[]): string[] {
  const today = getTodayDateKey()
  if (streakDays.includes(today)) return streakDays
  return [...streakDays, today].slice(-60)
}

export function computeConsecutiveStreak(streakDays: string[]): number {
  if (streakDays.length === 0) return 0
  const set = new Set(streakDays)
  const d = new Date()
  let count = 0
  // If user hasn't studied today yet, check starting from yesterday so active streak stays visible
  const todayKey = getTodayDateKey()
  if (!set.has(todayKey)) {
    d.setDate(d.getDate() - 1)
  }
  while (true) {
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
    if (!set.has(key)) break
    count++
    d.setDate(d.getDate() - 1)
  }
  return count
}

export function computeTadvXp({
  completedStagesCount,
  totalStars,
  masteredCardsCount,
  attemptsCount,
}: {
  completedStagesCount: number
  totalStars: number
  masteredCardsCount: number
  attemptsCount: number
}): { xp: number; stage: GrowthStageInfo; nextStage: GrowthStageInfo | null; percentToNext: number; xpRemaining: number } {
  const xp = completedStagesCount * 200 + totalStars * 40 + masteredCardsCount * 35 + attemptsCount * 150
  let current = TADV_GROWTH_STAGES[0]
  for (const s of TADV_GROWTH_STAGES) {
    if (xp >= s.minXp) current = s
  }
  const nextStage = TADV_GROWTH_STAGES.find((s) => s.index === current.index + 1) ?? null
  if (!nextStage) {
    return { xp, stage: current, nextStage: null, percentToNext: 100, xpRemaining: 0 }
  }
  const span = nextStage.minXp - current.minXp
  const progress = Math.max(0, Math.min(100, Math.round(((xp - current.minXp) / span) * 100)))
  return {
    xp,
    stage: current,
    nextStage,
    percentToNext: progress,
    xpRemaining: Math.max(0, nextStage.minXp - xp),
  }
}
