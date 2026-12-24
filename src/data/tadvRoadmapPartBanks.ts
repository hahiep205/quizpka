export type TadvRoadmapBankKey = "sample" | "practice1" | "practice2"

export type TadvRawBankQuestion = {
  id: number
  question: string
  options: Record<string, string>
  answer: string
  explainAnswer?: string | null
  transcript?: string | null
  imageUrl?: string | null
  /** Full text shown in the image, for screen readers. */
  imageAlt?: string | null
}

export type TadvRawBankPart = {
  partNumber: number
  partTitle: string
  instruction?: string | null
  audioUrl?: string | null
  imageUrl?: string | null
  passage?: string | null
  questions: TadvRawBankQuestion[]
}

export type TadvRawBank = {
  title: string
  totalParts: number
  totalQuestions: number
  parts: TadvRawBankPart[]
}

/**
 * Self-written, publicly downloadable banks. Never import a paid set (test02-test09) here:
 * anything imported ends up in the public build.
 */
const BANK_LOADERS: Record<TadvRoadmapBankKey, () => Promise<{ default: unknown }>> = {
  sample: () => import("./tadvRoadmapBanks/sample.json"),
  practice1: () => import("./tadvRoadmapBanks/practice1.json"),
  practice2: () => import("./tadvRoadmapBanks/practice2.json"),
}

/** Audio and notice images of the two practice banks, keyed by file name (resolved to built URLs). */
const PRACTICE_MEDIA = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>("./tadvRoadmapBanks/media/*", {
      eager: true,
      import: "default",
      query: "?url&no-inline",
    }),
  ).map(([path, url]) => [path.slice(path.lastIndexOf("/") + 1), url]),
)

function resolveMedia(value?: string | null) {
  return value ? (PRACTICE_MEDIA[value] ?? value) : value
}

export async function loadTadvRoadmapPart(
  bankKey: TadvRoadmapBankKey,
  partNumber: number,
): Promise<TadvRawBankPart | null> {
  const bank = (await BANK_LOADERS[bankKey]()).default as TadvRawBank
  const part = bank.parts.find((p) => p.partNumber === partNumber)
  if (!part) return null
  return {
    ...part,
    audioUrl: resolveMedia(part.audioUrl),
    questions: part.questions.map((q) => ({ ...q, imageUrl: resolveMedia(q.imageUrl) })),
  }
}

export function cleanExplainText(text?: string | null): string {
  if (!text) return ""
  return text.replace(/\[cite:\s*\d+\]/gi, "").trim()
}
