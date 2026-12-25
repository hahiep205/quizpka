import { TADV_BASICS_TOPICS } from "./tadvTheory/basics"
import { TADV_GRAMMAR_TOPICS } from "./tadvTheory/grammar"
import { TADV_SKILL_TOPICS } from "./tadvTheory/skills"
import { TADV_VOCABULARY_TOPICS } from "./tadvTheory/vocabulary"
import type { TadvTheoryGroup, TadvTheoryTopic } from "./tadvTheory/types"

export type {
  TadvTheoryGroup,
  TadvTheoryPracticeQuestion,
  TadvTheoryTopic,
} from "./tadvTheory/types"

/*
 * Mọi câu ví dụ và câu luyện đều tự soạn. Nội dung hiển thị không nhắc tới bộ 8 đề ôn tập. File này nằm trong bản build công khai: tuyệt đối không chép câu từ bộ đề trả phí
 * (test02–test09).
 */
export const TADV_THEORY_GROUPS: TadvTheoryGroup[] = [
  {
    id: "overview",
    label: "A. Bắt đầu từ đây",
    description: "Đề có gì và lịch học 14 ngày.",
  },
  {
    id: "foundations",
    label: "B. Nền tảng cho người mất gốc",
    description: "Câu tiếng Anh, động từ, loại từ, số và giờ.",
  },
  {
    id: "grammar",
    label: "C. Ngữ pháp trọng tâm (Part 3)",
    description: "12 bài, mỗi bài một nhóm điểm hay ra.",
  },
  {
    id: "vocabulary",
    label: "D. Từ vựng theo chủ đề (Part 4)",
    description: "7 chủ đề hay gặp nhất.",
  },
  {
    id: "skills",
    label: "E. Kỹ năng Nghe và Đọc",
    description: "Part 1, 2, 5, 6 và cách nhận ra cùng ý khác từ.",
  },
]

const ALL_TOPICS: TadvTheoryTopic[] = [
  ...TADV_BASICS_TOPICS,
  ...TADV_GRAMMAR_TOPICS,
  ...TADV_VOCABULARY_TOPICS,
  ...TADV_SKILL_TOPICS,
]

/** Sắp theo thứ tự nhóm để nút Bài trước / Bài sau khớp với mục lục */
export const TADV_THEORY_TOPICS: TadvTheoryTopic[] = TADV_THEORY_GROUPS.flatMap((group) =>
  ALL_TOPICS.filter((topic) => topic.groupId === group.id),
)

/** Bài cũ đã gộp → bài đang chứa nội dung đó, để liên kết ?topic= đã lưu vẫn mở đúng chỗ. */
export const TADV_MERGED_TOPIC_IDS: Record<string, string> = {
  "cau-truc-de-thi": "gioi-thieu-chung",
  "huong-dan-chung": "gioi-thieu-chung",
  "part-3-grammar": "he-thong-thi",
  "part-4-vocabulary": "tu-vung-con-nguoi",
  "tu-vung-dap-an": "tu-vung-con-nguoi",
  "tu-vung-nhieu": "tu-vung-con-nguoi",
  "dong-tu-cum-tu": "ky-thuat-paraphrase",
  "ky-thuat-listening": "part-1-listening",
  "ky-thuat-reading": "part-6-reading",
}

/** Trả về id bài đang tồn tại cho một id bất kỳ (kể cả id của bài đã gộp), hoặc null. */
export function resolveTadvTopicId(topicId: string | null): string | null {
  if (!topicId) return null
  const id = TADV_MERGED_TOPIC_IDS[topicId] ?? topicId
  return TADV_THEORY_TOPICS.some((topic) => topic.id === id) ? id : null
}
