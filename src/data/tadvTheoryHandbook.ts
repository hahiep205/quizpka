import { TADV_BASICS_TOPICS } from "./tadvTheory/basics"
import { TADV_GRAMMAR_TOPICS } from "./tadvTheory/grammar"
import { TADV_PART_TOPICS } from "./tadvTheory/parts"
import { TADV_VOCABULARY_TOPICS } from "./tadvTheory/vocabulary"
import type { TadvTheoryGroup, TadvTheoryTopic } from "./tadvTheory/types"

export type {
  TadvTheoryGroup,
  TadvTheoryPracticeQuestion,
  TadvTheoryTopic,
} from "./tadvTheory/types"

/*
 * Toàn bộ nội dung bám theo Đề thi mẫu miễn phí (tadvRoadmapBanks/sample.json). File này nằm
 * trong bản build công khai: tuyệt đối không chép nội dung từ bộ đề trả phí (test02–test09).
 */
export const TADV_THEORY_GROUPS: TadvTheoryGroup[] = [
  {
    id: "overview",
    label: "1. Bắt đầu từ đây",
    description: "Đề có gì, câu nào hỏi gì và kế hoạch 14 ngày.",
  },
  {
    id: "foundations",
    label: "2. Nền tảng cho người mất gốc",
    description: "Câu tiếng Anh, loại từ, số và giờ: học trước khi vào từng Part.",
  },
  {
    id: "skills",
    label: "3. Cách làm từng Part",
    description: "Lời giải cả 50 câu của đề mẫu, đi cùng nội dung trong Lộ trình.",
  },
  {
    id: "grammar",
    label: "4. 15 điểm ngữ pháp (câu 11–25)",
    description: "Mỗi bài một điểm, giải thích từ con số 0.",
  },
  {
    id: "vocabulary",
    label: "5. Từ vựng đề mẫu (câu 26–40)",
    description: "15 từ đáp án, các từ gây nhiễu và cụm từ hay gặp.",
  },
  {
    id: "techniques",
    label: "6. Kỹ thuật làm bài",
    description: "Nhận ra ý giống nhau, tự luyện nghe, đọc nhanh và chia giờ.",
  },
]

const ALL_TOPICS: TadvTheoryTopic[] = [
  ...TADV_BASICS_TOPICS,
  ...TADV_PART_TOPICS,
  ...TADV_GRAMMAR_TOPICS,
  ...TADV_VOCABULARY_TOPICS,
]

/** Sắp theo thứ tự nhóm để nút Bài trước / Bài sau khớp với mục lục */
export const TADV_THEORY_TOPICS: TadvTheoryTopic[] = TADV_THEORY_GROUPS.flatMap((group) =>
  ALL_TOPICS.filter((topic) => topic.groupId === group.id),
)
