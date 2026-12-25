import type { LocalizedText } from "@/data/subjects"

export type TadvStageTrap = {
  trap: LocalizedText
  fix: LocalizedText
}

export type TadvRoadmapStage = {
  id: string
  stageNumber: number
  partBadge: LocalizedText
  title: LocalizedText
  subtitle: LocalizedText
  skill: "strategy" | "listening" | "grammar" | "vocabulary" | "reading" | "mock"
  questionRange: LocalizedText
  recommendedMinutes: LocalizedText
  goal: LocalizedText
  whatItTests: LocalizedText
  example: LocalizedText
  steps: LocalizedText[]
  traps: TadvStageTrap[]
  mnemonic: LocalizedText
  keyTopics: LocalizedText[]
  /** Các bài Lý thuyết nên học trước khi làm Part này, xếp theo thứ tự ưu tiên */
  studyFirst?: string[]
  practiceTarget: "sample" | "paid"
  practiceHint: LocalizedText
}

export type TadvExamPartMeta = {
  partNumber: number
  name: LocalizedText
  skill: "listening" | "grammar" | "vocabulary" | "reading"
  questionCount: number
  questionRange: string
  optionsCount: string
  minutes: string
  description: LocalizedText
}

export type TadvStudyDay = {
  day: LocalizedText
  focus: LocalizedText
  stages: string
  action: LocalizedText
  examTag: "sample" | "paid" | "both"
}

export type TadvHeroMiniQuestion = {
  id: string
  partLabel: string
  prompt: string
  choices: string[]
  correctIndex: number
  explanation: LocalizedText
}

export const tadvExamParts: TadvExamPartMeta[] = [
  {
    partNumber: 1,
    name: { en: "Part 1: Short Listening", vi: "Part 1: Nghe hội thoại ngắn" },
    skill: "listening",
    questionCount: 5,
    questionRange: "1–5",
    optionsCount: "A / B / C",
    minutes: "6–7'",
    description: {
      en: "5 short conversations, each played twice. Objects, places, people, food, reasons and times.",
      vi: "5 đoạn hội thoại ngắn, mỗi đoạn nghe 2 lần. Hay hỏi đồ vật, nơi chốn, người, món ăn, lý do, giờ giấc.",
    },
  },
  {
    partNumber: 2,
    name: { en: "Part 2: Longer Conversation", vi: "Part 2: Nghe hội thoại dài" },
    skill: "listening",
    questionCount: 5,
    questionRange: "6–10",
    optionsCount: "A / B / C",
    minutes: "7–8'",
    description: {
      en: "One longer conversation. Mostly opinions and favourites, then details and numbers.",
      vi: "Một cuộc nói chuyện dài hơn. Hỏi nhiều nhất về ý kiến và điều thích nhất, sau đó là chi tiết và con số.",
    },
  },
  {
    partNumber: 3,
    name: { en: "Part 3: Grammar", vi: "Part 3: Ngữ pháp" },
    skill: "grammar",
    questionCount: 15,
    questionRange: "11–25",
    optionsCount: "A / B / C / D",
    minutes: "12–15'",
    description: {
      en: "Tenses, conditionals, passive, comparison, mustn't, used to, quantity words, adjective + preposition.",
      vi: "Các thì, câu điều kiện, bị động, so sánh, mustn't, used to, từ chỉ lượng, tính từ + giới từ.",
    },
  },
  {
    partNumber: 4,
    name: { en: "Part 4: Vocabulary", vi: "Part 4: Từ vựng" },
    skill: "vocabulary",
    questionCount: 15,
    questionRange: "26–40",
    optionsCount: "A / B / C / D",
    minutes: "12–15'",
    description: {
      en: "Four very different words per question: people, travel, weather, places, adjectives, sport, work.",
      vi: "Mỗi câu có 4 từ khác hẳn nghĩa nhau, theo chủ đề: người, đi lại, thời tiết, địa điểm, tính từ, thể thao, công việc.",
    },
  },
  {
    partNumber: 5,
    name: { en: "Part 5: Notices & Messages", vi: "Part 5: Thông báo & tin nhắn" },
    skill: "reading",
    questionCount: 5,
    questionRange: "41–45",
    optionsCount: "A / B / C",
    minutes: "6–7'",
    description: {
      en: "About half signs and notices, half personal messages. Choose the same meaning.",
      vi: "Khoảng một nửa là biển báo, một nửa là tin nhắn cá nhân. Chọn câu có cùng nghĩa.",
    },
  },
  {
    partNumber: 6,
    name: { en: "Part 6: Reading Passage", vi: "Part 6: Đọc hiểu một bài ngắn" },
    skill: "reading",
    questionCount: 5,
    questionRange: "46–50",
    optionsCount: "A / B / C",
    minutes: "8–10'",
    description: {
      en: "One short text. Mostly details and reasons, sometimes the title or purpose.",
      vi: "Một bài ngắn. Hỏi nhiều nhất về chi tiết và lý do, đôi khi hỏi tiêu đề hoặc mục đích.",
    },
  },
]

export const tadvRoadmapStages: TadvRoadmapStage[] = [
  {
    id: "stage-1",
    stageNumber: 1,
    partBadge: { en: "Stage 1 • Overview", vi: "Chặng 1 • Tổng quan" },
    title: {
      en: "Master the 6-Part Structure & 60-Minute Strategy",
      vi: "Hiểu trọn cấu trúc 6 Part & Chiến lược phân bổ 60 phút",
    },
    subtitle: {
      en: "Know exactly what appears in all 50 questions before touching your first test.",
      vi: "Nắm rõ 50 câu hỏi nằm ở đâu, phần nào dễ ăn điểm nhất để không bao giờ bị thiếu giờ.",
    },
    skill: "strategy",
    questionRange: { en: "50 questions", vi: "Toàn bài 50 câu" },
    recommendedMinutes: { en: "60 minutes total", vi: "Tổng 60 phút" },
    goal: {
      en: "Finish all 50 questions with at least 5 minutes left to double-check.",
      vi: "Làm trọn 50 câu và dư tối thiểu 5 phút soát lại bài trước khi nộp.",
    },
    whatItTests: {
      en: "Phenikaa's placement test has 6 Parts (10 Listening + 30 Grammar & Vocab + 10 Reading) in 60 minutes. No trick essays — 100% multiple choice.",
      vi: "Đề Tiếng Anh Đầu Vào gồm 6 Part (10 câu Nghe + 30 câu Ngữ pháp & Từ vựng + 10 câu Đọc) làm trong 60 phút, 100% trắc nghiệm.",
    },
    example: {
      en: "Time split: Listening (15') → Grammar & Vocab (25–30') → Reading (15') → Review (5').",
      vi: "Chia giờ chuẩn: Nghe (15') → Ngữ pháp & Từ vựng (25–30') → Đọc hiểu (15') → Soát bài (5').",
    },
    steps: [
      {
        en: "Step 1: Take the Free School Sample Exam once in Exam Mode to benchmark your starting score.",
        vi: "Bước 1: Làm thử Đề mẫu miễn phí của trường 1 lần ở Exam Mode để biết điểm xuất phát.",
      },
      {
        en: "Step 2: Never spend over 45 seconds on a single Grammar/Vocab question — mark and move on.",
        vi: "Bước 2: Không sa đà quá 45 giây cho 1 câu Ngữ pháp/Từ vựng — chọn tạm rồi đi tiếp.",
      },
      {
        en: "Step 3: Reserve the final 5 minutes to re-check flagged answers and ensure zero blanks.",
        vi: "Bước 3: Dành 5 phút cuối kiểm tra lại câu phân vân và chắc chắn không bỏ trống câu nào.",
      },
    ],
    traps: [
      {
        trap: { en: "Spending 35+ minutes on Part 3 & 4 and rushing Part 5 & 6.", vi: "Mải suy nghĩ Part 3 & 4 quá lâu khiến Part 5 & 6 phải khoanh bừa." },
        fix: { en: "Cap Part 3 & 4 at 1 minute/question max; Reading is often easier to score!", vi: "Giới hạn tối đa 1 phút/câu ở Part 3 & 4 vì Part 5 & 6 rất dễ ăn điểm chắc." },
      },
      {
        trap: { en: "Leaving hard questions blank.", vi: "Bỏ trống câu không chắc chắn." },
        fix: { en: "A guess can be right, a blank never is. Cross out 1–2 choices and pick one.", vi: "Đoán vẫn có cơ hội đúng, bỏ trống thì chắc chắn mất điểm. Gạch 1–2 đáp án vô lý rồi chọn một." },
      },
    ],
    mnemonic: {
      en: "“Listen first — Grammar fast — Read sure”",
      vi: "“Nghe trước — Ngữ pháp nhanh — Đọc chắc”",
    },
    keyTopics: [
      { en: "6-Part blueprint", vi: "Sơ đồ 6 Part chuẩn trường" },
      { en: "60-minute pacing", vi: "Chia mốc 60 phút" },
      { en: "Elimination habit", vi: "Thói quen loại trừ nhanh" },
    ],
    studyFirst: [
      "gioi-thieu-chung",
      "lo-trinh-tu-on-thi",
    ],
    practiceTarget: "sample",
    practiceHint: {
      en: "Start with the Free School Sample Exam (50 questions)",
      vi: "Làm ngay Đề thi mẫu miễn phí của trường (50 câu) để đo trình độ",
    },
  },
  {
    id: "stage-2",
    stageNumber: 2,
    partBadge: { en: "Stage 2 • Part 1", vi: "Chặng 2 • Part 1" },
    title: {
      en: "Part 1: Listening — Short Conversations (Questions 1–5)",
      vi: "Part 1: Nghe hội thoại ngắn (Câu 1–5)",
    },
    subtitle: {
      en: "Objects, places, people, food, reasons, times: one small fact each.",
      vi: "Đồ vật, nơi chốn, người, món ăn, lý do, giờ giấc: mỗi đoạn hỏi một chi tiết nhỏ.",
    },
    skill: "listening",
    questionRange: { en: "Questions 1–5 (5 pts)", vi: "Câu 1–5 (5 câu)" },
    recommendedMinutes: { en: "6–7 minutes", vi: "6–7 phút" },
    goal: {
      en: "Say why the two wrong choices are wrong in each short conversation.",
      vi: "Với mỗi đoạn ngắn, nói được vì sao hai đáp án còn lại sai.",
    },
    whatItTests: {
      en: "5 separate short conversations, each played twice, with 3 choices A/B/C.",
      vi: "5 đoạn hội thoại ngắn riêng biệt, mỗi đoạn nghe 2 lần, chọn A/B/C.",
    },
    example: {
      en: "“…dentist's at 2… about half an hour.” – “OK, let's meet at 3 then.” → C. 3:00",
      vi: "“…nha sĩ lúc 2 giờ… khoảng nửa tiếng.” – “Vậy gặp lúc 3 giờ nhé.” → C. 3:00",
    },
    steps: [
      {
        en: "Step 1: Use the 20 seconds or so before the audio to read the question word (What time, When, How, What, Which) and say A, B, C in your head.",
        vi: "Bước 1: Dùng khoảng 20 giây trước khi băng chạy để đọc từ để hỏi (What time, When, How, What, Which) và 3 đáp án.",
      },
      {
        en: "Step 2: First listening: next to each choice, note who it belongs to and whether it is accepted or refused.",
        vi: "Bước 2: Nghe lần 1: cạnh mỗi đáp án ghi nhanh dấu ✗ nếu bị từ chối, dấu ✓ nếu được đồng ý.",
      },
      {
        en: "Step 3: Second listening: check any change of mind and the last agreement (OK, great, sounds good), then choose. Don't translate every word.",
        vi: "Bước 3: Nghe lần 2: kiểm tra chỗ đổi ý và câu đồng ý cuối (OK, great, sounds good) rồi chọn. Đừng dịch từng từ.",
      },
    ],
    traps: [
      {
        trap: { en: "Choosing the first time or day you hear (2:00 in Question 1, Monday in Question 2).", vi: "Chọn ngay giờ hoặc ngày nghe thấy đầu tiên (2:00 ở câu 1, Monday ở câu 2)." },
        fix: { en: "The first one is usually refused. Wait for “let's … then” or “I can do …”.", vi: "Cái đầu tiên thường bị từ chối. Chờ “let's … then” hoặc “I can do …”." },
      },
      {
        trap: { en: "Choosing what somebody wanted (fish) instead of what they had (chicken).", vi: "Chọn món muốn ăn (fish) thay vì món đã ăn thật (chicken)." },
        fix: { en: "After “wanted” or “asked for”, listen for “but … so …”.", vi: "Nghe thấy wanted (muốn) hoặc asked for (xin) thì chờ tiếp phần “but … so …”." },
      },
      {
        trap: { en: "Choosing another person's answer (Anna's pasta).", vi: "Chọn nhầm món của người khác (pasta của Anna)." },
        fix: { en: "Read who the question asks about: the boy, the girl, or both.", vi: "Đọc kỹ câu hỏi đang hỏi về ai: bạn nam, bạn nữ hay cả hai." },
      },
    ],
    mnemonic: {
      en: "“Three are mentioned, one is agreed”",
      vi: "“Nhắc cả ba, chốt chỉ một”",
    },
    keyTopics: [
      { en: "Objects, places and people come up most", vi: "Hỏi nhiều nhất: đồ vật, nơi chốn, người" },
      { en: "Agreeing and refusing", vi: "Câu đồng ý và câu từ chối" },
      { en: "Now vs. before", vi: "Bây giờ và trước đây" },
    ],
    studyFirst: [
      "part-1-listening",
      "so-gio-ngay",
      "gioi-tu-noi-chon",
      "ky-thuat-paraphrase",
    ],
    practiceTarget: "sample",
    practiceHint: {
      en: "Go back to Step 1 and listen to Questions 1–5 again",
      vi: "Quay lại Bước 1 nghe lại câu 1–5 của đề mẫu, lần này thử giải thích từng đáp án sai",
    },
  },
  {
    id: "stage-3",
    stageNumber: 3,
    partBadge: { en: "Stage 3 • Part 2", vi: "Chặng 3 • Part 2" },
    title: {
      en: "Part 2: Listening — Longer Conversation (Questions 6–10)",
      vi: "Part 2: Nghe hội thoại dài (Câu 6–10)",
    },
    subtitle: {
      en: "One conversation, 5 questions in the same order as the talk.",
      vi: "Một cuộc nói chuyện, 5 câu hỏi đi đúng thứ tự trong băng.",
    },
    skill: "listening",
    questionRange: { en: "Questions 6–10 (5 pts)", vi: "Câu 6–10 (5 câu)" },
    recommendedMinutes: { en: "7–8 minutes", vi: "7–8 phút" },
    goal: {
      en: "Recognise the same idea when it is said in different words.",
      vi: "Nhận ra cùng một ý khi nó được nói bằng từ khác.",
    },
    whatItTests: {
      en: "One conversation, played twice. Most questions ask for an opinion or favourite, then details and numbers.",
      vi: "Một cuộc nói chuyện, nghe 2 lần. Hỏi nhiều nhất về ý kiến và điều thích nhất, sau đó là chi tiết và con số.",
    },
    example: {
      en: "“It's my favourite game because it isn't easy.” → Charlotte likes it because it's hard.",
      vi: "“Trò này không dễ” → Charlotte thích trò chơi vì nó khó (B. it's hard).",
    },
    steps: [
      { en: "Step 1: Use the 20 seconds or so before the audio to read all 5 questions, noting question words and names.", vi: "Bước 1: Dùng khoảng 20 giây trước khi băng chạy để đọc cả 5 câu hỏi, chú ý từ để hỏi và tên người." },
      { en: "Step 2: While listening, answer the current question and look at the next one. Missed one? Move on.", vi: "Bước 2: Khi nghe, làm câu hiện tại và liếc sẵn câu kế tiếp. Lỡ câu nào thì bỏ qua ngay." },
      { en: "Step 3: On the second listening, fill the gaps and check “not”, “but”, “most” and “least”.", vi: "Bước 3: Nghe lần 2 để điền câu còn thiếu, chú ý not (không), but (nhưng), most (nhất), least (ít nhất)." },
    ],
    traps: [
      {
        trap: { en: "Hearing “new” and choosing “it's new” (Question 7).", vi: "Nghe thấy “new” là chọn ngay “it's new” (câu 7)." },
        fix: { en: "Charlotte says “It's NOT new”. Always check the word before.", vi: "Charlotte nói “It's NOT new”. Luôn nghe xem phía trước có not không." },
      },
      {
        trap: { en: "Mixing up numbers from different days (Question 9).", vi: "Lấy nhầm số phút của ngày khác (câu 9)." },
        fix: { en: "Write the day next to each number: Wed 90, Fri 60, Sat 45.", vi: "Ghi ngày cạnh từng con số: thứ Tư 90, thứ Sáu 60, thứ Bảy 45." },
      },
      {
        trap: { en: "Choosing something “really good” when the question asks for “best” (Question 10).", vi: "Chọn cái “really good” (rất hay) khi câu hỏi hỏi “best” (hay nhất) (câu 10)." },
        fix: { en: "Wait for “most” or “favourite”. “Least favourite” means the opposite.", vi: "Chờ nghe most hoặc favourite. Riêng least favourite là ít thích nhất, ngược hẳn nghĩa." },
      },
    ],
    mnemonic: {
      en: "“Same idea, different words”",
      vi: "“Đáp án đúng: cùng ý, khác từ”",
    },
    keyTopics: [
      { en: "Opinions and favourites come up most", vi: "Hỏi nhiều nhất: ý kiến và điều thích nhất" },
      { en: "Same idea, other words", vi: "Nói lại bằng từ khác (isn't easy = hard)" },
      { en: "Numbers, prices and the final decision", vi: "Con số, giá tiền và quyết định cuối" },
    ],
    studyFirst: [
      "part-2-listening",
      "ky-thuat-paraphrase",
      "so-gio-ngay",
    ],
    practiceTarget: "sample",
    practiceHint: {
      en: "Go back to Step 1 and listen to Questions 6–10 again",
      vi: "Quay lại Bước 1 nghe lại câu 6–10 của đề mẫu và tìm cặp từ cùng nghĩa ở mỗi câu",
    },
  },
  {
    id: "stage-4",
    stageNumber: 4,
    partBadge: { en: "Stage 4 • Part 3", vi: "Chặng 4 • Part 3" },
    title: {
      en: "Part 3: Core Grammar (Questions 11–25)",
      vi: "Part 3: Ngữ pháp trọng tâm (Câu 11–25)",
    },
    subtitle: {
      en: "Each question tests exactly one point, and the same points come back again and again.",
      vi: "Mỗi câu kiểm tra đúng một điểm, và các điểm này lặp lại từ đề này sang đề khác.",
    },
    skill: "grammar",
    questionRange: { en: "Questions 11–25 (15 pts)", vi: "Câu 11–25 (15 câu)" },
    recommendedMinutes: { en: "12–15 minutes", vi: "12–15 phút" },
    goal: {
      en: "Find the signal word in each sentence and match it with the right form.",
      vi: "Tìm được từ dấu hiệu trong câu và ghép với đúng dạng ngữ pháp.",
    },
    whatItTests: {
      en: "15 gap-fill sentences with 4 choices. The usual set: tenses, 2 conditionals, passive, comparison, mustn't, used to, quantity words, prepositions.",
      vi: "15 câu điền chỗ trống, 4 đáp án. Hay gặp: các thì, 2 câu điều kiện, bị động, so sánh, mustn't, used to, từ chỉ lượng, giới từ.",
    },
    example: {
      en: "“If I ___ more free time, I would learn…” → “would” → had",
      vi: "“If I ___ more free time, I would learn…” → vế sau có would → chọn had",
    },
    steps: [
      {
        en: "Step 1: Look at the 4 choices. Are they 4 forms of one verb, 4 prepositions, or 4 quantity words?",
        vi: "Bước 1: Nhìn 4 đáp án để biết câu hỏi về gì: 4 dạng của một động từ, 4 giới từ, hay 4 từ chỉ số lượng?",
      },
      {
        en: "Step 2: Find the signal word: every, last, times, than, by, if, said, already, not…",
        vi: "Bước 2: Tìm từ dấu hiệu trong câu: every, last, times, than, by, if, said, already, not…",
      },
      {
        en: "Step 3: Check the subject (he / she / it), cross out wrong forms and choose.",
        vi: "Bước 3: Xem chủ ngữ có phải he / she / it không, gạch các dạng sai rồi chọn.",
      },
    ],
    traps: [
      {
        trap: { en: "Forgetting -s after she / he / it (get, study).", vi: "Quên -s sau she / he / it (chọn get, study)." },
        fix: { en: "Present + she → gets, studies (Questions 11 and 18).", vi: "Hiện tại + she → gets, studies (câu 11 và 18)." },
      },
      {
        trap: { en: "Putting will or would right after If.", vi: "Đặt will hoặc would ngay trong vế If." },
        fix: { en: "will → If + present. would → If + past (Questions 18 and 22).", vi: "Vế kia có will → If + hiện tại. Vế kia có would → If + quá khứ (câu 18 và 22)." },
      },
      {
        trap: { en: "Thinking don't have to means mustn't.", vi: "Tưởng don't have to giống mustn't." },
        fix: { en: "mustn't = forbidden. don't have to = not necessary (Question 12).", vi: "mustn't = cấm. don't have to = không cần (câu 12)." },
      },
      {
        trap: { en: "Translating the preposition from Vietnamese: good in, different with.", vi: "Dịch giới từ từ tiếng Việt: good in, different with." },
        fix: { en: "Learn the whole phrase: good at, different from.", vi: "Học cả cụm: good at, different from." },
      },
    ],
    mnemonic: {
      en: "“Signal first, form second”",
      vi: "“Tìm dấu hiệu trước, chọn dạng sau”",
    },
    keyTopics: [
      { en: "Tenses: about a quarter of Part 3", vi: "Các thì: khoảng một phần tư Part 3" },
      { en: "Conditionals and modals", vi: "Câu điều kiện và mustn't, might, have to" },
      { en: "Adjective + preposition", vi: "Tính từ + giới từ" },
    ],
    studyFirst: [
      "cau-truc-cau",
      "dong-tu-bat-quy-tac",
      "he-thong-thi",
      "thi-hoan-thanh",
      "dong-tu-khuyet-thieu",
      "cau-dieu-kien",
      "tinh-tu-gioi-tu",
      "will-going-to",
      "so-sanh",
      "cau-bi-dong",
      "used-to",
      "luong-tu",
      "gioi-tu-noi-chon",
      "cau-tuong-thuat",
    ],
    practiceTarget: "sample",
    practiceHint: {
      en: "Redo Questions 11–25 of the Sample Exam and name the signal word each time",
      vi: "Làm lại câu 11–25 của đề mẫu, mỗi câu đọc to từ dấu hiệu trước khi chọn",
    },
  },
  {
    id: "stage-5",
    stageNumber: 5,
    partBadge: { en: "Stage 5 • Part 4", vi: "Chặng 5 • Part 4" },
    title: {
      en: "Part 4: Vocabulary from the Clue Word (Questions 26–40)",
      vi: "Part 4: Từ vựng qua từ gợi ý (Câu 26–40)",
    },
    subtitle: {
      en: "Four very different words: one clue in the sentence points to the answer.",
      vi: "Bốn từ khác hẳn nhau: chỉ cần một từ gợi ý trong câu là tìm ra đáp án.",
    },
    skill: "vocabulary",
    questionRange: { en: "Questions 26–40 (15 pts)", vi: "Câu 26–40 (15 câu)" },
    recommendedMinutes: { en: "12–15 minutes", vi: "12–15 phút" },
    goal: {
      en: "Know the core words of 7 topics and guess the others from the clue.",
      vi: "Thuộc các từ chính của 7 chủ đề và biết đoán từ lạ nhờ từ gợi ý.",
    },
    whatItTests: {
      en: "15 gap-fill sentences with 4 choices about people, travel, weather, places, adjectives, health and work.",
      vi: "15 câu điền từ, 4 đáp án, thuộc 7 chủ đề: người, đi lại, thời tiết và thói quen, tính từ, địa điểm, sức khỏe, công việc.",
    },
    example: {
      en: "“My brother watches ____ on TV because he likes strong sports.” → sports → wrestling",
      vi: "“My brother watches ____ on TV because he likes strong sports.” → sports (thể thao) → wrestling (đấu vật)",
    },
    steps: [
      {
        en: "Step 1: Cover the choices. Read the sentence and guess the missing word in Vietnamese.",
        vi: "Bước 1: Che 4 đáp án. Đọc câu và tự đoán chỗ trống nghĩa là gì bằng tiếng Việt.",
      },
      {
        en: "Step 2: Underline the clue word (sports, plane, whales, police…).",
        vi: "Bước 2: Gạch chân từ gợi ý (sports, plane, whales, police…).",
      },
      {
        en: "Step 3: Cross out words from another topic or of the wrong type. Reread the sentence to check the word fits the words next to it.",
        vi: "Bước 3: Gạch những từ khác chủ đề hoặc sai loại từ. Đọc lại cả câu xem từ còn lại có đi được với từ bên cạnh không.",
      },
    ],
    traps: [
      {
        trap: { en: "Choosing a word that looks related: health for lifestyle, gate for aisle.", vi: "Chọn từ có vẻ liên quan: health thay cho lifestyle, gate thay cho aisle." },
        fix: { en: "Check the whole sentence: the gate is at the airport, the aisle is on the plane.", vi: "Kiểm tra lại cả câu: gate ở sân bay, còn aisle mới ở trên máy bay (câu 28)." },
      },
      {
        trap: { en: "Thinking cooker is a person.", vi: "Tưởng cooker là người nấu ăn." },
        fix: { en: "cook = person, cooker = kitchen machine (Question 29).", vi: "cook = người nấu ăn, cooker = cái bếp (câu 29)." },
      },
      {
        trap: { en: "Not noticing the word type: might + obstacle.", vi: "Không để ý loại từ: might + obstacle." },
        fix: { en: "After might you need a verb: collide (Question 35).", vi: "Sau might phải là động từ: collide (câu 35)." },
      },
    ],
    mnemonic: {
      en: "“Find the clue, then find the word”",
      vi: "“Tìm từ gợi ý trước, tìm đáp án sau”",
    },
    keyTopics: [
      { en: "People and travel come up most", vi: "Nhiều nhất: người và quan hệ, đi lại" },
      { en: "Learn phrases, not single words", vi: "Học theo cụm: get on well, run errands" },
      { en: "Crossing out other topics", vi: "Gạch bỏ từ khác chủ đề" },
    ],
    studyFirst: [
      "tu-loai",
      "tu-vung-con-nguoi",
      "tu-vung-di-lai",
      "tu-vung-thoi-tiet",
      "tu-vung-tinh-tu",
      "tu-vung-dia-diem",
      "tu-vung-suc-khoe",
      "tu-vung-cong-viec",
    ],
    practiceTarget: "sample",
    practiceHint: {
      en: "Redo Questions 26–40 of the Sample Exam and say the clue word each time",
      vi: "Làm lại câu 26–40 của đề mẫu, mỗi câu chỉ ra từ gợi ý trước khi chọn",
    },
  },
  {
    id: "stage-6",
    stageNumber: 6,
    partBadge: { en: "Stage 6 • Part 5", vi: "Chặng 6 • Part 5" },
    title: {
      en: "Part 5: Notices & Short Messages (Questions 41–45)",
      vi: "Part 5: Thông báo & tin nhắn ngắn (Câu 41–45)",
    },
    subtitle: {
      en: "About half signs and notices, half personal messages.",
      vi: "Khoảng một nửa là biển báo, thông báo; một nửa là tin nhắn cá nhân.",
    },
    skill: "reading",
    questionRange: { en: "Questions 41–45 (5 pts)", vi: "Câu 41–45 (5 câu)" },
    recommendedMinutes: { en: "6–7 minutes", vi: "6–7 phút" },
    goal: {
      en: "Say the notice in your own simple words before looking at A, B, C.",
      vi: "Tự nói lại nội dung bằng tiếng Việt đơn giản trước khi nhìn A, B, C.",
    },
    whatItTests: {
      en: "5 pictures of very short texts. You choose the sentence with the same meaning.",
      vi: "5 ảnh chụp mẩu chữ rất ngắn. Bạn chọn câu có cùng nghĩa với nó.",
    },
    example: {
      en: "“…not suitable for cooking in a microwave oven.” → You should avoid putting this food in a microwave oven.",
      vi: "“…không phù hợp để nấu bằng lò vi sóng.” → Nên tránh cho đồ ăn này vào lò vi sóng (C).",
    },
    steps: [
      {
        en: "Step 1: Who wrote it, and who should read it?",
        vi: "Bước 1: Xem ai viết và viết cho ai (Tony viết cho Elsa, cửa hàng viết cho khách).",
      },
      {
        en: "Step 2: What do they want, forbid or change, and on what condition? Notice not, never, mustn't, un-, if and all dates.",
        vi: "Bước 2: Họ muốn gì, cấm gì, thay đổi gì, kèm điều kiện nào? Chú ý not, never, mustn't, un-, if và mọi mốc thời gian.",
      },
      {
        en: "Step 3: Compare A, B, C with the text and cross out any choice with one wrong detail.",
        vi: "Bước 3: So từng đáp án với mẩu chữ. Sai một chi tiết (ngày, đồ vật, có/không) là gạch luôn.",
      },
    ],
    traps: [
      {
        trap: { en: "Mixing up tomorrow and next month (Question 41).", vi: "Lẫn tomorrow (ngày mai) với next month (tháng sau) (câu 41)." },
        fix: { en: "Tomorrow = when Ranjit needs the answer. Next month = the trip.", vi: "Ngày mai là hạn trả lời Ranjit, tháng sau mới là chuyến đi." },
      },
      {
        trap: { en: "Missing un- and choosing “satisfied” (Question 42).", vi: "Bỏ sót un- nên chọn “satisfied” (hài lòng) (câu 42)." },
        fix: { en: "unsatisfactory = NOT satisfactory.", vi: "unsatisfactory = KHÔNG vừa ý." },
      },
      {
        trap: { en: "Choosing the option that repeats a familiar word: more DVDs (Question 45).", vi: "Chọn câu có chữ quen: thêm nhiều DVD (câu 45)." },
        fix: { en: "Ask what increases: the charges, not the DVDs.", vi: "Tự hỏi cái gì tăng: tiền phí tăng, không phải số đĩa." },
      },
    ],
    mnemonic: {
      en: "“Who – What – When”",
      vi: "“Ai viết – Muốn gì – Khi nào”",
    },
    keyTopics: [
      { en: "not / un- / without / only", vi: "Chữ đổi nghĩa: not, un-, without, only" },
      { en: "What does the writer want?", vi: "Người viết muốn gì: could you, let me know" },
      { en: "Dates and what they belong to", vi: "Mốc thời gian nào đi với việc nào" },
    ],
    studyFirst: [
      "part-5-notices",
      "dong-tu-khuyet-thieu",
      "ky-thuat-paraphrase",
    ],
    practiceTarget: "sample",
    practiceHint: {
      en: "Go back to Step 1 and read the 5 pictures of Questions 41–45 again",
      vi: "Quay lại Bước 1 đọc lại 5 ảnh của câu 41–45 và tự nói lại bằng tiếng Việt",
    },
  },
  {
    id: "stage-7",
    stageNumber: 7,
    partBadge: { en: "Stage 7 • Part 6", vi: "Chặng 7 • Part 6" },
    title: {
      en: "Part 6: Reading a Short Text (Questions 46–50)",
      vi: "Part 6: Đọc hiểu một bài ngắn (Câu 46–50)",
    },
    subtitle: {
      en: "Find the one sentence that proves each answer.",
      vi: "Mỗi câu hỏi chỉ cần tìm đúng một câu chứng minh trong bài.",
    },
    skill: "reading",
    questionRange: { en: "Questions 46–50 (5 pts)", vi: "Câu 46–50 (5 câu)" },
    recommendedMinutes: { en: "8–10 minutes", vi: "8–10 phút" },
    goal: {
      en: "Point to the proof sentence in the text for every answer.",
      vi: "Chỉ tay được vào câu chứng minh trong bài cho từng đáp án.",
    },
    whatItTests: {
      en: "One short text of 3–5 paragraphs. Mostly details and reasons, sometimes the title or purpose.",
      vi: "Một bài ngắn 3–5 đoạn. Hỏi nhiều nhất về chi tiết, rồi đến lý do. Đôi khi hỏi tiêu đề hoặc mục đích bài viết.",
    },
    example: {
      en: "Why was Will surprised? → “I couldn't believe that since 1977 they never had another one.” → B",
      vi: "Vì sao Will ngạc nhiên? → “Tôi không thể tin là từ 1977 họ chưa tổ chức lại lần nào” → B",
    },
    steps: [
      {
        en: "Step 1: Read the question and underline one key word (surprised, photos, worried, Louisa).",
        vi: "Bước 1: Đọc câu hỏi, gạch một từ khóa (surprised, photos, worried, Louisa).",
      },
      {
        en: "Step 2: Find that word or a similar one in the text and read one sentence before and after it.",
        vi: "Bước 2: Tìm từ đó hoặc từ gần nghĩa trong bài, đọc thêm một câu trước và một câu sau.",
      },
      {
        en: "Step 3: Choose the option that says the same thing. Do the title question last.",
        vi: "Bước 3: Chọn đáp án nói cùng ý với câu vừa đọc. Câu hỏi tiêu đề làm sau cùng.",
      },
    ],
    traps: [
      {
        trap: { en: "Choosing something true that does not answer the question (Dad wanted a party, Question 46).", vi: "Chọn điều có thật trong bài nhưng không trả lời câu hỏi (bố muốn mở tiệc, câu 46)." },
        fix: { en: "Read the question word again: WHY was he surprised?", vi: "Đọc lại câu hỏi: VÌ SAO Will ngạc nhiên, không phải ai muốn mở tiệc." },
      },
      {
        trap: { en: "Turning the direction around: Will telling Louisa (Question 49).", vi: "Hiểu ngược chiều: Will kể cho Louisa nghe (câu 49)." },
        fix: { en: "“She was telling us” → she speaks, they listen.", vi: "“She was telling us” → bà kể, các bạn nghe." },
      },
      {
        trap: { en: "Stopping at every new word.", vi: "Gặp từ mới nào cũng dừng lại dịch." },
        fix: { en: "Skip it. You only need the sentence with the key word.", vi: "Bỏ qua. Bạn chỉ cần hiểu câu có chứa từ khóa." },
      },
    ],
    mnemonic: {
      en: "“Question first, proof second, title last”",
      vi: "“Đọc câu hỏi trước, tìm câu chứng minh, tiêu đề làm cuối”",
    },
    keyTopics: [
      { en: "Details come up most", vi: "Hỏi nhiều nhất: chi tiết" },
      { en: "Reasons and feelings", vi: "Lý do và cảm xúc" },
      { en: "Title and purpose", vi: "Tiêu đề và mục đích bài viết" },
    ],
    studyFirst: [
      "part-6-reading",
      "ky-thuat-paraphrase",
    ],
    practiceTarget: "sample",
    practiceHint: {
      en: "Go back to Step 1 and find the proof sentence for Questions 46–50",
      vi: "Quay lại Bước 1 đọc lại blog của Will và gạch chân câu chứng minh cho từng câu 46–50",
    },
  },
  {
    id: "stage-8",
    stageNumber: 8,
    partBadge: { en: "Stage 8 • Full Mock", vi: "Chặng 8 • Thi thử tổng hợp" },
    title: {
      en: "Full 60-Minute Mock Cycle with 8 Practice Sets + Sample Exam",
      vi: "Luyện đề thực chiến 60 phút: Đề mẫu + 8 Bộ đề chuẩn cấu trúc",
    },
    subtitle: {
      en: "Turn knowledge into exam-day reflexes using the 3-step Attempt → Review → Retry Wrong loop.",
      vi: "Biến kiến thức thành phản xạ phòng thi với chu trình 3 bước: Làm đề → Soát lỗi → Làm lại câu sai.",
    },
    skill: "mock",
    questionRange: { en: "450 total questions", vi: "450 câu (1 đề mẫu + 8 bộ đề)" },
    recommendedMinutes: { en: "60 minutes / test", vi: "60 phút / đề" },
    goal: {
      en: "Reach stable ≥ 8.0/10 under timed Exam Mode across your last 3 sets.",
      vi: "Đạt ổn định từ 8.0/10 trở lên ở Exam Mode (60 phút) trong 3 đề gần nhất.",
    },
    whatItTests: {
      en: "Stamina, time management, and consistency across all 6 Parts under realistic 60-minute pressure.",
      vi: "Sức bền tập trung, quản lý thời gian và độ ổn định qua cả 6 Part dưới áp lực 60 phút giống phòng thi thật.",
    },
    example: {
      en: "Tests 1–5 follow the Sample Exam closely. Tests 6–8 add new points: adjective + preposition, weather, relationships, work.",
      vi: "Đề 1–5 rất giống khuôn đề mẫu. Đề 6–8 thêm phần mới: tính từ + giới từ, thời tiết, quan hệ, công việc.",
    },
    steps: [
      {
        en: "Step 1: Do 1 full test in a quiet space without pausing the 60-minute timer.",
        vi: "Bước 1: Ngồi làm trọn 1 đề trong không gian yên tĩnh, không dừng đồng hồ 60 phút.",
      },
      {
        en: "Step 2: Open Review immediately and read the Detailed Analysis for every wrong or guessed question.",
        vi: "Bước 2: Mở Xem lại bài làm ngay sau khi nộp, đọc kỹ Phân tích chi tiết mọi câu sai hoặc đoán mò.",
      },
      {
        en: "Step 3: Wait 24 hours, then click “Retry Wrong” in History until you score 100% on those mistakes.",
        vi: "Bước 3: Sau 24 giờ, vào Lịch sử bấm “Làm lại câu sai” cho đến khi đúng 100% các câu từng sai.",
      },
    ],
    traps: [
      {
        trap: { en: "Doing 8 tests back-to-back without reviewing mistakes.", vi: "Cày liên tục 8 đề nhưng không xem lại câu sai." },
        fix: { en: "1 thoroughly reviewed test improves your score more than 4 rushed tests.", vi: "Làm kỹ và soát lỗi 1 đề giúp tăng điểm nhanh hơn làm ẩu 4 đề." },
      },
      {
        trap: { en: "Skipping Listening audio during home practice.", vi: "Ở nhà ngại nghe nên bỏ qua Part 1 & 2." },
        fix: { en: "Always use headphones and practice Part 1 & 2 at normal speed to train your ears.", vi: "Luôn đeo tai nghe luyện đủ Part 1 & 2 để quen nhịp đọc phòng thi." },
      },
    ],
    mnemonic: {
      en: "“Attempt — Review — Retry Wrong”",
      vi: "“Làm đề — Soát lỗi — Làm lại câu sai”",
    },
    keyTopics: [
      { en: "Tests 1–4: Practice Mode", vi: "Đề 1–4: Practice Mode (học sâu giải thích)" },
      { en: "Tests 5–8: Exam Mode 60'", vi: "Đề 5–8: Exam Mode 60 phút thực chiến" },
      { en: "Retry Wrong loop", vi: "Vòng lặp Làm lại câu sai trong Lịch sử" },
    ],
    studyFirst: [
      "lo-trinh-tu-on-thi",
      "gioi-thieu-chung",
    ],
    practiceTarget: "paid",
    practiceHint: {
      en: "Unlock all 8 Practice Sets (400 questions — 24,000 VND) and start Test 1",
      vi: "Luyện trọn bộ 8 Đề ôn tập (400 câu — 24.000 VND) kết hợp Đề mẫu miễn phí",
    },
  },
]

/** Số bài trong Kho Lý thuyết. Để riêng ở đây để trang chủ không phải tải toàn bộ nội dung bài. */
export const TADV_THEORY_LESSON_COUNT = 30

export const tadvStudyPlan14Days: TadvStudyDay[] = [
  {
    day: { en: "Day 1", vi: "Ngày 1" },
    focus: { en: "Starting score", vi: "Đo điểm xuất phát" },
    stages: "Chặng 1",
    action: { en: "Take the Sample Exam (60') and write down your score", vi: "Làm đề mẫu bấm giờ 60 phút, ghi lại điểm" },
    examTag: "sample",
  },
  {
    day: { en: "Day 2–3", vi: "Ngày 2–3" },
    focus: { en: "Foundations", vi: "Nền tảng cho người mất gốc" },
    stages: "Chặng 4",
    action: { en: "Sentence basics, V1–V2–V3, word types, numbers and times", vi: "Học câu tiếng Anh, V1 – V2 – V3, loại từ, số và giờ" },
    examTag: "sample",
  },
  {
    day: { en: "Day 4–8", vi: "Ngày 4–8" },
    focus: { en: "Core grammar (Part 3)", vi: "Ngữ pháp trọng tâm (Part 3)" },
    stages: "Chặng 4",
    action: { en: "Two or three short lessons a day + Part 3 of Practice 1 and 2 + 10 minutes of listening", vi: "Mỗi ngày 2–3 bài ngắn + Part 3 của Thực hành 1, 2 + nghe lại đề mẫu 10 phút" },
    examTag: "sample",
  },
  {
    day: { en: "Day 9–10", vi: "Ngày 9–10" },
    focus: { en: "Vocabulary by topic (Part 4)", vi: "Từ vựng theo chủ đề (Part 4)" },
    stages: "Chặng 5",
    action: { en: "People, travel, weather, adjectives + Part 4 of Practice 1 and 2", vi: "Người, đi lại, thời tiết, tính từ + Part 4 của Thực hành 1, 2" },
    examTag: "sample",
  },
  {
    day: { en: "Day 11", vi: "Ngày 11" },
    focus: { en: "Listening (Part 1 & 2)", vi: "Nghe (Part 1 và 2)" },
    stages: "Chặng 2 & 3",
    action: { en: "Skill lessons + Part 1 and 2 of Practice 1 and 2", vi: "Bài kỹ năng + Part 1, 2 của Thực hành 1 và 2" },
    examTag: "sample",
  },
  {
    day: { en: "Day 12", vi: "Ngày 12" },
    focus: { en: "Reading (Part 5 & 6)", vi: "Đọc (Part 5 và 6)" },
    stages: "Chặng 6 & 7",
    action: { en: "Skill lessons + Part 5 and 6 of Practice 1 and 2", vi: "Bài kỹ năng + Part 5, 6 của Thực hành 1 và 2" },
    examTag: "sample",
  },
  {
    day: { en: "Day 13", vi: "Ngày 13" },
    focus: { en: "Remaining topics", vi: "Các chủ đề còn lại" },
    stages: "Chặng 5 & 8",
    action: { en: "Places, health, work. If you own the 8 sets, take one timed", vi: "Địa điểm, sức khỏe, công việc. Có bộ 8 đề thì làm 1 đề bấm giờ" },
    examTag: "both",
  },
  {
    day: { en: "Day 14", vi: "Ngày 14" },
    focus: { en: "Final check", vi: "Tổng kiểm tra" },
    stages: "Chặng 8",
    action: { en: "Redo your mistakes, take the Sample Exam again and compare with Day 1", vi: "Làm lại câu sai, làm lại đề mẫu và so điểm với ngày 1" },
    examTag: "sample",
  },
]

export const tadvHeroMiniQuestions: TadvHeroMiniQuestion[] = [
  {
    id: "mini-p3",
    partLabel: "Part 3 • Grammar",
    prompt: "Every morning, she ___ up early and makes breakfast for her family.",
    choices: ["get", "gets", "is getting", "got"],
    correctIndex: 1,
    explanation: {
      en: "“Every morning” signals Present Simple for daily habits. Singular subject “she” takes verb + s → gets.",
      vi: "“Every morning” là dấu hiệu thì Hiện tại đơn (thói quen hằng ngày). Chủ ngữ số ít “she” → động từ thêm -s: gets.",
    },
  },
  {
    id: "mini-p4",
    partLabel: "Part 4 • Vocabulary",
    prompt: "My new ___ includes walking to work and eating more vegetables.",
    choices: ["health", "lifestyle", "yoga", "ring"],
    correctIndex: 1,
    explanation: {
      en: "Walking to work and eating vegetables describe daily habits — that is a “lifestyle” (lối sống).",
      vi: "Đi bộ đi làm và ăn nhiều rau mô tả thói quen sinh hoạt hằng ngày → “lifestyle” (lối sống).",
    },
  },
  {
    id: "mini-p1",
    partLabel: "Part 1 • Listening Trap",
    prompt: "“I have to go to the dentist at 2 for half an hour.” — “OK, let's meet at 3 then.” What time are they meeting?",
    choices: ["2:00", "2:30", "3:00"],
    correctIndex: 2,
    explanation: {
      en: "Classic Part 1 trap: 2:00 and 2:30 (half an hour) are mentioned first, but 3:00 is the final confirmed meeting time.",
      vi: "Bẫy kinh điển của Part 1: 2:00 và 2:30 đều được nhắc trước, nhưng 3:00 mới là giờ chốt cuối cùng.",
    },
  },
]

const TADV_ROADMAP_PROGRESS_KEY = "quizpka-tadv-roadmap-done-v1"

export function readTadvCompletedStages(userId?: string): string[] {
  try {
    const key = userId ? `${TADV_ROADMAP_PROGRESS_KEY}:${userId}` : TADV_ROADMAP_PROGRESS_KEY
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id): id is string => typeof id === "string")
  } catch {
    return []
  }
}

export function writeTadvCompletedStages(stageIds: string[], userId?: string): void {
  try {
    const key = userId ? `${TADV_ROADMAP_PROGRESS_KEY}:${userId}` : TADV_ROADMAP_PROGRESS_KEY
    localStorage.setItem(key, JSON.stringify(stageIds))
  } catch { /* best-effort */ }
}
