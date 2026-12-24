import type { DsaiExamOption } from "@/data/dsaiExams"

export const tadvPaidExamOptions: DsaiExamOption[] = [
  {
    id: "english-paid-test02-bank-1",
    title: { en: "English Placement Practice Test 1", vi: "Tiếng Anh Đầu Vào - Đề ôn tập 1" },
    description: { en: "Test 2: 50 Listening and Reading questions following the school's sample exam structure. For practice and reference.", vi: "Đề số 2: 50 câu Nghe và Đọc theo cấu trúc đề thi mẫu của trường. Dùng để ôn tập, tham khảo." },
    questionCount: 50,
    durationMinutes: 60,
  },
  {
    id: "english-paid-test03-bank-1",
    title: { en: "English Placement Practice Test 2", vi: "Tiếng Anh Đầu Vào - Đề ôn tập 2" },
    description: { en: "Test 3: 50 Listening and Reading questions following the school's sample exam structure. For practice and reference.", vi: "Đề số 3: 50 câu Nghe và Đọc theo cấu trúc đề thi mẫu của trường. Dùng để ôn tập, tham khảo." },
    questionCount: 50,
    durationMinutes: 60,
  },
  {
    id: "english-paid-test04-bank-1",
    title: { en: "English Placement Practice Test 3", vi: "Tiếng Anh Đầu Vào - Đề ôn tập 3" },
    description: { en: "Test 4: 50 Listening and Reading questions following the school's sample exam structure. For practice and reference.", vi: "Đề số 4: 50 câu Nghe và Đọc theo cấu trúc đề thi mẫu của trường. Dùng để ôn tập, tham khảo." },
    questionCount: 50,
    durationMinutes: 60,
  },
  {
    id: "english-paid-test05-bank-1",
    title: { en: "English Placement Practice Test 4", vi: "Tiếng Anh Đầu Vào - Đề ôn tập 4" },
    description: { en: "Test 5: 50 Listening and Reading questions following the school's sample exam structure. For practice and reference.", vi: "Đề số 5: 50 câu Nghe và Đọc theo cấu trúc đề thi mẫu của trường. Dùng để ôn tập, tham khảo." },
    questionCount: 50,
    durationMinutes: 60,
  },
  {
    id: "english-paid-test06-bank-1",
    title: { en: "English Placement Practice Test 5", vi: "Tiếng Anh Đầu Vào - Đề ôn tập 5" },
    description: { en: "Test 6: 50 Listening and Reading questions following the school's sample exam structure. For practice and reference.", vi: "Đề số 6: 50 câu Nghe và Đọc theo cấu trúc đề thi mẫu của trường. Dùng để ôn tập, tham khảo." },
    questionCount: 50,
    durationMinutes: 60,
  },
  {
    id: "english-paid-test07-bank-1",
    title: { en: "English Placement Practice Test 6", vi: "Tiếng Anh Đầu Vào - Đề ôn tập 6" },
    description: { en: "Test 7: 50 Listening and Reading questions following the school's sample exam structure. For practice and reference.", vi: "Đề số 7: 50 câu Nghe và Đọc theo cấu trúc đề thi mẫu của trường. Dùng để ôn tập, tham khảo." },
    questionCount: 50,
    durationMinutes: 60,
  },
  {
    id: "english-paid-test08-bank-1",
    title: { en: "English Placement Practice Test 7", vi: "Tiếng Anh Đầu Vào - Đề ôn tập 7" },
    description: { en: "Test 8: 50 Listening and Reading questions following the school's sample exam structure. For practice and reference.", vi: "Đề số 8: 50 câu Nghe và Đọc theo cấu trúc đề thi mẫu của trường. Dùng để ôn tập, tham khảo." },
    questionCount: 50,
    durationMinutes: 60,
  },
  {
    id: "english-paid-test09-bank-1",
    title: { en: "English Placement Practice Test 8", vi: "Tiếng Anh Đầu Vào - Đề ôn tập 8" },
    description: { en: "Test 9: 50 Listening and Reading questions following the school's sample exam structure. For practice and reference.", vi: "Đề số 9: 50 câu Nghe và Đọc theo cấu trúc đề thi mẫu của trường. Dùng để ôn tập, tham khảo." },
    questionCount: 50,
    durationMinutes: 60,
  },
]

export type TadvPaidPartExamOption = DsaiExamOption & {
  partNumber: 1 | 2 | 3 | 4 | 5 | 6
}

/** 6 merged-Part drills combining the matching Part across all 8 paid TADV sets (400 Qs total). */
export const tadvPaidPartExamOptions: TadvPaidPartExamOption[] = [
  {
    id: "tadv-paid-part-1",
    partNumber: 1,
    title: {
      en: "TADV Part 1 Drill — Short Listening (40 Qs · 8 Sets)",
      vi: "Ôn tập Part 1: Nghe ngắn (40 câu · Gom 8 đề)",
    },
    description: {
      en: "All 40 Part 1 Listening questions merged from 8 TADV practice sets.",
      vi: "Gom trọn 40 câu Part 1 (Nghe thông báo & hội thoại ngắn) từ 8 bộ đề ôn tập TADV.",
    },
    questionCount: 40,
    durationMinutes: 45,
  },
  {
    id: "tadv-paid-part-2",
    partNumber: 2,
    title: {
      en: "TADV Part 2 Drill — Long Conversations (40 Qs · 8 Sets)",
      vi: "Ôn tập Part 2: Nghe hội thoại dài (40 câu · Gom 8 đề)",
    },
    description: {
      en: "All 40 Part 2 Listening questions merged from 8 TADV practice sets.",
      vi: "Gom trọn 40 câu Part 2 (Nghe hội thoại dài theo chủ đề) từ 8 bộ đề ôn tập TADV.",
    },
    questionCount: 40,
    durationMinutes: 50,
  },
  {
    id: "tadv-paid-part-3",
    partNumber: 3,
    title: {
      en: "TADV Part 3 Drill — Core Grammar (120 Qs · 8 Sets)",
      vi: "Ôn tập Part 3: Ngữ pháp trọng tâm (120 câu · Gom 8 đề)",
    },
    description: {
      en: "All 120 Part 3 Grammar questions merged from 8 TADV practice sets.",
      vi: "Gom trọn 120 câu Part 3 (Ngữ pháp trọng tâm) từ 8 bộ đề ôn tập TADV.",
    },
    questionCount: 120,
    durationMinutes: 90,
  },
  {
    id: "tadv-paid-part-4",
    partNumber: 4,
    title: {
      en: "TADV Part 4 Drill — Vocabulary & Context (120 Qs · 8 Sets)",
      vi: "Ôn tập Part 4: Từ vựng & Ngữ cảnh (120 câu · Gom 8 đề)",
    },
    description: {
      en: "All 120 Part 4 Vocabulary questions merged from 8 TADV practice sets.",
      vi: "Gom trọn 120 câu Part 4 (Từ vựng & Ngữ cảnh) từ 8 bộ đề ôn tập TADV.",
    },
    questionCount: 120,
    durationMinutes: 90,
  },
  {
    id: "tadv-paid-part-5",
    partNumber: 5,
    title: {
      en: "TADV Part 5 Drill — Signs & Notices (40 Qs · 8 Sets)",
      vi: "Ôn tập Part 5: Biển báo & Tin nhắn ngắn (40 câu · Gom 8 đề)",
    },
    description: {
      en: "All 40 Part 5 Signs & Notices questions merged from 8 TADV practice sets.",
      vi: "Gom trọn 40 câu Part 5 (Biển báo & Tin nhắn ngắn) từ 8 bộ đề ôn tập TADV.",
    },
    questionCount: 40,
    durationMinutes: 45,
  },
  {
    id: "tadv-paid-part-6",
    partNumber: 6,
    title: {
      en: "TADV Part 6 Drill — Reading Passages (40 Qs · 8 Sets)",
      vi: "Ôn tập Part 6: Đọc hiểu đoạn văn (40 câu · Gom 8 đề)",
    },
    description: {
      en: "All 40 Part 6 Reading Passage questions merged from 8 TADV practice sets.",
      vi: "Gom trọn 40 câu Part 6 (Đọc hiểu đoạn văn / Blog) từ 8 bộ đề ôn tập TADV.",
    },
    questionCount: 40,
    durationMinutes: 60,
  },
]

export function parseTadvPaidPartNumber(examId: string): (1 | 2 | 3 | 4 | 5 | 6) | null {
  const match = /^tadv-paid-part-([1-6])$/.exec(examId)
  return match ? (Number(match[1]) as 1 | 2 | 3 | 4 | 5 | 6) : null
}
