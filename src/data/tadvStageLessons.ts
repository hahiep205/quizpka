import type { LocalizedText } from "@/data/subjects"

export type TadvFormulaItem = {
  title: LocalizedText
  formula: string
  example: string
}

export type TadvTheoryTable = {
  title: LocalizedText
  headers: LocalizedText[]
  rows: LocalizedText[][]
}

export type TadvStagePracticeExample = {
  id: string
  badge: LocalizedText
  contextTitle?: LocalizedText
  contextText?: string
  prompt: string
  choices: string[]
  correctIndex: number
  /** Gợi ý riêng cho câu này, chỉ hiện ở mức Dễ */
  hint?: LocalizedText
  explanation: LocalizedText
}

export type TadvOpeningExample = {
  label: LocalizedText
  sentence: string
  highlight: string
  takeaway: LocalizedText
}

export type TadvStageLessonData = {
  summary: LocalizedText
  openingExample: TadvOpeningExample
  formulas: TadvFormulaItem[]
  table: TadvTheoryTable
  quickChecklist: LocalizedText[]
  practiceExamples: TadvStagePracticeExample[]
}

export const tadvStageLessons: Record<string, TadvStageLessonData> = {
  "stage-1": {
    summary: {
      en: "Every Phenikaa English Placement Test has 6 Parts (50 multiple-choice questions) in 60 minutes. Knowing your exact time checkpoints prevents rushing the easy Reading points at the end.",
      vi: "Đề Tiếng Anh Đầu Vào gồm đúng 6 Part (50 câu trắc nghiệm) làm trong 60 phút. Chia đúng mốc đồng hồ giúp bạn không bao giờ bị thiếu giờ ở phần Đọc dễ ăn điểm cuối bài.",
    },
    openingExample: {
      label: { en: "Real Exam Pace Snapshot", vi: "Nhịp đồng hồ thực tế phòng thi" },
      sentence: "00:00 → Part 1–2 (15') → Part 3–4 (25') → Part 5–6 (15') → Review (5') → 60:00",
      highlight: "Part 3–4 = 60% số câu (30/50)",
      takeaway: {
        en: "Keep 20 minutes left when entering Part 5 so Reading never turns into random guessing.",
        vi: "Luôn chừa ít nhất 20 phút khi sang Part 5 để không bao giờ phải đánh lụi phần Đọc dễ ăn điểm.",
      },
    },
    quickChecklist: [
      { en: "Memorize the 6-Part question count (5-5-15-15-5-5)", vi: "Thuộc cấu trúc số câu 6 Part (5-5-15-15-5-5)" },
      { en: "Apply the 45-second cap on hard questions", vi: "Áp dụng quy tắc tối đa 45 giây/câu khó" },
      { en: "Never leave any answer blank before submitting", vi: "Tuyệt đối không bỏ trống câu nào trước khi nộp" },
    ],
    formulas: [
      {
        title: { en: "60-Minute Split Formula", vi: "Công thức chia 60 phút" },
        formula: "Nghe (15') + Ngữ pháp & Từ vựng (25') + Đọc (15') + Soát bài (5') = 60'",
        example: "Còn 20 phút cuối phải bắt đầu làm Part 5 & Part 6.",
      },
      {
        title: { en: "45-Second Rule", vi: "Quy tắc 45 giây / câu" },
        formula: "Câu khó > 45s → Chọn tạm → Đi tiếp → Quay lại cuối giờ",
        example: "Không bỏ trống câu nào: chọn đại vẫn có cơ hội đúng, bỏ trống thì chắc chắn mất điểm.",
      },
    ],
    table: {
      title: { en: "6-Part Blueprint & Time Checkpoints", vi: "Bảng phân bổ 6 Part & Mốc thời gian chuẩn" },
      headers: [
        { en: "Part", vi: "Part" },
        { en: "Skill", vi: "Kỹ năng" },
        { en: "Questions", vi: "Số câu" },
        { en: "Target Time", vi: "Thời gian" },
        { en: "Clock Checkpoint", vi: "Mốc đồng hồ còn lại" },
      ],
      rows: [
        [{ en: "Part 1", vi: "Part 1" }, { en: "Short Listening", vi: "Nghe ngắn" }, { en: "5 (1–5)", vi: "5 (1–5)" }, { en: "6–7'", vi: "6–7'" }, { en: "53' left", vi: "Còn 53 phút" }],
        [{ en: "Part 2", vi: "Part 2" }, { en: "Conversation", vi: "Hội thoại dài" }, { en: "5 (6–10)", vi: "5 (6–10)" }, { en: "7–8'", vi: "7–8'" }, { en: "45' left", vi: "Còn 45 phút" }],
        [{ en: "Part 3", vi: "Part 3" }, { en: "Grammar", vi: "Ngữ pháp" }, { en: "15 (11–25)", vi: "15 (11–25)" }, { en: "12–13'", vi: "12–13'" }, { en: "32' left", vi: "Còn 32 phút" }],
        [{ en: "Part 4", vi: "Part 4" }, { en: "Vocabulary", vi: "Từ vựng" }, { en: "15 (26–40)", vi: "15 (26–40)" }, { en: "12–13'", vi: "12–13'" }, { en: "20' left", vi: "Còn 20 phút" }],
        [{ en: "Part 5", vi: "Part 5" }, { en: "Notices / Messages", vi: "Thông báo / Tin nhắn" }, { en: "5 (41–45)", vi: "5 (41–45)" }, { en: "6–7'", vi: "6–7'" }, { en: "13' left", vi: "Còn 13 phút" }],
        [{ en: "Part 6", vi: "Part 6" }, { en: "Reading Blog", vi: "Đọc hiểu đoạn văn" }, { en: "5 (46–50)", vi: "5 (46–50)" }, { en: "8'", vi: "8'" }, { en: "5' review", vi: "Dư 5 phút soát" }],
      ],
    },
    practiceExamples: [
      {
        id: "s1-ex1",
        badge: { en: "Strategy Check 1", vi: "Ví dụ chiến lược 1" },
        prompt: "Bạn đang làm tới câu 22 (Part 3 Grammar) và gặp 1 câu rất phân vân đã mất gần 1 phút. Cách xử lý tối ưu nhất là gì?",
        choices: [
          "Dừng lại suy nghĩ thêm 3 phút cho chắc chắn rồi mới đi tiếp",
          "Loại trừ đáp án sai, chọn phương án hợp lý nhất rồi chuyển ngay câu 23",
          "Để trống câu 22, không chọn gì cả",
        ],
        correctIndex: 1,
        explanation: {
          en: "Never stall over 45s on 1 question. Eliminating wrong options and picking your best guess protects your time for Part 5 & 6 and avoids leaving blanks.",
          vi: "Không sa đà quá 45 giây cho 1 câu. Loại trừ rồi chọn tạm giúp bảo toàn thời gian cho Part 5 & 6 và không bao giờ bị mất điểm oan do bỏ trống.",
        },
      },
      {
        id: "s1-ex2",
        badge: { en: "Strategy Check 2", vi: "Ví dụ chiến lược 2" },
        prompt: "Trong đề Tiếng Anh Đầu Vào 50 câu (60 phút), hai phần nào chiếm tỷ trọng điểm lớn nhất (tổng 60% số câu)?",
        choices: [
          "Part 1 & Part 2 (Nghe)",
          "Part 3 (Ngữ pháp) & Part 4 (Từ vựng)",
          "Part 5 & Part 6 (Đọc hiểu)",
        ],
        correctIndex: 1,
        explanation: {
          en: "Part 3 (15 Qs) + Part 4 (15 Qs) = 30/50 questions (60% of the exam). Mastering these two parts gives the fastest score boost.",
          vi: "Part 3 (15 câu) + Part 4 (15 câu) = 30/50 câu (chiếm 60% tổng điểm). Chắc hai phần này sẽ giúp điểm tăng vọt nhanh nhất.",
        },
      },
      {
        id: "s1-ex3",
        badge: { en: "Strategy Check 3", vi: "Ví dụ chiến lược 3" },
        prompt: "Khi đồng hồ đếm ngược còn đúng 20 phút, bạn lý tưởng nên đang ở mốc nào của bài thi?",
        choices: [
          "Đang nghe xong Part 1",
          "Bắt đầu bước sang Part 5 (Biển báo / Tin nhắn)",
          "Vẫn đang ở câu 15 của Part 3",
        ],
        correctIndex: 1,
        explanation: {
          en: "At 20 minutes left, finishing Part 4 and entering Part 5 leaves 15' for Reading (10 Qs) + 5' final review.",
          vi: "Còn 20 phút là mốc vàng để sang Part 5: bạn có 15 phút làm trọn 10 câu Đọc (Part 5 & 6) và dư 5 phút soát bài.",
        },
      },
    ],
  },

  "stage-2": {
    summary: {
      en: "Part 1 has 5 short talks. In the Sample Exam each one asks for one small thing: a time, a day, a way to travel, a meal or a present. All three choices are mentioned, and only one is the final answer.",
      vi: "Part 1 có 5 đoạn nói rất ngắn. Trong đề mẫu, mỗi đoạn chỉ hỏi một thứ nhỏ: giờ hẹn, ngày hẹn, phương tiện, món đã ăn, món quà. Băng thường nhắc tới cả 3 đáp án, nhưng chỉ một cái là kết quả cuối cùng. Bạn không cần hiểu hết từng từ, chỉ cần biết hai cái còn lại bị loại vì sao.",
    },
    openingExample: {
      label: { en: "Sample Exam, Question 1", vi: "Đề mẫu, câu 1" },
      sentence: "“I have to go to the dentist's at 2. I'll be there for about half an hour.” – “OK, let's meet at 3 then.”",
      highlight: "let's … then = câu chốt",
      takeaway: {
        en: "2:00 is the dentist, 2:30 is when it ends, 3:00 is the meeting. Choose C.",
        vi: "2:00 là giờ khám răng, 2:30 là lúc khám xong, 3:00 mới là giờ gặp. Chọn C.",
      },
    },
    quickChecklist: [
      { en: "I know which word the question starts with: What time, When, How, What or Which", vi: "Tôi biết câu hỏi bắt đầu bằng từ gì: What time (mấy giờ), When (khi nào), How (bằng cách nào), What / Which (cái gì)" },
      { en: "I can say why each of the other two choices is wrong", vi: "Tôi nói được vì sao hai đáp án còn lại sai" },
      { en: "I wait for “but”, “so”, “let's … then” before choosing", vi: "Tôi chờ nghe but (nhưng), so (nên), let's … then (vậy thì) rồi mới chọn" },
    ],
    formulas: [
      {
        title: { en: "Final agreement", vi: "Câu chốt kế hoạch" },
        formula: "Let's + V … then  /  I can do + ngày  →  OK / Great / Sounds good",
        example: "I'm not free on Thursday, but I can do Tuesday. – OK, that's great. → Tuesday (câu 2)",
      },
      {
        title: { en: "Wish vs. real result", vi: "Muốn ≠ thật sự có" },
        formula: "wanted / asked for … but … , so + kết quả thật",
        example: "I wanted fish, but they didn't have any, so I had chicken. → chicken (câu 4)",
      },
      {
        title: { en: "Whose thing is it?", vi: "Của ai?" },
        formula: "Tên người + had / got …  ≠  I had / got …",
        example: "Anna had a really nice pasta dish. → pasta là của Anna, không phải của bạn nam (câu 4)",
      },
    ],
    table: {
      title: { en: "The 5 question types in Part 1 of the Sample Exam", vi: "5 dạng câu hỏi Part 1 trong đề mẫu" },
      headers: [
        { en: "Question", vi: "Câu" },
        { en: "Asks about", vi: "Hỏi gì" },
        { en: "Words that decide it", vi: "Câu quyết định đáp án" },
        { en: "Why the others fail", vi: "Vì sao hai cái kia sai" },
      ],
      rows: [
        [{ en: "1. What time…?", vi: "1. What time…? (mấy giờ)" }, { en: "Meeting time", vi: "Giờ gặp" }, { en: "let's meet at 3 then", vi: "let's meet at 3 then" }, { en: "2:00 is the dentist; 2:30 is the end", vi: "2:00 là giờ nha sĩ, 2:30 là lúc xong" }],
        [{ en: "2. When…?", vi: "2. When…? (khi nào)" }, { en: "Day", vi: "Ngày" }, { en: "I can do Tuesday", vi: "I can do Tuesday" }, { en: "Busy Monday, not free Thursday", vi: "Thứ Hai bận, thứ Năm không rảnh" }],
        [{ en: "3. How…?", vi: "3. How…? (bằng cách nào)" }, { en: "Transport", vi: "Phương tiện" }, { en: "My mum… can take us", vi: "My mum… can take us" }, { en: "Bus is a suggestion; train is last time", vi: "Bus là gợi ý, train là chuyện lần trước" }],
        [{ en: "4. What did … eat?", vi: "4. What did … eat? (đã ăn gì)" }, { en: "Food", vi: "Món ăn" }, { en: "so I had chicken", vi: "so I had chicken" }, { en: "Pasta is Anna's; fish was sold out", vi: "Pasta là của Anna, cá đã hết" }],
        [{ en: "5. Which present…?", vi: "5. Which present…? (món quà nào)" }, { en: "Present", vi: "Món quà" }, { en: "Did she give you money then? – Yes", vi: "Did she give you money then? – Yes" }, { en: "Phone is a request; clothes are a plan", vi: "Điện thoại là xin, quần áo là định mua" }],
      ],
    },
    practiceExamples: [
      {
        id: "s2-ex1",
        badge: { en: "Like Question 1 · Time", vi: "Giống câu 1 · Giờ hẹn" },
        contextTitle: { en: "Conversation", vi: "Hội thoại" },
        contextText: "Girl: What time does your piano lesson finish?\nBoy: It starts at 4 and lasts an hour.\nGirl: Shall we go shopping at 5, then?\nBoy: I need to eat first. Let's say half past five.\nGirl: OK!",
        prompt: "What time will they go shopping?",
        choices: ["4:00", "5:00", "5:30"],
        correctIndex: 2,
        hint: { en: "Which time does the girl say OK to?", vi: "Giờ nào được bạn nữ đồng ý bằng “OK”?" },
        explanation: {
          en: "4:00 is the start of the lesson. 5:00 is refused (“I need to eat first”). Half past five = 5:30 is agreed.",
          vi: "4:00 là giờ bắt đầu học đàn. 5:00 bị từ chối vì cần ăn trước. Half past five = 5 giờ rưỡi, được đồng ý.",
        },
      },
      {
        id: "s2-ex2",
        badge: { en: "Like Question 2 · Day", vi: "Giống câu 2 · Ngày hẹn" },
        contextTitle: { en: "Conversation", vi: "Hội thoại" },
        contextText: "Man: Can we clean the garage on Saturday?\nWoman: I'm visiting my parents then. What about Friday or Sunday?\nMan: I work late on Friday. Sunday is fine.\nWoman: Great.",
        prompt: "When will they clean the garage?",
        choices: ["Friday", "Saturday", "Sunday"],
        correctIndex: 2,
        hint: { en: "Cross out every day somebody is busy.", vi: "Gạch những ngày có người bận." },
        explanation: {
          en: "Saturday: visiting parents. Friday: working late. Sunday is fine for both.",
          vi: "Thứ Bảy đi thăm bố mẹ, thứ Sáu làm về muộn. Chỉ còn Chủ nhật cả hai cùng được.",
        },
      },
      {
        id: "s2-ex3",
        badge: { en: "Like Question 3 · Transport", vi: "Giống câu 3 · Phương tiện" },
        contextTitle: { en: "Conversation", vi: "Hội thoại" },
        contextText: "Girl: How are we getting to the stadium? By bus?\nBoy: The bus is always full on match days. We could cycle.\nGirl: My bike is broken. Let's walk, it isn't far.\nBoy: OK.",
        prompt: "How will they get to the stadium?",
        choices: ["on foot", "by bike", "by bus"],
        correctIndex: 0,
        hint: { en: "“Walk” has another name in the choices.", vi: "“Walk” (đi bộ) được viết bằng từ khác trong đáp án." },
        explanation: {
          en: "Bus is full, the bike is broken. “Let's walk” = on foot.",
          vi: "Xe buýt đông, xe đạp hỏng. “Let's walk” (đi bộ nhé) = on foot.",
        },
      },
      {
        id: "s2-ex4",
        badge: { en: "Like Question 4 · Food", vi: "Giống câu 4 · Món đã ăn" },
        contextTitle: { en: "Conversation", vi: "Hội thoại" },
        contextText: "Woman: Did you have the soup at the new café?\nMan: My wife did. I asked for a burger, but the kitchen was closed, so I just had a sandwich.",
        prompt: "What did the man eat?",
        choices: ["soup", "a sandwich", "a burger"],
        correctIndex: 1,
        hint: { en: "Listen to what comes after “so”.", vi: "Nghe phần đứng sau “so” (nên)." },
        explanation: {
          en: "The soup was his wife's. He asked for a burger but did not get one, so he had a sandwich.",
          vi: "Súp là của vợ. Burger là món gọi nhưng bếp đóng cửa. Sau “so” là món thật: sandwich.",
        },
      },
      {
        id: "s2-ex5",
        badge: { en: "Like Question 5 · Present", vi: "Giống câu 5 · Món quà" },
        contextTitle: { en: "Conversation", vi: "Hội thoại" },
        contextText: "Boy: Is that watch a birthday present from your dad?\nGirl: No, my brother gave me this. Dad bought me concert tickets.\nBoy: Lucky you! Did you get any books?\nGirl: Not this year.",
        prompt: "What did the girl's father give her?",
        choices: ["a watch", "concert tickets", "a book"],
        correctIndex: 1,
        hint: { en: "Match each present with a person.", vi: "Ghép từng món quà với đúng người tặng." },
        explanation: {
          en: "The watch is from her brother. No books this year. Dad bought concert tickets.",
          vi: "Đồng hồ là của anh trai tặng. Năm nay không có sách. Bố mua vé xem hòa nhạc.",
        },
      },
    ],
  },
  "stage-3": {
    summary: {
      en: "Part 2 is one longer talk between two friends. In the Sample Exam, Louis and Charlotte talk about a computer game, and Questions 6–10 follow the talk from beginning to end. The right answer usually says the same idea in different words.",
      vi: "Part 2 là một đoạn nói chuyện dài hơn giữa hai người bạn. Trong đề mẫu, Louis và Charlotte nói về một trò chơi máy tính, và câu 6–10 đi lần lượt từ đầu tới cuối đoạn. Đáp án đúng thường nói lại ý trong băng bằng từ khác: “isn't easy” (không dễ) thành “hard” (khó).",
    },
    openingExample: {
      label: { en: "Sample Exam, Question 7", vi: "Đề mẫu, câu 7" },
      sentence: "“It's not new, but it's my favourite game because it isn't easy.”",
      highlight: "isn't easy = hard",
      takeaway: {
        en: "You never hear the word “hard”, but it is the answer. “New” is a trap because of “not”.",
        vi: "Băng không hề nói từ “hard”, nhưng đó là đáp án. “New” là bẫy vì đứng trước nó có “not”.",
      },
    },
    quickChecklist: [
      { en: "I read Questions 6–10 before the audio starts", vi: "Tôi đọc hết câu 6–10 trước khi băng chạy" },
      { en: "I know the time words: quarter = 15 minutes, half = 30 minutes", vi: "Tôi nhớ: quarter = 15 phút, half = 30 phút" },
      { en: "If I miss one question, I move on and catch it on the second listening", vi: "Lỡ một câu thì tôi bỏ qua ngay, chờ lần nghe thứ hai" },
    ],
    formulas: [
      {
        title: { en: "Same idea, other words", vi: "Cùng ý, khác từ" },
        formula: "not + từ trái nghĩa  =  từ cần tìm",
        example: "isn't easy = hard (câu 7) · something to eat = food (câu 10)",
      },
      {
        title: { en: "People who are ruled out", vi: "Loại từng người" },
        formula: "too busy / only likes …  →  loại     But … so I want to …  →  chọn",
        example: "My brother's too busy studying… But my granddad has lots of time, so I want to play with him. (câu 8)",
      },
      {
        title: { en: "Lengths of time", vi: "Đọc thời lượng" },
        formula: "a quarter of an hour = 15'  ·  half an hour = 30'  ·  three quarters of an hour = 45'",
        example: "And on Saturday, three quarters of an hour! → forty-five minutes (câu 9)",
      },
    ],
    table: {
      title: { en: "The 5 question types in Part 2 of the Sample Exam", vi: "5 dạng câu hỏi Part 2 trong đề mẫu" },
      headers: [
        { en: "Question", vi: "Câu" },
        { en: "You hear", vi: "Trong băng nói" },
        { en: "The answer says", vi: "Đáp án viết" },
        { en: "Trap", vi: "Bẫy" },
      ],
      rows: [
        [{ en: "6. Where … find out?", vi: "6. Where … find out? (biết từ đâu)" }, { en: "there was an ad for it", vi: "there was an ad for it" }, { en: "a magazine advertisement", vi: "a magazine advertisement (quảng cáo tạp chí)" }, { en: "Website = where mum bought it", vi: "Website là nơi mẹ mua" }],
        [{ en: "7. … because", vi: "7. … because (vì sao)" }, { en: "it isn't easy", vi: "it isn't easy" }, { en: "it's hard", vi: "it's hard (khó)" }, { en: "not new, not funny", vi: "not new, not funny: có “not”" }],
        [{ en: "8. Who…?", vi: "8. Who…? (ai)" }, { en: "But my granddad has lots of time", vi: "But my granddad has lots of time" }, { en: "his granddad", vi: "his granddad (ông)" }, { en: "Brother is busy; Amy likes board games", vi: "Anh trai bận, Amy chỉ thích board games" }],
        [{ en: "9. How long…?", vi: "9. How long…? (bao lâu)" }, { en: "Saturday, three quarters of an hour", vi: "Saturday, three quarters of an hour" }, { en: "forty-five minutes", vi: "forty-five minutes (45 phút)" }, { en: "Other times belong to other days", vi: "Các số khác là của ngày khác" }],
        [{ en: "10. Which … best?", vi: "10. Which … best? (thích nhất)" }, { en: "the bit I enjoy most is finding something to eat", vi: "the bit I enjoy most is finding something to eat" }, { en: "finding food", vi: "finding food (tìm đồ ăn)" }, { en: "really good ≠ best; least favourite = worst", vi: "really good chưa phải nhất, least favourite = ít thích nhất" }],
      ],
    },
    practiceExamples: [
      {
        id: "s3-ex1",
        badge: { en: "Like Question 6 · Source", vi: "Giống câu 6 · Biết từ đâu" },
        contextTitle: { en: "Mia and Ben talk about a cooking club", vi: "Mia và Ben nói về câu lạc bộ nấu ăn" },
        contextText: "Mia: I've joined a cooking club, Ben!\nBen: Really? Did you see it on the school website?\nMia: No. There was a poster in the library, so I asked my teacher about it.",
        prompt: "Where did Mia first learn about the club?",
        choices: ["from a poster", "from the school website", "from her teacher"],
        correctIndex: 0,
        hint: { en: "What happened BEFORE she asked her teacher?", vi: "Trước khi hỏi cô giáo, Mia đã thấy gì?" },
        explanation: {
          en: "She saw the poster first. The website was Ben's guess and got a “No”.",
          vi: "Mia thấy tấm áp phích trước, sau đó mới hỏi giáo viên. Website chỉ là Ben đoán và bị trả lời “No”.",
        },
      },
      {
        id: "s3-ex2",
        badge: { en: "Like Question 7 · Reason", vi: "Giống câu 7 · Lý do" },
        contextTitle: { en: "Mia and Ben talk about a cooking club", vi: "Mia và Ben nói về câu lạc bộ nấu ăn" },
        contextText: "Ben: I went there last year. It isn't cheap and it isn't near my house.\nMia: So why do you like it?\nBen: Because the teacher makes difficult recipes simple.",
        prompt: "Ben likes the club because",
        choices: ["it's cheap.", "it's close to his house.", "the teacher explains things well."],
        correctIndex: 2,
        hint: { en: "Watch the word “isn't”.", vi: "Để ý chữ “isn't” (không)." },
        explanation: {
          en: "“Isn't cheap” and “isn't near” cancel A and B. Makes difficult recipes simple = explains well.",
          vi: "“Isn't cheap” (không rẻ) và “isn't near” (không gần) loại A, B. Làm món khó thành dễ = dạy dễ hiểu.",
        },
      },
      {
        id: "s3-ex3",
        badge: { en: "Like Question 8 · Person", vi: "Giống câu 8 · Với ai" },
        contextTitle: { en: "Mia and Ben talk about a cooking club", vi: "Mia và Ben nói về câu lạc bộ nấu ăn" },
        contextText: "Ben: Who will you cook with?\nMia: My sister hates cooking, and my best friend has football practice. But my dad finishes work early, so I'll ask him.",
        prompt: "Who does Mia want to cook with?",
        choices: ["her best friend", "her dad", "her sister"],
        correctIndex: 1,
        hint: { en: "Who comes after “But”?", vi: "Ai được nhắc sau “But”?" },
        explanation: {
          en: "Sister hates cooking, friend is busy. After “But… so”: her dad.",
          vi: "Chị/em gái ghét nấu ăn, bạn thân bận đá bóng. Sau “But … so” là bố.",
        },
      },
      {
        id: "s3-ex4",
        badge: { en: "Like Question 9 · Length of time", vi: "Giống câu 9 · Thời lượng" },
        contextTitle: { en: "Mia and Ben talk about a cooking club", vi: "Mia và Ben nói về câu lạc bộ nấu ăn" },
        contextText: "Mia: How long do your classes last?\nBen: The first one was two hours. The next one was only an hour. And last Tuesday we cooked for an hour and a quarter.",
        prompt: "How long was Ben's class last Tuesday?",
        choices: ["sixty minutes", "seventy-five minutes", "two hours"],
        correctIndex: 1,
        hint: { en: "An hour = 60. A quarter = 15.", vi: "An hour = 60 phút. A quarter = 15 phút." },
        explanation: {
          en: "An hour and a quarter = 60 + 15 = 75 minutes.",
          vi: "An hour and a quarter = 60 + 15 = 75 phút. Hai con số kia thuộc buổi học khác.",
        },
      },
      {
        id: "s3-ex5",
        badge: { en: "Like Question 10 · Favourite", vi: "Giống câu 10 · Thích nhất" },
        contextTitle: { en: "Mia and Ben talk about a cooking club", vi: "Mia và Ben nói về câu lạc bộ nấu ăn" },
        contextText: "Ben: What do you like doing there?\nMia: Making bread is fun, and washing up is boring. But my favourite part is decorating cakes.",
        prompt: "Which does Mia enjoy most?",
        choices: ["making bread", "washing the dishes", "making cakes look beautiful"],
        correctIndex: 2,
        hint: { en: "“Fun” is good, but which one is the “favourite”?", vi: "“Fun” là vui, nhưng cái nào là “favourite” (thích nhất)?" },
        explanation: {
          en: "Favourite part = enjoy most. Decorating cakes = making cakes look beautiful.",
          vi: "Favourite part = enjoy most (thích nhất). Decorating cakes (trang trí bánh) = làm bánh trông đẹp.",
        },
      },
    ],
  },
  "stage-4": {
    summary: {
      en: "Part 3 has 15 grammar questions, one grammar point each. You do not need to translate the whole sentence: find the signal word first, then choose the form that goes with it. The table below lists all 15 points of the Sample Exam.",
      vi: "Part 3 có 15 câu ngữ pháp, mỗi câu kiểm tra đúng một điểm. Bạn không cần dịch cả câu: hãy tìm “từ dấu hiệu” trước, rồi chọn dạng đi với nó. Bảng bên dưới liệt kê đủ 15 điểm của đề mẫu. Mất gốc thì mỗi ngày học 2–3 điểm là vừa.",
    },
    openingExample: {
      label: { en: "Sample Exam, Question 11", vi: "Đề mẫu, câu 11" },
      sentence: "Every morning, she ___ up early and makes breakfast for her family.",
      highlight: "Every morning + she → V-s → gets",
      takeaway: {
        en: "One signal (every morning) and one subject (she) are enough to choose “gets”.",
        vi: "Chỉ cần thấy “every morning” (mỗi sáng) và chủ ngữ “she” là chọn được gets.",
      },
    },
    quickChecklist: [
      { en: "I look for the signal word before I translate", vi: "Tôi tìm từ dấu hiệu trước khi dịch câu" },
      { en: "I check the subject: he / she / it needs -s in the present", vi: "Tôi kiểm tra chủ ngữ: he / she / it ở hiện tại thì động từ thêm -s" },
      { en: "I know that “if” never goes with “will” or “would” in the same half", vi: "Tôi nhớ: vế có “if” không dùng will hay would" },
    ],
    formulas: [
      {
        title: { en: "Present Simple (Q11)", vi: "Hiện tại đơn – việc lặp lại (câu 11)" },
        formula: "I / you / we / they + V     he / she / it + V-s",
        example: "Every morning, she gets up early.",
      },
      {
        title: { en: "Past Simple & Past Perfect (Q14, 19)", vi: "Quá khứ đơn & quá khứ hoàn thành (câu 14, 19)" },
        formula: "Đã xong: S + V2     Xong TRƯỚC một việc quá khứ khác: S + had + V3",
        example: "We went to the beach. · She told me she had already left.",
      },
      {
        title: { en: "Present Perfect (Q17)", vi: "Hiện tại hoàn thành – đã từng mấy lần (câu 17)" },
        formula: "S + have / has + V3 + … times",
        example: "I have been to Paris three times.",
      },
      {
        title: { en: "Conditionals 1 & 2 (Q18, 22)", vi: "Câu điều kiện loại 1 và 2 (câu 18, 22)" },
        formula: "If + hiện tại đơn, … will + V     If + quá khứ đơn, … would + V",
        example: "If she studies, she will pass. · If I had more free time, I would learn.",
      },
      {
        title: { en: "Passive (Q20)", vi: "Bị động – được / bị (câu 20)" },
        formula: "S + is / are + V3 + by …",
        example: "The Eiffel Tower is visited by millions of tourists.",
      },
      {
        title: { en: "Comparative (Q13)", vi: "So sánh hơn (câu 13)" },
        formula: "tính từ ngắn + -er + than     more + tính từ dài + than",
        example: "This new laptop is much lighter than my old one.",
      },
    ],
    table: {
      title: { en: "All 15 grammar points in the Sample Exam", vi: "Đủ 15 điểm ngữ pháp trong đề mẫu" },
      headers: [
        { en: "Q", vi: "Câu" },
        { en: "Grammar point", vi: "Điểm ngữ pháp" },
        { en: "Signal in the sentence", vi: "Dấu hiệu trong câu" },
        { en: "What to choose", vi: "Chọn dạng nào" },
      ],
      rows: [
        [{ en: "11", vi: "11" }, { en: "Present Simple", vi: "Hiện tại đơn" }, { en: "Every morning + she", vi: "Every morning + she" }, { en: "V-s: gets", vi: "V-s: gets" }],
        [{ en: "12", vi: "12" }, { en: "Prohibition", vi: "Cấm đoán" }, { en: "it's not allowed", vi: "it's not allowed (không được phép)" }, { en: "mustn't + V", vi: "mustn't + V" }],
        [{ en: "13", vi: "13" }, { en: "Comparative", vi: "So sánh hơn" }, { en: "than", vi: "than (hơn)" }, { en: "-er: lighter", vi: "-er: lighter" }],
        [{ en: "14", vi: "14" }, { en: "Past Simple", vi: "Quá khứ đơn" }, { en: "Last weekend", vi: "Last weekend (cuối tuần trước)" }, { en: "V2: went", vi: "Cột 2: went" }],
        [{ en: "15", vi: "15" }, { en: "many / much", vi: "many / much" }, { en: "aren't + students (plural)", vi: "aren't + students (đếm được)" }, { en: "many", vi: "many" }],
        [{ en: "16", vi: "16" }, { en: "will", vi: "will – quyết định ngay" }, { en: "Don't worry…; I ___", vi: "Don't worry…; I ___ (nhận làm giúp)" }, { en: "will + V", vi: "will + V" }],
        [{ en: "17", vi: "17" }, { en: "Present Perfect", vi: "Hiện tại hoàn thành" }, { en: "three times", vi: "three times (ba lần)" }, { en: "have been", vi: "have + V3: have been" }],
        [{ en: "18", vi: "18" }, { en: "First conditional", vi: "Điều kiện loại 1" }, { en: "If … , … will", vi: "If … , … will" }, { en: "Present Simple: studies", vi: "Hiện tại đơn: studies" }],
        [{ en: "19", vi: "19" }, { en: "Past Perfect", vi: "Quá khứ hoàn thành" }, { en: "told me + already left", vi: "told me + already left" }, { en: "had + V3", vi: "had + V3" }],
        [{ en: "20", vi: "20" }, { en: "Passive", vi: "Bị động" }, { en: "by millions of tourists", vi: "by … (bởi)" }, { en: "is visited", vi: "is + V3: is visited" }],
        [{ en: "21", vi: "21" }, { en: "Reported speech", vi: "Tường thuật" }, { en: "said that", vi: "said that (nói rằng)" }, { en: "will → would", vi: "will → would" }],
        [{ en: "22", vi: "22" }, { en: "Second conditional", vi: "Điều kiện loại 2" }, { en: "If … , … would", vi: "If … , … would" }, { en: "Past Simple: had", vi: "Quá khứ đơn: had" }],
        [{ en: "23", vi: "23" }, { en: "Preposition of place", vi: "Giới từ nơi chốn" }, { en: "the bank and the café", vi: "A and B (hai nơi)" }, { en: "between", vi: "between (ở giữa)" }],
        [{ en: "24", vi: "24" }, { en: "used to", vi: "used to – trước đây từng" }, { en: "but he quit years ago", vi: "but he quit years ago (đã bỏ)" }, { en: "used to + V", vi: "used to + V" }],
        [{ en: "25", vi: "25" }, { en: "any- words", vi: "Nhóm any-" }, { en: "couldn't", vi: "couldn't (câu có not)" }, { en: "anywhere", vi: "anywhere" }],
      ],
    },
    practiceExamples: [
      {
        id: "s4-ex1",
        badge: { en: "Like Question 11", vi: "Giống câu 11 · Hiện tại đơn" },
        prompt: "My father ___ his coffee without sugar every morning.",
        choices: ["is drinking", "drink", "drank", "drinks"],
        correctIndex: 3,
        hint: { en: "“Every morning” + my father (= he)", vi: "“Every morning” + my father (= he)" },
        explanation: {
          en: "A daily habit → Present Simple. My father = he → drinks.",
          vi: "Việc lặp lại mỗi sáng → hiện tại đơn. My father = he nên động từ thêm -s: drinks.",
        },
      },
      {
        id: "s4-ex2",
        badge: { en: "Like Question 12", vi: "Giống câu 12 · Cấm đoán" },
        prompt: "You ___ use your phone in the exam room. It's against the rules.",
        choices: ["can", "mustn't", "don't have to", "have to"],
        correctIndex: 1,
        hint: { en: "Against the rules = not allowed", vi: "Against the rules = trái quy định, tức là bị cấm" },
        explanation: {
          en: "Against the rules = forbidden → mustn't. “Don't have to” only means it is not necessary.",
          vi: "Trái quy định = cấm → mustn't. “Don't have to” chỉ là không cần, nên sai nghĩa.",
        },
      },
      {
        id: "s4-ex3",
        badge: { en: "Like Question 13", vi: "Giống câu 13 · So sánh hơn" },
        prompt: "This blue bag is much ___ than the black one.",
        choices: ["cheapest", "the cheapest", "more cheap", "cheaper"],
        correctIndex: 3,
        hint: { en: "Look at the word after the gap: than", vi: "Nhìn chữ sau chỗ trống: than" },
        explanation: {
          en: "Than → comparative. Cheap is short → cheaper.",
          vi: "Có “than” → so sánh hơn. Cheap là từ ngắn nên thêm -er: cheaper.",
        },
      },
      {
        id: "s4-ex4",
        badge: { en: "Like Question 14", vi: "Giống câu 14 · Quá khứ đơn" },
        prompt: "Two days ago, my sister ___ a new pair of shoes.",
        choices: ["bought", "buys", "buying", "has bought"],
        correctIndex: 0,
        hint: { en: "“Ago” = finished past", vi: "“Ago” = cách đây, việc đã xong" },
        explanation: {
          en: "“Two days ago” is a finished time → Past Simple: buy → bought.",
          vi: "“Two days ago” (hai ngày trước) là mốc đã qua → cột 2: buy → bought.",
        },
      },
      {
        id: "s4-ex5",
        badge: { en: "Like Question 15", vi: "Giống câu 15 · many / much" },
        prompt: "There isn't ___ milk left. Can you buy a bottle on your way home?",
        choices: ["many", "a few", "much", "some"],
        correctIndex: 2,
        hint: { en: "Can you count milk: one milk, two milks?", vi: "Sữa có đếm “một sữa, hai sữa” được không?" },
        explanation: {
          en: "Milk is uncountable and the sentence is negative → much.",
          vi: "Milk (sữa) không đếm được, câu lại có not → much. Many và a few chỉ đi với thứ đếm được.",
        },
      },
      {
        id: "s4-ex6",
        badge: { en: "Like Question 16", vi: "Giống câu 16 · will" },
        prompt: "Your bag looks heavy. I ___ carry it for you.",
        choices: ["would", "am going to", "going to", "will"],
        correctIndex: 3,
        hint: { en: "The speaker decides right now.", vi: "Người nói vừa quyết định giúp ngay lúc này." },
        explanation: {
          en: "An offer made at the moment of speaking → will.",
          vi: "Vừa thấy túi nặng liền đề nghị giúp → will. “Am going to” dành cho kế hoạch đã tính từ trước.",
        },
      },
      {
        id: "s4-ex7",
        badge: { en: "Like Question 17", vi: "Giống câu 17 · Hiện tại hoàn thành" },
        prompt: "I ___ this film four times so far.",
        choices: ["saw", "have seen", "was seeing", "had seen"],
        correctIndex: 1,
        hint: { en: "“Four times so far” = up to now", vi: "“Four times so far” = bốn lần tính tới giờ" },
        explanation: {
          en: "Counting experiences up to now → have + V3: have seen.",
          vi: "Đếm số lần tính tới bây giờ → have + V3: have seen.",
        },
      },
      {
        id: "s4-ex8",
        badge: { en: "Like Question 18", vi: "Giống câu 18 · Điều kiện loại 1" },
        prompt: "If Nam ___ up late again, he will miss the bus.",
        choices: ["will wake", "woke", "wakes", "wake"],
        correctIndex: 2,
        hint: { en: "The other half has “will”.", vi: "Vế kia có “will”." },
        explanation: {
          en: "Will in the main half → Present Simple after If. Nam = he → wakes.",
          vi: "Vế kia có will → sau If dùng hiện tại đơn. Nam = he nên thêm -s: wakes.",
        },
      },
      {
        id: "s4-ex9",
        badge: { en: "Like Question 19", vi: "Giống câu 19 · Quá khứ hoàn thành" },
        prompt: "When we got to the cinema, the film ___ already started.",
        choices: ["had", "has", "was", "have"],
        correctIndex: 0,
        hint: { en: "Which happened first: we arrived or the film started?", vi: "Việc nào xảy ra trước: chúng tôi tới hay phim chiếu?" },
        explanation: {
          en: "The film started BEFORE we arrived → had + V3.",
          vi: "Phim chiếu TRƯỚC khi chúng tôi tới → had + V3: had already started.",
        },
      },
      {
        id: "s4-ex10",
        badge: { en: "Like Question 20", vi: "Giống câu 20 · Bị động" },
        prompt: "This kind of cake ___ by families in many countries every Christmas.",
        choices: ["eats", "is eaten", "is eating", "ate"],
        correctIndex: 1,
        hint: { en: "Can a cake eat something?", vi: "Cái bánh có tự ăn được không?" },
        explanation: {
          en: "The cake is eaten by people → is + V3. “Every Christmas” → present.",
          vi: "Bánh ĐƯỢC ăn, lại có “by” → is + V3: is eaten. “Every Christmas” là hiện tại.",
        },
      },
      {
        id: "s4-ex11",
        badge: { en: "Like Question 21", vi: "Giống câu 21 · Tường thuật" },
        prompt: "He said that he ___ me the next day.",
        choices: ["calls", "will call", "has called", "would call"],
        correctIndex: 3,
        hint: { en: "After “said”, will becomes…?", vi: "Sau “said”, will đổi thành gì?" },
        explanation: {
          en: "He said: “I will call you tomorrow.” After said → would call.",
          vi: "Câu gốc: “I will call you tomorrow.” Kể lại bằng said thì will → would.",
        },
      },
      {
        id: "s4-ex12",
        badge: { en: "Like Question 22", vi: "Giống câu 22 · Điều kiện loại 2" },
        prompt: "If we ___ a bigger garden, we would grow our own vegetables.",
        choices: ["have", "had", "would have", "will have"],
        correctIndex: 1,
        hint: { en: "The other half has “would”.", vi: "Vế kia có “would”." },
        explanation: {
          en: "Would in the main half → Past Simple after If: had.",
          vi: "Vế kia có would → sau If dùng quá khứ đơn: had. Thực tế là vườn không rộng.",
        },
      },
      {
        id: "s4-ex13",
        badge: { en: "Like Question 23", vi: "Giống câu 23 · Giới từ nơi chốn" },
        prompt: "The chemist's is ___ the school and the post office.",
        choices: ["between", "next to", "opposite", "near"],
        correctIndex: 0,
        hint: { en: "Two places joined by “and”", vi: "Có hai nơi nối bằng “and”" },
        explanation: {
          en: "Between A and B = in the middle of two places.",
          vi: "Hai nơi nối bằng and → between A and B (ở giữa A và B).",
        },
      },
      {
        id: "s4-ex14",
        badge: { en: "Like Question 24", vi: "Giống câu 24 · used to" },
        prompt: "My aunt ___ work in a bank, but now she has her own shop.",
        choices: ["was used to", "uses to", "used to", "use to"],
        correctIndex: 2,
        hint: { en: "Before: bank. Now: shop.", vi: "Trước đây: ngân hàng. Bây giờ: cửa hàng." },
        explanation: {
          en: "Past situation that has changed → used to + V.",
          vi: "Trước đây có, giờ không còn → used to + động từ nguyên mẫu (work).",
        },
      },
      {
        id: "s4-ex15",
        badge: { en: "Like Question 25", vi: "Giống câu 25 · anywhere" },
        prompt: "I'm tired, but I can't sit ___ because all the chairs are broken.",
        choices: ["nowhere", "somewhere", "everywhere", "anywhere"],
        correctIndex: 3,
        hint: { en: "The sentence already has “can't”.", vi: "Trong câu đã có “can't” (không thể)." },
        explanation: {
          en: "Negative sentence → anywhere. “Can't … nowhere” is a double negative.",
          vi: "Câu có not → anywhere (bất cứ đâu). “Can't … nowhere” là hai lần phủ định nên sai.",
        },
      },
    ],
  },
  "stage-5": {
    summary: {
      en: "Part 4 has 15 vocabulary questions. In the Sample Exam the four choices are usually completely different words, so you do not need rare grammar: find one clue word in the sentence and choose the word that belongs with it.",
      vi: "Part 4 có 15 câu từ vựng. Trong đề mẫu, 4 đáp án thường là 4 từ khác hẳn nhau về nghĩa. Vì vậy bạn chỉ cần tìm một “từ gợi ý” trong câu rồi chọn từ cùng chủ đề. Ví dụ thấy “sports” (thể thao) thì tìm tên một môn thể thao, không cần biết hết 3 từ còn lại.",
    },
    openingExample: {
      label: { en: "Sample Exam, Question 34", vi: "Đề mẫu, câu 34" },
      sentence: "The train went through a long ____ under the mountain yesterday.",
      highlight: "went through + under the mountain → tunnel",
      takeaway: {
        en: "A train goes through something under a mountain: a tunnel.",
        vi: "Tàu đi xuyên qua một thứ nằm dưới núi: tunnel (đường hầm).",
      },
    },
    quickChecklist: [
      { en: "I cover the choices and guess the meaning in Vietnamese first", vi: "Tôi che đáp án, tự đoán nghĩa tiếng Việt của chỗ trống trước" },
      { en: "I ask: does the gap need a person, a thing, an action or a description?", vi: "Tôi tự hỏi: chỗ trống cần người, vật, hành động hay từ miêu tả?" },
      { en: "I know the 15 answer words of the Sample Exam", vi: "Tôi thuộc 15 từ đáp án của đề mẫu" },
    ],
    formulas: [
      {
        title: { en: "Clue word → topic", vi: "Từ gợi ý → chủ đề" },
        formula: "Tìm 1–2 từ gợi ý trong câu → chọn từ cùng chủ đề",
        example: "called the police (gọi cảnh sát) → robber (tên cướp) – câu 40",
      },
      {
        title: { en: "Which kind of word?", vi: "Chỗ trống cần loại từ nào?" },
        formula: "might / can / will + ĐỘNG TỪ     a / the + DANH TỪ     ___ + danh từ → TÍNH TỪ",
        example: "The two cars might collide. (câu 35) · old photos (câu 39)",
      },
      {
        title: { en: "-er / -or for people", vi: "Đuôi -er thường chỉ người" },
        formula: "island + er = islander     rob + er = robber",
        example: "Ngoại lệ hay bị bẫy: cooker = cái bếp, còn người nấu ăn là cook (câu 29).",
      },
    ],
    table: {
      title: { en: "15 answer words of the Sample Exam", vi: "15 từ đáp án của đề mẫu" },
      headers: [
        { en: "Q", vi: "Câu" },
        { en: "Word", vi: "Từ" },
        { en: "Meaning", vi: "Nghĩa" },
        { en: "Clue in the sentence", vi: "Từ gợi ý trong câu" },
      ],
      rows: [
        [{ en: "26", vi: "26" }, { en: "lifestyle", vi: "lifestyle" }, { en: "the way you live", vi: "lối sống" }, { en: "walking to work, eating more vegetables", vi: "walking to work, eating more vegetables" }],
        [{ en: "27", vi: "27" }, { en: "wrestling", vi: "wrestling" }, { en: "a fighting sport", vi: "môn đấu vật" }, { en: "strong sports", vi: "strong sports (thể thao mạnh)" }],
        [{ en: "28", vi: "28" }, { en: "aisle", vi: "aisle" }, { en: "path between seats", vi: "lối đi giữa các hàng ghế" }, { en: "walk down, seat, plane", vi: "walk down, seat, plane" }],
        [{ en: "29", vi: "29" }, { en: "islander", vi: "islander" }, { en: "person who lives on an island", vi: "người dân đảo" }, { en: "The young ___ helped, harbor", vi: "The young ___ helped, harbor (bến cảng)" }],
        [{ en: "30", vi: "30" }, { en: "available", vi: "available" }, { en: "free to use", vi: "còn trống, dùng được" }, { en: "so we can study there", vi: "so we can study there" }],
        [{ en: "31", vi: "31" }, { en: "engaged (to)", vi: "engaged (to)" }, { en: "going to marry", vi: "đã đính hôn (với)" }, { en: "will marry next summer", vi: "will marry next summer (sẽ cưới)" }],
        [{ en: "32", vi: "32" }, { en: "adventure", vi: "adventure" }, { en: "exciting trip", vi: "chuyến phiêu lưu" }, { en: "exciting, in the mountains", vi: "exciting, in the mountains" }],
        [{ en: "33", vi: "33" }, { en: "flippers", vi: "flippers" }, { en: "swimming limbs", vi: "vây (cá voi, hải cẩu)" }, { en: "whales, through the water", vi: "whales (cá voi), water" }],
        [{ en: "34", vi: "34" }, { en: "tunnel", vi: "tunnel" }, { en: "way through a mountain", vi: "đường hầm" }, { en: "train, under the mountain", vi: "train, under the mountain" }],
        [{ en: "35", vi: "35" }, { en: "collide", vi: "collide" }, { en: "crash into each other", vi: "đâm vào nhau" }, { en: "two cars, too fast", vi: "two cars, too fast" }],
        [{ en: "36", vi: "36" }, { en: "statue", vi: "statue" }, { en: "stone or metal figure", vi: "bức tượng" }, { en: "tall, city square", vi: "tall, city square (quảng trường)" }],
        [{ en: "37", vi: "37" }, { en: "exhibition", vi: "exhibition" }, { en: "public show of art", vi: "buổi triển lãm" }, { en: "showing old photos and paintings", vi: "showing old photos and paintings" }],
        [{ en: "38", vi: "38" }, { en: "contrasting", vi: "contrasting" }, { en: "very different", vi: "tương phản" }, { en: "colors, look bright", vi: "colors (màu sắc), look bright" }],
        [{ en: "39", vi: "39" }, { en: "old", vi: "old" }, { en: "not new", vi: "cũ" }, { en: "photos in a box", vi: "photos in a box" }],
        [{ en: "40", vi: "40" }, { en: "robber", vi: "robber" }, { en: "person who steals", vi: "tên cướp" }, { en: "called the police", vi: "called the police (gọi cảnh sát)" }],
      ],
    },
    practiceExamples: [
      {
        id: "s5-ex1",
        badge: { en: "Word from Question 26", vi: "Từ của câu 26" },
        prompt: "Sleeping early and cooking at home are part of her healthy ___.",
        choices: ["lifestyle", "ring", "advert", "gate"],
        correctIndex: 0,
        hint: { en: "Sleeping early, cooking = daily habits", vi: "Ngủ sớm, nấu ăn = thói quen sống" },
        explanation: {
          en: "Daily habits together = lifestyle.",
          vi: "Các thói quen hằng ngày gộp lại là lifestyle (lối sống). ring = nhẫn, advert = quảng cáo, gate = cổng.",
        },
      },
      {
        id: "s5-ex2",
        badge: { en: "Word from Question 27", vi: "Từ của câu 27" },
        prompt: "In ___, two people fight and try to push each other to the floor.",
        choices: ["yoga", "wrestling", "music", "education"],
        correctIndex: 1,
        hint: { en: "A sport with fighting", vi: "Môn thể thao có đánh, vật nhau" },
        explanation: {
          en: "Two people fighting on the floor = wrestling.",
          vi: "Hai người vật nhau xuống sàn = wrestling (đấu vật). Yoga là môn tập nhẹ, không đối kháng.",
        },
      },
      {
        id: "s5-ex3",
        badge: { en: "Word from Question 28", vi: "Từ của câu 28" },
        prompt: "The bride walked slowly down the ___ between the rows of seats.",
        choices: ["ceiling", "fare", "aisle", "bone"],
        correctIndex: 2,
        hint: { en: "Between the rows of seats", vi: "“Between the rows of seats” = giữa các hàng ghế" },
        explanation: {
          en: "The path between rows of seats = aisle (plane, church, cinema, supermarket).",
          vi: "Lối đi giữa các hàng ghế = aisle. Từ này dùng cho máy bay, nhà thờ, rạp phim, siêu thị.",
        },
      },
      {
        id: "s5-ex4",
        badge: { en: "Word from Question 29", vi: "Từ của câu 29" },
        prompt: "He was born on a small island and still lives there. He is an ___.",
        choices: ["islander", "advert", "obstacle", "experiment"],
        correctIndex: 0,
        hint: { en: "island + er", vi: "island (đảo) + đuôi chỉ người" },
        explanation: {
          en: "Island + -er = a person who lives on an island.",
          vi: "island + -er = islander (người dân đảo). Ba từ kia đều là vật hoặc sự việc.",
        },
      },
      {
        id: "s5-ex5",
        badge: { en: "Word from Question 30", vi: "Từ của câu 30" },
        prompt: "Sorry, there are no tables ___ tonight. The restaurant is full.",
        choices: ["delighted", "formal", "native", "available"],
        correctIndex: 3,
        hint: { en: "The restaurant is full.", vi: "Nhà hàng đã kín chỗ (full)." },
        explanation: {
          en: "Full = no free tables = no tables available.",
          vi: "Kín chỗ nghĩa là không còn bàn trống → no tables available.",
        },
      },
      {
        id: "s5-ex6",
        badge: { en: "Word from Question 31", vi: "Từ của câu 31" },
        prompt: "Minh gave Lan a ring yesterday, and now they are ___.",
        choices: ["massive", "remote", "engaged", "wireless"],
        correctIndex: 2,
        hint: { en: "Giving a ring before a wedding", vi: "Tặng nhẫn trước đám cưới" },
        explanation: {
          en: "A ring before the wedding = engaged.",
          vi: "Trao nhẫn trước khi cưới = engaged (đã đính hôn).",
        },
      },
      {
        id: "s5-ex7",
        badge: { en: "Word from Question 32", vi: "Từ của câu 32" },
        prompt: "Crossing the jungle by boat was a real ___ for the children.",
        choices: ["adventure", "moustache", "abbreviation", "solution"],
        correctIndex: 0,
        hint: { en: "Jungle, boat = exciting trip", vi: "Rừng rậm, đi thuyền = chuyến đi thú vị" },
        explanation: {
          en: "An exciting, unusual trip = adventure.",
          vi: "Chuyến đi thú vị, có chút mạo hiểm = adventure. moustache = ria mép, abbreviation = chữ viết tắt.",
        },
      },
      {
        id: "s5-ex8",
        badge: { en: "Word from Question 33", vi: "Từ của câu 33" },
        prompt: "Penguins can't fly, but they swim very fast with their ___.",
        choices: ["pipes", "flippers", "stones", "turbines"],
        correctIndex: 1,
        hint: { en: "A body part for swimming", vi: "Bộ phận cơ thể dùng để bơi" },
        explanation: {
          en: "Sea animals swim with flippers.",
          vi: "Động vật biển như chim cánh cụt, cá voi bơi bằng flippers (vây).",
        },
      },
      {
        id: "s5-ex9",
        badge: { en: "Word from Question 34", vi: "Từ của câu 34" },
        prompt: "It was dark inside the ___, so the driver turned on the lights.",
        choices: ["fare", "advert", "sand", "tunnel"],
        correctIndex: 3,
        hint: { en: "Dark, driver, inside", vi: "Tối, có tài xế, ở bên trong" },
        explanation: {
          en: "Drivers turn on the lights inside a tunnel.",
          vi: "Tài xế bật đèn khi vào chỗ tối trên đường = tunnel (đường hầm).",
        },
      },
      {
        id: "s5-ex10",
        badge: { en: "Word from Question 35", vi: "Từ của câu 35" },
        prompt: "Slow down, or the two bikes will ___!",
        choices: ["obstacle", "collide", "overhear", "destination"],
        correctIndex: 1,
        hint: { en: "After “will” you need a verb.", vi: "Sau “will” cần một động từ." },
        explanation: {
          en: "Will + verb. Two bikes going fast → collide. Obstacle and destination are nouns.",
          vi: "Sau will là động từ nên loại obstacle, destination (danh từ). Hai xe chạy nhanh → collide (đâm nhau).",
        },
      },
      {
        id: "s5-ex11",
        badge: { en: "Word from Question 36", vi: "Từ của câu 36" },
        prompt: "There is a ___ of a famous king in front of the museum.",
        choices: ["statue", "storm", "space", "part"],
        correctIndex: 0,
        hint: { en: "A figure of a king, made of stone", vi: "Hình một vị vua làm bằng đá" },
        explanation: {
          en: "A stone or metal figure of a person = statue.",
          vi: "Hình người bằng đá hoặc kim loại đặt ngoài trời = statue (bức tượng).",
        },
      },
      {
        id: "s5-ex12",
        badge: { en: "Word from Question 37", vi: "Từ của câu 37" },
        prompt: "The school held an ___ of students' paintings last week.",
        choices: ["experiment", "obstacle", "exhibition", "aisle"],
        correctIndex: 2,
        hint: { en: "People come to look at paintings.", vi: "Mọi người tới xem tranh." },
        explanation: {
          en: "Showing paintings to the public = exhibition.",
          vi: "Trưng bày tranh cho mọi người xem = exhibition (triển lãm). experiment = thí nghiệm.",
        },
      },
      {
        id: "s5-ex13",
        badge: { en: "Word from Question 38", vi: "Từ của câu 38" },
        prompt: "Black and white are ___ colours: one is very dark, the other is very light.",
        choices: ["contrasting", "vending", "wireless", "lucky"],
        correctIndex: 0,
        hint: { en: "One dark, one light = opposite", vi: "Một tối, một sáng = đối lập" },
        explanation: {
          en: "Very different from each other = contrasting.",
          vi: "Đối lập hẳn với nhau = contrasting (tương phản).",
        },
      },
      {
        id: "s5-ex14",
        badge: { en: "Word from Question 39", vi: "Từ của câu 39" },
        prompt: "These shoes are really ___. I bought them ten years ago.",
        choices: ["date", "part", "old", "available"],
        correctIndex: 2,
        hint: { en: "Bought ten years ago", vi: "Mua từ 10 năm trước" },
        explanation: {
          en: "Ten years ago → old. Date and part are nouns.",
          vi: "Mua 10 năm trước → old (cũ). date và part là danh từ, không đứng sau really.",
        },
      },
      {
        id: "s5-ex15",
        badge: { en: "Word from Question 40", vi: "Từ của câu 40" },
        prompt: "The ___ took all the money from the bank and ran away.",
        choices: ["painting", "ceiling", "music", "robber"],
        correctIndex: 3,
        hint: { en: "Who takes money and runs away?", vi: "Ai lấy tiền rồi bỏ chạy?" },
        explanation: {
          en: "A person who steals money from a bank = robber.",
          vi: "Kẻ lấy tiền ngân hàng rồi bỏ chạy = robber (tên cướp). Ba từ kia không phải người.",
        },
      },
    ],
  },
  "stage-6": {
    summary: {
      en: "Part 5 has 5 very short texts. The Sample Exam uses a message, a customer notice, a postcard, a food label and a library notice. The right answer says the same thing in simpler words; wrong answers change the time, the object or yes/no.",
      vi: "Part 5 có 5 mẩu chữ rất ngắn. Đề mẫu dùng: tin nhắn, thông báo cho khách hàng, bưu thiếp, nhãn hộp đồ ăn và thông báo thư viện. Đáp án đúng nói lại đúng ý đó bằng từ dễ hơn. Đáp án sai thường đổi mốc thời gian, đổi đồ vật, hoặc đảo có thành không.",
    },
    openingExample: {
      label: { en: "Sample Exam, Question 45", vi: "Đề mẫu, câu 45" },
      sentence: "“Increased charges for borrowing DVDs will be in place from 1st January.”",
      highlight: "increased charges = pay more",
      takeaway: {
        en: "Charges = money you pay. Increased charges = you pay more. Choose A.",
        vi: "Charges = tiền phải trả. Increased = tăng. Vậy là phải trả nhiều hơn. Chọn A.",
      },
    },
    quickChecklist: [
      { en: "I know who wrote it and who should read it", vi: "Tôi biết ai viết và viết cho ai đọc" },
      { en: "I matched each time phrase with its own action", vi: "Tôi ghép đúng từng mốc thời gian với từng việc" },
      { en: "I checked not / un- / if before choosing", vi: "Tôi soi kỹ not, un- (không) và if (nếu) trước khi chọn" },
    ],
    formulas: [
      {
        title: { en: "Three questions to ask", vi: "3 câu tự hỏi" },
        formula: "AI viết?  →  Muốn / cấm / báo VIỆC gì?  →  KHI NÀO hoặc với điều kiện gì?",
        example: "Tony viết cho Elsa → muốn Elsa hỏi xem có được nghỉ không → tháng sau (câu 41)",
      },
      {
        title: { en: "Not / un- turns the meaning around", vi: "not / un- làm đảo nghĩa" },
        formula: "un + satisfactory = not satisfactory     not suitable for = should avoid",
        example: "not suitable for cooking in a microwave oven → avoid the microwave (câu 44)",
      },
      {
        title: { en: "If = not certain", vi: "Có “if” = chưa chắc" },
        formula: "We'll … if the weather improves  →  may / may not …",
        example: "Ruth may not visit the coast if the bad weather continues. (câu 43)",
      },
    ],
    table: {
      title: { en: "5 text types in Part 5 of the Sample Exam", vi: "5 loại văn bản Part 5 trong đề mẫu" },
      headers: [
        { en: "Question", vi: "Câu" },
        { en: "Text type", vi: "Loại" },
        { en: "Key words", vi: "Chữ quan trọng" },
        { en: "Easier words in the answer", vi: "Đáp án nói lại bằng từ dễ hơn" },
      ],
      rows: [
        [{ en: "41", vi: "41" }, { en: "Message", vi: "Tin nhắn" }, { en: "Will your boss give you a week off?", vi: "Will your boss give you a week off? (sếp có cho nghỉ một tuần không)" }, { en: "find out if she can have time off", vi: "find out if she can have time off" }],
        [{ en: "42", vi: "42" }, { en: "Customer notice", vi: "Thông báo khách hàng" }, { en: "unsatisfactory, arrange collection", vi: "unsatisfactory (không vừa ý), collection (đến lấy)" }, { en: "take the goods back if you are not satisfied", vi: "take the goods back if you are not satisfied" }],
        [{ en: "43", vi: "43" }, { en: "Postcard", vi: "Bưu thiếp" }, { en: "if the weather improves", vi: "if the weather improves (nếu trời đẹp hơn)" }, { en: "may not visit the coast", vi: "may not visit the coast (có thể không đi)" }],
        [{ en: "44", vi: "44" }, { en: "Warning label", vi: "Nhãn cảnh báo" }, { en: "not suitable for", vi: "not suitable for (không phù hợp)" }, { en: "you should avoid", vi: "you should avoid (nên tránh)" }],
        [{ en: "45", vi: "45" }, { en: "Library notice", vi: "Thông báo thư viện" }, { en: "Increased charges", vi: "Increased charges (phí tăng)" }, { en: "pay more", vi: "pay more (trả nhiều hơn)" }],
      ],
    },
    practiceExamples: [
      {
        id: "s6-ex1",
        badge: { en: "Like Question 41 · Message", vi: "Giống câu 41 · Tin nhắn" },
        contextTitle: { en: "Message", vi: "Tin nhắn" },
        contextText: "Linh,\nMark wants to know by Friday if we can stay at his beach house in July. Can you check your work timetable?\nHuy",
        prompt: "Huy wants Linh to",
        choices: ["go to the beach on Friday.", "see if she is free in July.", "call Mark about his job."],
        correctIndex: 1,
        hint: { en: "Friday = answer. July = trip.", vi: "Friday = hạn trả lời. July = lúc đi chơi." },
        explanation: {
          en: "Check your work timetable (for July) = see if you are free in July. Friday is only the deadline.",
          vi: "Xem lịch làm việc cho tháng 7 = xem mình có rảnh tháng 7 không. Friday chỉ là hạn trả lời Mark.",
        },
      },
      {
        id: "s6-ex2",
        badge: { en: "Like Question 42 · Shop notice", vi: "Giống câu 42 · Thông báo cửa hàng" },
        contextTitle: { en: "Shop notice", vi: "Thông báo cửa hàng" },
        contextText: "CUSTOMERS\nIf your new phone does not work, bring it back with the receipt within 14 days.",
        prompt: "What does the notice mean?",
        choices: [
          "You can return a phone that has a problem if you kept the receipt.",
          "You must pay for repairs after 14 days.",
          "New phones will arrive in 14 days.",
        ],
        correctIndex: 0,
        hint: { en: "bring back = return", vi: "bring back = return (mang trả lại)" },
        explanation: {
          en: "Does not work = has a problem. Bring back = return. The notice says nothing about paying or new phones arriving.",
          vi: "Does not work = bị lỗi, bring back = trả lại, receipt = hóa đơn. Thông báo không nói tới phí sửa hay hàng mới về.",
        },
      },
      {
        id: "s6-ex3",
        badge: { en: "Like Question 43 · Postcard", vi: "Giống câu 43 · Bưu thiếp" },
        contextTitle: { en: "Postcard", vi: "Bưu thiếp" },
        contextText: "Hi Mum,\nIt's raining here in Da Lat, so we're staying at the hotel today. We'll climb the mountain tomorrow if the sky is clear.\nAn",
        prompt: "What does the postcard say about An?",
        choices: [
          "An has already climbed the mountain.",
          "An will climb the mountain in any weather.",
          "An might not climb the mountain tomorrow.",
        ],
        correctIndex: 2,
        hint: { en: "Find the word “if”.", vi: "Tìm chữ “if” (nếu)." },
        explanation: {
          en: "Only if the sky is clear → not certain → might not.",
          vi: "Chỉ leo núi NẾU trời quang → chưa chắc → might not (có thể không).",
        },
      },
      {
        id: "s6-ex4",
        badge: { en: "Like Question 44 · Label", vi: "Giống câu 44 · Nhãn cảnh báo" },
        contextTitle: { en: "Label on a bottle", vi: "Nhãn trên chai" },
        contextText: "This bottle is not suitable for hot drinks.",
        prompt: "What should you do?",
        choices: ["Keep hot drinks out of this bottle.", "Heat the bottle before using it.", "Use this bottle only for hot drinks."],
        correctIndex: 0,
        hint: { en: "not suitable = should avoid", vi: "not suitable = nên tránh" },
        explanation: {
          en: "Not suitable for hot drinks = do not put hot drinks in it.",
          vi: "Không phù hợp với đồ uống nóng = đừng đổ đồ uống nóng vào. C ngược nghĩa vì bỏ mất chữ not.",
        },
      },
      {
        id: "s6-ex5",
        badge: { en: "Like Question 45 · Change", vi: "Giống câu 45 · Thông báo thay đổi" },
        contextTitle: { en: "Swimming pool notice", vi: "Thông báo ở bể bơi" },
        contextText: "SWIMMING POOL\nShorter opening hours will start on 1st June.",
        prompt: "What will happen from 1st June?",
        choices: ["Swimming will cost more.", "The pool will be open for less time.", "The pool will close all summer."],
        correctIndex: 1,
        hint: { en: "What gets shorter: price or time?", vi: "Thứ gì ngắn lại: giá tiền hay thời gian?" },
        explanation: {
          en: "Shorter opening hours = open for less time. It does not close completely.",
          vi: "Shorter opening hours (giờ mở cửa ngắn hơn) = mở ít thời gian hơn, không phải tăng giá hay đóng hẳn.",
        },
      },
    ],
  },
  "stage-7": {
    summary: {
      en: "Part 6 is one blog post with 5 questions. In the Sample Exam, Will writes about a street party. Questions 46–49 follow the paragraphs in order; Question 50 asks for the best title. Read the question first, then find the sentence that proves the answer.",
      vi: "Part 6 là một bài blog với 5 câu hỏi. Trong đề mẫu, Will kể về bữa tiệc đường phố. Câu 46–49 đi lần lượt theo từng đoạn, câu 50 hỏi tiêu đề của cả bài. Cách làm dễ nhất: đọc câu hỏi trước, rồi tìm đúng câu trong bài chứng minh cho đáp án. Gặp từ lạ thì bỏ qua, đọc tiếp.",
    },
    openingExample: {
      label: { en: "Sample Exam, Question 47", vi: "Đề mẫu, câu 47" },
      sentence: "“It was interesting to see that the buildings on the street haven't changed at all!”",
      highlight: "haven't changed = still looks the same",
      takeaway: {
        en: "The proof sentence and the answer say the same thing in different words. Choose A.",
        vi: "Câu trong bài và đáp án nói cùng một ý bằng từ khác nhau: không thay đổi = vẫn như cũ. Chọn A.",
      },
    },
    quickChecklist: [
      { en: "I read the question before the paragraph", vi: "Tôi đọc câu hỏi trước rồi mới đọc đoạn văn" },
      { en: "I can point to the sentence that proves my answer", vi: "Tôi chỉ được câu trong bài chứng minh cho đáp án của mình" },
      { en: "I leave the title question until last", vi: "Tôi để câu hỏi tiêu đề làm cuối cùng" },
    ],
    formulas: [
      {
        title: { en: "Feeling words", vi: "Từ chỉ cảm xúc" },
        formula: "couldn't believe = surprised     a bit worried = worried     really liked = enjoyed",
        example: "I couldn't believe that since 1977 they never had another one. → surprised (câu 46)",
      },
      {
        title: { en: "Who does it to whom?", vi: "Ai làm gì cho ai?" },
        formula: "She was telling us …  →  we were hearing her stories",
        example: "Bà Louisa kể, Will nghe → hearing Louisa's stories (câu 49)",
      },
      {
        title: { en: "Choosing a title", vi: "Chọn tiêu đề" },
        formula: "Why … = nêu lý do     How to … = hướng dẫn     The … we had = kể lại một chuyện",
        example: "Bài kể lại một bữa tiệc đã diễn ra → The street party we had (câu 50)",
      },
    ],
    table: {
      title: { en: "5 question types in Part 6 of the Sample Exam", vi: "5 dạng câu hỏi Part 6 trong đề mẫu" },
      headers: [
        { en: "Question", vi: "Câu" },
        { en: "Look for", vi: "Tìm chữ gì trong bài" },
        { en: "Proof sentence", vi: "Câu chứng minh" },
        { en: "Meaning", vi: "Nghĩa" },
      ],
      rows: [
        [{ en: "46. Why … surprised?", vi: "46. Why … surprised? (vì sao ngạc nhiên)" }, { en: "couldn't believe", vi: "couldn't believe (không thể tin)" }, { en: "since 1977 they never had another one", vi: "since 1977 they never had another one" }, { en: "No party for a long time", vi: "Lâu rồi không có tiệc" }],
        [{ en: "47. What did the photos show?", vi: "47. What did the photos show? (ảnh cho thấy gì)" }, { en: "photos / pictures, 1977", vi: "photos / pictures, 1977" }, { en: "the buildings… haven't changed at all", vi: "the buildings… haven't changed at all" }, { en: "The street looks the same", vi: "Phố vẫn như cũ" }],
        [{ en: "48. Why … worried?", vi: "48. Why … worried? (vì sao lo)" }, { en: "mum, worried", vi: "mum, worried" }, { en: "they don't have anything to talk about", vi: "they don't have anything to talk about" }, { en: "Guests might not talk", vi: "Khách có thể không nói chuyện với nhau" }],
        [{ en: "49. … enjoyed", vi: "49. … enjoyed (thích điều gì)" }, { en: "really liked, Louisa", vi: "really liked, Louisa" }, { en: "was telling us about when she… were our age", vi: "was telling us about when she and her friends were our age" }, { en: "They listened to her stories", vi: "Họ nghe bà kể chuyện" }],
        [{ en: "50. Best title", vi: "50. Best title (tiêu đề)" }, { en: "The whole text", vi: "Cả bài" }, { en: "idea → preparing → the party", vi: "ý tưởng → chuẩn bị → bữa tiệc" }, { en: "A story about one party", vi: "Kể lại một bữa tiệc" }],
      ],
    },
    practiceExamples: [
      {
        id: "s7-ex1",
        badge: { en: "Like Question 46 · Reason", vi: "Giống câu 46 · Vì sao ngạc nhiên" },
        contextTitle: { en: "Nga's blog, paragraph 1", vi: "Blog của Nga, đoạn 1" },
        contextText: "One evening my aunt said, “Let's show a film in the garden!” She told us that our neighbours did this every summer when she was a child, and then they just stopped. I was amazed. If everybody loved it, why did nobody do it for twenty years?",
        prompt: "Why was Nga amazed?",
        choices: ["Her aunt liked old films.", "The film nights stopped for twenty years.", "The neighbours didn't like films."],
        correctIndex: 1,
        hint: { en: "Read the sentence right after “amazed”.", vi: "Đọc câu ngay sau “amazed” (kinh ngạc)." },
        explanation: {
          en: "Amazed = surprised. The next sentence gives the reason: nobody did it for twenty years.",
          vi: "Amazed = surprised. Câu ngay sau nêu lý do: hai mươi năm không ai làm. C ngược nghĩa vì “everybody loved it”.",
        },
      },
      {
        id: "s7-ex2",
        badge: { en: "Like Question 47 · Detail", vi: "Giống câu 47 · Chi tiết trong ảnh" },
        contextTitle: { en: "Nga's blog, paragraph 2", vi: "Blog của Nga, đoạn 2" },
        contextText: "I made posters and my cousin found some old photos of those film nights. The big tree in the photos is still in our garden, but most of the children in them live in other cities now.",
        prompt: "What did the old photos show?",
        choices: ["The same tree is in the garden today.", "The children still live nearby.", "The garden has more trees now."],
        correctIndex: 0,
        hint: { en: "“still” = vẫn còn", vi: "“still” = vẫn còn" },
        explanation: {
          en: "The big tree is still there = the same tree. The children now live in other cities.",
          vi: "Cây to “is still in our garden” = vẫn là cây đó. Bọn trẻ đã chuyển sang thành phố khác nên B sai.",
        },
      },
      {
        id: "s7-ex3",
        badge: { en: "Like Question 48 · Worry", vi: "Giống câu 48 · Nỗi lo" },
        contextTitle: { en: "Nga's blog, paragraph 3", vi: "Blog của Nga, đoạn 3" },
        contextText: "My uncle was worried. “Some families here have never spoken to each other,” he said. “Perhaps they will just sit there in silence.”",
        prompt: "Why was Nga's uncle worried?",
        choices: ["The film was too long.", "He thought nobody wanted to come.", "He thought the guests might not talk."],
        correctIndex: 2,
        hint: { en: "in silence = without talking", vi: "in silence = im lặng" },
        explanation: {
          en: "Sit in silence = not talk to each other.",
          vi: "Sit in silence (ngồi im lặng) = không nói chuyện với nhau. Chú không lo thiếu khách.",
        },
      },
      {
        id: "s7-ex4",
        badge: { en: "Like Question 49 · Who tells whom", vi: "Giống câu 49 · Ai kể cho ai" },
        contextTitle: { en: "Nga's blog, paragraph 4", vi: "Blog của Nga, đoạn 4" },
        contextText: "The best part came after the film. Mr Phuc, who is 82, told my friends and me how he sold ice cream at the first film night. We laughed a lot!",
        prompt: "Nga and her friends enjoyed",
        choices: ["listening to Mr Phuc's memories.", "telling Mr Phuc about their school.", "buying ice cream from Mr Phuc."],
        correctIndex: 0,
        hint: { en: "Who is the speaker: Mr Phuc or Nga?", vi: "Ai là người kể: ông Phúc hay Nga?" },
        explanation: {
          en: "Mr Phuc told, they listened. The ice cream belongs to the old story.",
          vi: "Ông Phúc kể, nhóm Nga nghe. Kem chỉ có trong câu chuyện ngày xưa.",
        },
      },
      {
        id: "s7-ex5",
        badge: { en: "Like Question 50 · Title", vi: "Giống câu 50 · Tiêu đề" },
        contextTitle: { en: "Nga's blog, last paragraph", vi: "Blog của Nga, đoạn cuối" },
        contextText: "In the end, forty neighbours came to our garden and watched the film under the big tree. My uncle was talking to everyone! People are already asking us when the next one is.",
        prompt: "What is the best title for Nga's blog?",
        choices: ["How to choose a good film", "Our film night in the garden", "Why I prefer the cinema"],
        correctIndex: 1,
        hint: { en: "Story, instructions or reasons?", vi: "Bài này kể chuyện, hướng dẫn hay nêu lý do?" },
        explanation: {
          en: "The blog tells the story of one evening → Our film night in the garden.",
          vi: "Bài kể lại một buổi tối chiếu phim → Our film night in the garden. “How to” là hướng dẫn, “Why” là nêu lý do.",
        },
      },
    ],
  },
  "stage-8": {
    summary: {
      en: "Real score jumps happen during the review loop, not just clicking through tests. Split your 8 Practice Sets into 2 phases: Learning Phase (Tests 1–4) and Exam Simulation Phase (Tests 5–8).",
      vi: "Điểm số tăng mạnh nhất nằm ở khâu soát lỗi, không phải làm thật nhiều đề cho xong. Hãy chia 8 Bộ đề thành 2 pha rõ ràng: Pha học sâu (Đề 1–4) và Pha thực chiến bấm giờ (Đề 5–8).",
    },
    openingExample: {
      label: { en: "The 3-Touch Loop", vi: "Vòng lặp 3 chạm khi luyện đề" },
      sentence: "Làm Đề (60')  →  Đọc giải thích câu sai  →  Sau 24h bấm ‘Làm lại câu sai’",
      highlight: "Mỗi câu sai phải được gặp lại ít nhất 3 lần",
      takeaway: {
        en: "4 sets thoroughly reviewed beat 8 sets rushed without analyzing mistakes.",
        vi: "4 đề chữa thật kỹ luôn hiệu quả hơn 8 đề làm vội mà không xem lại lỗi sai.",
      },
    },
    quickChecklist: [
      { en: "Take the Free Sample Exam to get your baseline", vi: "Làm Đề mẫu miễn phí để biết chính xác điểm gốc" },
      { en: "Use Practice Mode for Sets 1–4 & review every error", vi: "Làm Đề 1–4 ở Practice Mode và ghi chú toàn bộ câu sai" },
      { en: "Switch to timed 60' Exam Mode for Sets 5–8", vi: "Chuyển sang Exam Mode 60 phút bấm giờ cho Đề 5–8" },
    ],
    formulas: [
      {
        title: { en: "The 3-Touch Mastery Loop", vi: "Công thức 3 lần chạm" },
        formula: "Lần 1: Làm trọn đề  →  Lần 2: Đọc Phân tích chi tiết câu sai  →  Lần 3: Làm lại câu sai sau 24h",
        example: "Câu nào sai cả 3 lượt thì quay lại đúng chủ đề đó trong trang Lý thuyết.",
      },
    ],
    table: {
      title: { en: "8-Test Training Matrix", vi: "Bảng phân bổ luyện 8 Bộ đề + Đề mẫu" },
      headers: [
        { en: "Phase", vi: "Giai đoạn" },
        { en: "Tests", vi: "Bộ đề" },
        { en: "Mode", vi: "Chế độ" },
        { en: "Target Score", vi: "Mục tiêu điểm" },
      ],
      rows: [
        [{ en: "Benchmark", vi: "Đo trình độ" }, { en: "Free Sample Exam", vi: "Đề mẫu miễn phí" }, { en: "Exam Mode (60')", vi: "Exam Mode (60')" }, { en: "Baseline score", vi: "Biết điểm gốc" }],
        [{ en: "Deep Learning", vi: "Học sâu & Lấp lỗ hổng" }, { en: "Practice Tests 1–4", vi: "Đề ôn tập 1–4" }, { en: "Practice Mode", vi: "Practice Mode" }, { en: "Understand every mistake", vi: "Hiểu lý do từng câu sai" }],
        [{ en: "Exam Simulation", vi: "Thực chiến bấm giờ" }, { en: "Practice Tests 5–8", vi: "Đề ôn tập 5–8" }, { en: "Exam Mode (60')", vi: "Exam Mode (60')" }, { en: "8.0+ / 10", vi: "8.0+ / 10" }],
        [{ en: "Final Polish", vi: "Tổng duyệt cuối" }, { en: "Retry Wrong + Sample", vi: "Làm lại câu sai + Đề mẫu" }, { en: "Timed 60'", vi: "Bấm giờ 60'" }, { en: "No repeated mistakes", vi: "Không lặp lại lỗi cũ" }],
      ],
    },
    practiceExamples: [
      {
        id: "s8-ex1",
        badge: { en: "Mock Strategy Check", vi: "Kiểm tra chiến lược luyện đề" },
        prompt: "Bạn vừa làm xong Đề ôn tập 2 và sai 11 câu (chủ yếu ở Part 3 & 4). Bước tiếp theo hiệu quả nhất là gì?",
        choices: [
          "Đóng lại và làm ngay Đề ôn tập 3 cho kịp tiến độ",
          "Mở Xem lại bài làm đọc giải thích 11 câu sai, hôm sau bấm ‘Làm lại câu sai’",
          "Xóa lịch sử làm bài rồi làm lại từ đầu ngay lập tức",
        ],
        correctIndex: 1,
        explanation: {
          en: "Spaced review (reading explanations today + clicking Retry Wrong 24h later) locks grammar & vocabulary into long-term memory.",
          vi: "Đọc kỹ giải thích hôm nay rồi bấm ‘Làm lại câu sai’ sau 24 giờ (lặp lại ngắt quãng) giúp ghi nhớ sâu và không lặp lại lỗi cũ.",
        },
      },
      {
        id: "s8-ex2",
        badge: { en: "Exam Day Readiness", vi: "Chuẩn bị trước ngày thi" },
        prompt: "Trong 4 đề cuối cùng (Đề ôn tập 5–8), bạn nên chọn chế độ nào để rèn tâm lý phòng thi tốt nhất?",
        choices: [
          "Practice Mode không giới hạn thời gian",
          "Exam Mode bấm giờ 60 phút, đeo tai nghe làm trọn 1 lượt",
          "Chỉ làm Part 3 và Part 4, bỏ qua Part 1 & 2",
        ],
        correctIndex: 1,
        explanation: {
          en: "Timed 60-minute Exam Mode with headphones replicates real test conditions so you stay calm and well-paced on exam day.",
          vi: "Exam Mode bấm giờ 60 phút kèm tai nghe mô phỏng sát phòng thi thật giúp bạn giữ bình tĩnh và kiểm soát giờ tốt nhất.",
        },
      },
      {
        id: "s8-ex3",
        badge: { en: "Final Score Target", vi: "Mục tiêu trước giờ G" },
        prompt: "Khi làm lại các câu từng sai sau 24 giờ và đạt ổn định trên 8.0/10 ở Đề 5–8, điều quan trọng nhất trong ngày thi thật là gì?",
        choices: [
          "Thức khuya ôn nhồi thêm 200 từ mới",
          "Giữ đúng nhịp đồng hồ 15' Nghe – 25' Ngữ pháp/Từ vựng – 15' Đọc – 5' Soát bài",
          "Đổi chiến thuật sang làm Part 6 trước rồi mới nghe",
        ],
        correctIndex: 1,
        explanation: {
          en: "Consistency wins on exam day: stick to the exact 60-minute pacing you trained on.",
          vi: "Giữ đúng nhịp 60 phút đã luyện thuần thục giúp tâm lý vững vàng và tối đa hóa điểm số → Đáp án B.",
        },
      },
    ],
  },
}
