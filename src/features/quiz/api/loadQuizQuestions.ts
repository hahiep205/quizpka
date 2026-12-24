import type { QuizSetupValues } from "@/components/QuizSetupModal"
import { filterQuestionsBySubjectChapter, hasChapterSupport } from "@/data/subjectChapters"
import type { ExamPaper, Subject } from "@/data/subjects"
import { parseTadvPaidPartNumber, tadvPaidExamOptions } from "@/data/tadvPaidExams"
import type { ToeicScope } from "@/data/toeic"
import { downloadFreeBank } from "@/features/quiz/api/freeBankStorage"
import { loadPaidBank } from "@/features/quiz/api/paidBank"
import { buildFallbackQuestions, mapBankQuestions } from "@/features/quiz/lib/quizHelpers"
import { adaptTadvBank } from "@/features/quiz/lib/tadvHelpers"
import { parseQuestionBank, QuestionBankDataError } from "@/features/quiz/lib/questionBankSchema"
import { loadToeicQuestions } from "@/features/quiz/lib/toeicHelpers"
import type { BankFile, BankPart, Question } from "@/features/quiz/model/quiz.types"
import { toBankUrl } from "@/lib/mediaUrl"

async function fetchBank(path: string, signal: AbortSignal): Promise<BankFile> {
  let response: Response
  try {
    response = await fetch(toBankUrl(path), { signal })
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error
    throw new QuestionBankDataError(path, `network request failed: ${error instanceof Error ? error.message : String(error)}`)
  }
  if (!response.ok) throw new QuestionBankDataError(path, `request returned HTTP ${response.status}`)
  let json: unknown
  try {
    json = await response.json()
  } catch {
    throw new QuestionBankDataError(path, "response is not valid JSON")
  }
  return parseQuestionBank(json, path)
}

function combineBanks(banks: BankFile[]): BankFile {
  const parts = banks.flatMap((bank) =>
    (bank.parts ?? []).map((part): BankPart => ({
      ...part,
      section: bank.title?.includes("Nghe") ? "Listening" : "Reading",
    }))
  )
  // General banks (questions rather than parts) are merged into one list.
  // Prefix each question id with its bank index so duplicate source ids across
  // split files never collide in the quiz UI.
  const questions = banks.flatMap((bank, bankIndex) =>
    (bank.questions ?? []).map((question) => ({
      ...question,
      id: `${bankIndex}-${question.id}`,
    }))
  )
  return { parts: parts.length ? parts : undefined, questions: questions.length ? questions : undefined }
}

type LoadQuizQuestionsInput = {
  subject: Subject
  exam: ExamPaper
  setup: QuizSetupValues
  chapterId?: string
  toeicScope?: ToeicScope
  signal: AbortSignal
}

export async function loadQuizQuestions({ subject, exam, setup, chapterId, toeicScope, signal }: LoadQuizQuestionsInput): Promise<Question[]> {
  let questions: Question[]
  if (subject.id === "toeic" && toeicScope) {
    questions = await loadToeicQuestions(toeicScope, exam.id, setup, signal)
  } else if (subject.id === "tadv-traphi" && parseTadvPaidPartNumber(exam.id) !== null) {
    if (signal.aborted) throw new DOMException("Aborted", "AbortError")
    const targetPart = parseTadvPaidPartNumber(exam.id)!
    const payloads = await Promise.all(
      tadvPaidExamOptions.map((opt) => loadPaidBank(opt.id, subject.id)),
    )
    if (signal.aborted) throw new DOMException("Aborted", "AbortError")
    const mergedParts: BankPart[] = []
    for (let i = 0; i < payloads.length; i += 1) {
      const opt = tadvPaidExamOptions[i]
      const bank = parseQuestionBank(payloads[i], opt.id)
      const parts = bank.parts ?? []
      const matched =
        parts.find((p) => {
          const title = p.partTitle ?? ""
          return new RegExp(`\\bPart\\s*${targetPart}\\b`, "i").test(title)
        }) ?? parts[targetPart - 1]
      if (!matched || !matched.questions?.length) continue
      const baseTitle = matched.partTitle?.trim() || `Part ${targetPart}`
      mergedParts.push({
        ...matched,
        partTitle: `Đề ${i + 1} · ${baseTitle}`,
        section: matched.section ?? (targetPart <= 2 ? "Listening" : "Reading"),
      })
    }
    questions = mapBankQuestions({ parts: mergedParts }, exam.id, setup)
  } else if (subject.id === "khoa-hoc-du-lieu-va-tri-tue-nhan-tao" || subject.id === "nhap-mon-khoa-hoc-du-lieu-va-tri-tue-nhan-tao" || subject.id === "danh-gia-va-kiem-dinh-chat-luong-phan-mem" || subject.id === "bao-mat-ung-dung-he-thong" || subject.id === "marketing-can-ban" || subject.id === "kinh-te-vi-mo-macro" || subject.id === "kinh-te-vi-mo" || subject.id === "tin-hoc-van-phong" || subject.id === "nguyen-ly-tai-chinh" || subject.id === "lich-su-van-minh-the-gioi" || subject.id === "kinh-te-hoc" || subject.id === "phap-luat-dai-cuong" || subject.id === "tu-tuong-ho-chi-minh" || subject.id === "quan-tri-hoc" || subject.id === "kinh-te-chinh-tri-mac-lenin" || subject.id === "lich-su-dang-cong-san-viet-nam" || subject.id === "triet-hoc-mac-lenin-2tc" || subject.id === "triet-hoc-mac-lenin-3tc" || subject.id === "chu-nghia-xa-hoi-khoa-hoc" || subject.id === "toan-roi-rac" || subject.id === "tieng-anh-1" || subject.id === "phuong-phap-nghien-cuu-khoa-hoc" || subject.id === "nghien-cuu-khoa-hoc-trong-kinh-te" || subject.id === "tadv-traphi" || subject.id === "thong-ke-trong-kinh-doanh" || subject.id === "co-so-du-lieu" || subject.id === "ky-nang-khoi-nghiep-va-lanh-dao" || subject.id === "mang-noron-va-hoc-sau" || subject.id === "ung-dung-phan-tan" || subject.id === "ky-nang-quan-ly-du-an") {
    if (signal.aborted) throw new DOMException("Aborted", "AbortError")
    const payload = await loadPaidBank(exam.id, subject.id)
    const bank = parseQuestionBank(payload, exam.id)
    const filteredBank = chapterId && chapterId !== "all" && bank.questions && hasChapterSupport(subject.id)
      ? { ...bank, questions: filterQuestionsBySubjectChapter(subject.id, bank.questions, chapterId) }
      : bank
    questions = mapBankQuestions(filteredBank, exam.id, setup)
  } else if ((subject.id === "tieng-anh-dau-vao" || exam.bankSource === "storage") && exam.questionBanks?.length) {
    // Free bank JSON lives in the private Supabase Storage bucket
    // (free-question-banks); media inside still resolves via toMediaUrl (R2).
    // Rich TOEIC-style fields map via adaptTadvBank to keep per-question detail.
    const urls = exam.questionBanks
    const banks = await Promise.all(urls.map((url) => downloadFreeBank(url, signal)))
    const combined = combineBanks(banks)
    questions = adaptTadvBank(combined, exam.id, setup)
  } else if (exam.questionBanks?.length) {
    const urls = exam.questionBanks
    const banks = await Promise.all(urls.map((url) => fetchBank(url, signal)))
    const combined = combineBanks(banks)
    if (combined.questions?.length) {
      const filteredQuestions = chapterId && chapterId !== "all" && hasChapterSupport(subject.id)
        ? filterQuestionsBySubjectChapter(subject.id, combined.questions, chapterId)
        : combined.questions
      if (!filteredQuestions.length) {
        throw new QuestionBankDataError(exam.id, "selected chapter contains no questions")
      }
      questions = mapBankQuestions({ ...combined, questions: filteredQuestions }, exam.id, setup)
    } else {
      questions = mapBankQuestions(combined, exam.id, setup)
    }
  } else {
    questions = buildFallbackQuestions(exam, setup)
  }
  if (!questions.length) throw new QuestionBankDataError(exam.id, "bank contains no questions")
  return questions
}
