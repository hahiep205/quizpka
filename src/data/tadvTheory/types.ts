export type TadvTheoryGroupId =
  | "overview"
  | "foundations"
  | "grammar"
  | "vocabulary"
  | "skills"

export type TadvTheoryTable = {
  caption?: string
  headers: string[]
  rows: string[][]
}

export type TadvTheoryExample = {
  en: string
  vi: string
  note?: string
}

export type TadvCommonMistake = {
  wrong: string
  right: string
  why: string
}

type AnswerKey = "A" | "B" | "C" | "D"

export type TadvTheoryPracticeQuestion = {
  id: string
  sourceLabel: string
  partNumber: number
  contextTitle?: string
  contextText?: string
  isListening?: boolean
  question: string
  options: Array<{ key: AnswerKey; text: string }>
  answer: AnswerKey
  explanation: string
  theoryLink: string
}

export type TadvTheorySection = {
  id: string
  heading: string
  summary?: string
  formulas?: string[]
  bullets?: string[]
  table?: TadvTheoryTable
  examples?: TadvTheoryExample[]
  tadvTip?: string
}

export type TadvTheoryTopic = {
  id: string
  groupId: TadvTheoryGroupId
  title: string
  shortTitle: string
  subtitle: string
  readMinutes: number
  targetParts: number[]
  curatedNote: string
  /** Giải thích đời thường dễ hiểu nhất cho người mới bắt đầu / mất gốc */
  beginnerGuide: string
  /** Các lỗi sai hay gặp (Sai vs Đúng) */
  commonMistakes?: TadvCommonMistake[]
  /** Các câu của Đề mẫu được giải lại ngay trong chủ đề này (tadvSampleWalkthrough) */
  sampleQuestions?: number[]
  sections: TadvTheorySection[]
  practiceQuestions: TadvTheoryPracticeQuestion[]
}

export type TadvTheoryGroup = {
  id: TadvTheoryGroupId
  label: string
  description: string
}

const ANSWER_KEYS: AnswerKey[] = ["A", "B", "C", "D"]

/**
 * Câu luyện tự soạn cho trang Lý thuyết. Các file trong thư mục này nằm trong bản build
 * công khai: tuyệt đối không chép nội dung từ bộ đề trả phí (test02–test09).
 */
export function ownQuestion(input: {
  id: string
  part: number
  question: string
  options: string[]
  answer: AnswerKey
  explanation: string
  review: string
  contextTitle?: string
  contextText?: string
  isListening?: boolean
}): TadvTheoryPracticeQuestion {
  return {
    id: `own-${input.id}`,
    sourceLabel: input.part > 0 ? `Part ${input.part} · Câu luyện` : "Nền tảng · Câu luyện",
    partNumber: input.part,
    contextTitle: input.contextTitle,
    contextText: input.contextText,
    isListening: input.isListening,
    question: input.question,
    options: input.options.map((text, idx) => ({ key: ANSWER_KEYS[idx], text })),
    answer: input.answer,
    explanation: input.explanation,
    theoryLink: input.review,
  }
}

/** Tạo nhanh các câu luyện của một bài: cùng tiền tố id, cùng Part, cùng chỗ cần ôn lại. */
export function quizFor(prefix: string, part: number, review: string) {
  return (
    no: number,
    question: string,
    options: string[],
    answer: AnswerKey,
    explanation: string,
    context?: { title: string; text: string; listening?: boolean },
  ): TadvTheoryPracticeQuestion =>
    ownQuestion({
      id: `${prefix}-${no}`,
      part,
      question,
      options,
      answer,
      explanation,
      review,
      contextTitle: context?.title,
      contextText: context?.text,
      isListening: context?.listening,
    })
}
