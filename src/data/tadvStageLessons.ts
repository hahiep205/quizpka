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
      en: "Part 1 has 5 short talks, each asking for one small fact. All three choices are usually mentioned and only one is the final answer. Objects, places and people come up most.",
      vi: "Part 1 có 5 đoạn rất ngắn, mỗi đoạn hỏi một chi tiết. Băng thường nhắc cả 3 đáp án nhưng chỉ một cái là kết quả cuối cùng. Hay hỏi nhất là đồ vật, nơi chốn và người. Bạn không cần hiểu hết từng từ, chỉ cần biết hai đáp án kia bị loại vì sao.",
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
      title: { en: "What Part 1 asks", vi: "Part 1 hay hỏi gì?" },
      headers: [
        { en: "Question type", vi: "Dạng câu hỏi" },
        { en: "What to do", vi: "Cách làm" },
      ],
      rows: [
        [{ en: "Which thing?", vi: "Món đồ, lựa chọn nào?" }, { en: "Cross out what they only wanted", vi: "Gạch món chỉ muốn mà không có" }],
        [{ en: "Where?", vi: "Ở đâu?" }, { en: "Now or before? The first place is often wrong", vi: "Bây giờ hay lúc trước? Nơi nhắc đầu tiên thường sai" }],
        [{ en: "Who? What does he / she look like?", vi: "Ai? Trông thế nào? Làm nghề gì?" }, { en: "Match each detail with one person", vi: "Ghép từng chi tiết với đúng người" }],
        [{ en: "What food?", vi: "Món ăn gì?" }, { en: "Listen after so and without", vi: "Nghe kỹ sau so (nên), without (không có)" }],
        [{ en: "Why? What happened?", vi: "Vì sao? Chuyện gì xảy ra?" }, { en: "Yesterday's reason is a trap", vi: "Lý do của hôm khác là bẫy" }],
        [{ en: "Time, day, price", vi: "Giờ, ngày, giá" }, { en: "Note what each number belongs to", vi: "Ghi mỗi số thuộc về cái gì" }],
        [{ en: "How?", vi: "Bằng cách nào?" }, { en: "Wait for the final choice", vi: "Chờ câu chốt cuối" }],
        [{ en: "Activity, weather", vi: "Hoạt động, thời tiết" }, { en: "Check the day in the question", vi: "Xem câu hỏi hỏi ngày nào" }],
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
      {
        id: "s2-ex6",
        badge: { en: "Place", vi: "Dạng hay gặp · Ở đâu" },
        contextTitle: { en: "Conversation", vi: "Hội thoại" },
        contextText: "Man: Have you seen my glasses? I had them in the kitchen this morning.\nWoman: They're not there now. Look next to the computer.\nMan: No… Oh, here they are, under my newspaper!",
        prompt: "Where are the man's glasses?",
        choices: ["in the kitchen", "under the newspaper", "next to the computer"],
        correctIndex: 1,
        hint: { en: "Where does he FIND them?", vi: "Cuối cùng ông ấy TÌM THẤY ở đâu?" },
        explanation: { en: "Kitchen was this morning, next to the computer was a guess. “Here they are, under my newspaper!”", vi: "Bếp là lúc sáng, cạnh máy tính chỉ là đoán. “Here they are, under my newspaper!” là nơi tìm thấy thật." },
      },
      {
        id: "s2-ex7",
        badge: { en: "Person", vi: "Dạng hay gặp · Người nào" },
        contextTitle: { en: "Conversation", vi: "Hội thoại" },
        contextText: "Boy: Is that your cousin with the long hair?\nGirl: No, that's my friend Kate. My cousin has short hair and glasses.\nBoy: The tall one?\nGirl: No, she's quite short. There, by the door.",
        prompt: "Which girl is the cousin?",
        choices: ["the tall girl with glasses", "the girl with long hair", "the short girl with glasses"],
        correctIndex: 2,
        hint: { en: "Collect two facts about the cousin.", vi: "Gom hai chi tiết về người em họ." },
        explanation: { en: "Long hair is Kate. The cousin has glasses and is “quite short”.", vi: "Tóc dài là Kate. Em họ đeo kính và “quite short” (khá thấp), nên loại người cao." },
      },
      {
        id: "s2-ex8",
        badge: { en: "Reason", vi: "Dạng hay gặp · Vì sao" },
        contextTitle: { en: "Conversation", vi: "Hội thoại" },
        contextText: "Woman: You weren't at the football match on Sunday. Were you ill again?\nMan: No, I felt fine. I had to help my sister move house.\nWoman: I thought you didn't like the rain!",
        prompt: "Why did the man miss the match?",
        choices: ["He was helping his sister.", "He was ill.", "It was raining."],
        correctIndex: 0,
        hint: { en: "What comes after “No”?", vi: "Sau “No” anh ấy nói gì?" },
        explanation: { en: "Ill is refused (“I felt fine”). Rain is only the woman's guess. He helped his sister move house.", vi: "Ốm bị phủ nhận (“I felt fine”). Mưa chỉ là người phụ nữ đoán. Lý do thật: giúp chị/em gái chuyển nhà." },
      },
    ],
  },
  "stage-3": {
    summary: {
      en: "Part 2 is one longer talk between two people. The questions follow the talk from beginning to end. Opinions and favourites come up most. The right answer usually says the same idea in different words.",
      vi: "Part 2 là một cuộc nói chuyện dài hơn giữa hai người, câu hỏi đi lần lượt từ đầu tới cuối. Hay hỏi nhất là ý kiến và điều thích nhất. Đáp án đúng thường nói lại ý trong băng bằng từ khác: “isn't easy” (không dễ) thành “hard” (khó).",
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
      title: { en: "What Part 2 asks", vi: "Part 2 hay hỏi gì?" },
      headers: [
        { en: "Question type", vi: "Dạng câu hỏi" },
        { en: "What to do", vi: "Cách làm" },
      ],
      rows: [
        [{ en: "Opinion, feeling, favourite", vi: "Ý kiến, cảm xúc, thích nhất" }, { en: "Wait for best, most, favourite; “nice” is not enough", vi: "Chờ best, most, favourite; “nice” chưa đủ" }],
        [{ en: "Who, where, how, what", vi: "Ai, ở đâu, cách nào, cái gì" }, { en: "Cross out what belongs to another person or day", vi: "Gạch chi tiết của người khác, ngày khác" }],
        [{ en: "Number, time, price, day", vi: "Số, giờ, giá, ngày" }, { en: "Write the owner next to each number", vi: "Ghi cạnh mỗi số nó thuộc về ai, việc gì" }],
        [{ en: "Final decision", vi: "Quyết định cuối" }, { en: "Listen to the last lines", vi: "Nghe kỹ mấy câu cuối" }],
        [{ en: "Reason", vi: "Lý do" }, { en: "Listen after because, to + verb", vi: "Nghe sau because hoặc to + động từ" }],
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
      {
        id: "s3-ex6",
        badge: { en: "Feeling", vi: "Dạng hay gặp · Cảm xúc" },
        contextTitle: { en: "Mia and Ben talk about a cooking club", vi: "Mia và Ben nói về câu lạc bộ nấu ăn" },
        contextText: "Mia: I felt nervous before my first class because I didn't know anybody.\nBen: And now?\nMia: Now everybody is friendly. I'm only sad that it finishes next month.",
        prompt: "How did Mia feel at the beginning?",
        choices: ["sad", "friendly", "worried"],
        correctIndex: 2,
        hint: { en: "at the beginning = before the first class", vi: "at the beginning = lúc đầu, trước buổi đầu tiên" },
        explanation: { en: "Nervous = worried. Sad is how she feels now about the end.", vi: "Nervous (hồi hộp) = worried. Sad là cảm giác bây giờ vì lớp sắp hết." },
      },
      {
        id: "s3-ex7",
        badge: { en: "Decision", vi: "Dạng hay gặp · Quyết định cuối" },
        contextTitle: { en: "Mia and Ben talk about a cooking club", vi: "Mia và Ben nói về câu lạc bộ nấu ăn" },
        contextText: "Ben: Shall we join the baking course too?\nMia: It's too expensive. We could watch videos at home.\nBen: Videos are boring. Why don't we ask your dad to teach us?\nMia: Great idea! Let's do that.",
        prompt: "What do they decide to do?",
        choices: ["learn from Mia's dad", "watch cooking videos", "join another course"],
        correctIndex: 0,
        hint: { en: "“Let's do that”: what is “that”?", vi: "“Let's do that”: “that” là ý nào vừa nêu?" },
        explanation: { en: "The course is too expensive and videos are boring. “That” = asking her dad.", vi: "Khóa học quá đắt, video thì chán. “That” chỉ ý ngay trước: nhờ bố Mia dạy." },
      },
    ],
  },
  "stage-4": {
    summary: {
      en: "Part 3 has 15 grammar questions, one point each. You do not need to translate the whole sentence: find the signal word first, then choose the form. The table lists the most common points first.",
      vi: "Part 3 có 15 câu ngữ pháp, mỗi câu kiểm tra đúng một điểm. Bạn không cần dịch cả câu: tìm “từ dấu hiệu” trước, rồi chọn dạng đi với nó. Bảng bên dưới xếp điểm hay gặp lên trước. Mất gốc thì mỗi ngày học 2–3 điểm là vừa.",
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
      {
        title: { en: "Adjective + preposition", vi: "Tính từ + giới từ" },
        formula: "good AT · interested IN · afraid OF · famous FOR · different FROM",
        example: "She is good at drawing and interested in art.",
      },
      {
        title: { en: "Forbidden, not necessary, maybe", vi: "Cấm, không cần, có lẽ" },
        formula: "mustn't + V  ·  don't have to + V  ·  might + V",
        example: "You mustn't smoke here. · It's free, so you don't have to pay.",
      },
    ],
    table: {
      title: { en: "Grammar points, most common first", vi: "Các điểm ngữ pháp, hay gặp xếp trước" },
      headers: [
        { en: "Point", vi: "Điểm ngữ pháp" },
        { en: "Signal", vi: "Dấu hiệu" },
        { en: "Choose", vi: "Chọn" },
      ],
      rows: [
        [{ en: "Adjective + preposition", vi: "Tính từ + giới từ" }, { en: "4 prepositions as choices", vi: "4 đáp án là giới từ" }, { en: "good at, afraid of, famous for", vi: "good at, afraid of, famous for" }],
        [{ en: "Present / past simple", vi: "Hiện tại đơn, quá khứ đơn" }, { en: "every, usually / last, ago", vi: "every, usually / last, ago" }, { en: "V-s / V2", vi: "V-s / V2" }],
        [{ en: "Conditionals 0, 1, 2", vi: "Câu điều kiện 0, 1, 2" }, { en: "If …", vi: "If …" }, { en: "present + will, past + would", vi: "hiện tại + will, quá khứ + would" }],
        [{ en: "mustn't, might, had to, let", vi: "mustn't, might, had to, let" }, { en: "not allowed, not sure", vi: "not allowed (cấm), not sure (không chắc)" }, { en: "mustn't = forbidden, might = maybe", vi: "mustn't = cấm, might = có lẽ" }],
        [{ en: "Perfect tenses", vi: "Thì hoàn thành" }, { en: "since, for / by the time", vi: "since, for / by the time" }, { en: "have + V3 / had + V3", vi: "have + V3 / had + V3" }],
        [{ en: "Quantity words, someone / anyone", vi: "Từ chỉ lượng, someone / anyone" }, { en: "plural noun? not?", vi: "danh từ có -s? có not?" }, { en: "many, much, a little, anyone", vi: "many, much, a little, anyone" }],
        [{ en: "Comparative", vi: "So sánh hơn" }, { en: "than", vi: "than" }, { en: "-er / more", vi: "-er / more" }],
        [{ en: "Passive", vi: "Bị động" }, { en: "a thing + by", vi: "chủ ngữ là vật + by" }, { en: "be + V3", vi: "be + V3" }],
        [{ en: "Reported speech", vi: "Tường thuật" }, { en: "said that", vi: "said that" }, { en: "will → would", vi: "will → would" }],
        [{ en: "used to", vi: "used to" }, { en: "but now, when I was a child", vi: "but now, when I was a child" }, { en: "used to + V", vi: "used to + V" }],
        [{ en: "Prepositions of place", vi: "Giới từ nơi chốn" }, { en: "A and B, picture it", vi: "A and B, hình dung vị trí" }, { en: "between, on, above", vi: "between, on, above" }],
        [{ en: "will / going to", vi: "will / going to" }, { en: "Look! / Don't worry", vi: "Look! / Don't worry" }, { en: "is going to / will", vi: "is going to / will" }],
        [{ en: "Present continuous", vi: "Hiện tại tiếp diễn" }, { en: "now, at the moment, Look!", vi: "now, at the moment, Look!" }, { en: "am / is / are + V-ing", vi: "am / is / are + V-ing" }],
        [{ en: "Superlative", vi: "So sánh nhất" }, { en: "in the class, ever", vi: "in the class, ever" }, { en: "the -est / the most", vi: "the -est / the most" }],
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
      {
        id: "s4-ex16",
        badge: { en: "Adjective + preposition", vi: "Dạng thêm · Tính từ + giới từ" },
        prompt: "Ha Long is famous ___ its beautiful bay.",
        choices: ["of", "with", "by", "for"],
        correctIndex: 3,
        hint: { en: "famous + ?", vi: "famous đi với giới từ nào?" },
        explanation: { en: "Famous for = known because of something.", vi: "famous for = nổi tiếng nhờ. Học cả cụm, không dịch từng chữ." },
      },
      {
        id: "s4-ex17",
        badge: { en: "Adjective + preposition", vi: "Dạng thêm · Tính từ + giới từ" },
        prompt: "My little cousin is afraid ___ big dogs.",
        choices: ["from", "of", "about", "to"],
        correctIndex: 1,
        hint: { en: "afraid + ?", vi: "afraid đi với giới từ nào?" },
        explanation: { en: "Afraid of = scared of.", vi: "afraid of = sợ. Không dùng afraid from." },
      },
      {
        id: "s4-ex18",
        badge: { en: "might", vi: "Dạng thêm · might" },
        prompt: "I'm not sure, but Peter ___ be at the gym now.",
        choices: ["mustn't", "has", "might", "might to"],
        correctIndex: 2,
        hint: { en: "not sure = maybe", vi: "not sure = không chắc" },
        explanation: { en: "Not sure → might + V, without to.", vi: "Không chắc → might + động từ gốc, không có to." },
      },
      {
        id: "s4-ex19",
        badge: { en: "let", vi: "Dạng thêm · let" },
        prompt: "My boss let me ___ home early yesterday.",
        choices: ["go", "to go", "going", "went"],
        correctIndex: 0,
        hint: { en: "let + person + V", vi: "let + người + V" },
        explanation: { en: "Let + person + base verb: let me go.", vi: "let + người + động từ gốc, không có to: let me go." },
      },
      {
        id: "s4-ex20",
        badge: { en: "Conditional 0", vi: "Dạng thêm · Điều kiện loại 0" },
        prompt: "If you mix blue and yellow, you ___ green.",
        choices: ["got", "would get", "getting", "get"],
        correctIndex: 3,
        hint: { en: "Is it always true?", vi: "Điều này có luôn đúng không?" },
        explanation: { en: "Always true → present simple in both halves: get.", vi: "Luôn đúng → hai vế đều hiện tại đơn: get." },
      },
      {
        id: "s4-ex21",
        badge: { en: "Present continuous", vi: "Dạng thêm · Hiện tại tiếp diễn" },
        prompt: "Dad can't answer the phone. He ___ a shower at the moment.",
        choices: ["has", "is having", "had", "have"],
        correctIndex: 1,
        hint: { en: "at the moment = right now", vi: "at the moment = ngay lúc này" },
        explanation: { en: "At the moment → am / is / are + V-ing.", vi: "at the moment (ngay lúc này) → is having. has chỉ dùng cho thói quen." },
      },
      {
        id: "s4-ex22",
        badge: { en: "Superlative", vi: "Dạng thêm · So sánh nhất" },
        prompt: "January is ___ month of the year here.",
        choices: ["colder", "cold", "the coldest", "more cold"],
        correctIndex: 2,
        hint: { en: "one month out of twelve, no “than”", vi: "một tháng trong cả năm, không có than" },
        explanation: { en: "One out of the whole year → the coldest.", vi: "So với cả năm, không có than → lạnh nhất: the coldest." },
      },
    ],
  },
  "stage-5": {
    summary: {
      en: "Part 4 has 15 vocabulary questions. The four choices are usually completely different words, so find one clue word in the sentence and choose the word from the same topic. The table groups the words into seven topics.",
      vi: "Part 4 có 15 câu từ vựng, 4 đáp án thường khác hẳn nhau về nghĩa. Bạn chỉ cần tìm một “từ gợi ý” trong câu rồi chọn từ cùng chủ đề. Bảng bên dưới gom từ thành bảy chủ đề. Học theo chủ đề và học cả cụm sẽ nhớ lâu hơn học từng từ rời.",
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
      { en: "I have studied at least the first 4 topics in the table", vi: "Tôi đã học ít nhất 4 chủ đề đầu trong bảng" },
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
      title: { en: "7 topics, most common first", vi: "7 chủ đề, hay gặp xếp trước" },
      headers: [
        { en: "Topic", vi: "Chủ đề" },
        { en: "Clues", vi: "Từ gợi ý" },
        { en: "Words to know", vi: "Từ nên thuộc" },
      ],
      rows: [
        [{ en: "People and relationships", vi: "Người và quan hệ" }, { en: "police, ring, friends", vi: "police, ring, friends" }, { en: "thief, resident, engaged, keep in touch", vi: "thief, resident, engaged, keep in touch" }],
        [{ en: "Travel and accidents", vi: "Đi lại, chuyến đi, tai nạn" }, { en: "plane, train, road", vi: "plane, train, road" }, { en: "aisle, boarding pass, tunnel, collide", vi: "aisle, boarding pass, tunnel, collide" }],
        [{ en: "Weather and routines", vi: "Thời tiết, thói quen" }, { en: "degrees, tired, morning", vi: "degrees, tired, morning" }, { en: "humid, drizzle, have a nap, run errands", vi: "humid, drizzle, have a nap, run errands" }],
        [{ en: "Describing words", vi: "Tính từ miêu tả" }, { en: "room, colours, museum", vi: "room, colours, museum" }, { en: "available, contrasting, ancient", vi: "available, contrasting, ancient" }],
        [{ en: "Places, events, animals", vi: "Địa điểm, sự kiện, động vật" }, { en: "square, showing, bird", vi: "square, showing, bird" }, { en: "statue, exhibition, wings", vi: "statue, exhibition, wings" }],
        [{ en: "Health and sport", vi: "Sức khỏe, thể thao" }, { en: "vegetables, football, tennis", vi: "vegetables, football, tennis" }, { en: "lifestyle, fitness, pitch, court", vi: "lifestyle, fitness, pitch, court" }],
        [{ en: "Work", vi: "Công việc" }, { en: "boss, money, hours", vi: "boss, money, hours" }, { en: "apply for, retire, self-employed", vi: "apply for, retire, self-employed" }],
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
      {
        id: "s5-ex16",
        badge: { en: "Topic: weather", vi: "Chủ đề · Thời tiết" },
        prompt: "Take your umbrella. There's a bit of ___ outside.",
        choices: ["drizzle", "degree", "sunny", "cloudy"],
        correctIndex: 0,
        hint: { en: "a bit of + noun", vi: "a bit of + danh từ" },
        explanation: { en: "Umbrella + noun → drizzle (light rain).", vi: "umbrella (ô) + cần danh từ → drizzle (mưa phùn). sunny và cloudy là tính từ." },
      },
      {
        id: "s5-ex17",
        badge: { en: "Topic: routines", vi: "Chủ đề · Thói quen" },
        prompt: "I'm so tired. I'm going to ___ tonight.",
        choices: ["stay up late", "run errands", "have an early night", "walk the dog"],
        correctIndex: 2,
        hint: { en: "tired → go to bed early", vi: "mệt → đi ngủ sớm" },
        explanation: { en: "Tired → go to bed early = have an early night.", vi: "Mệt → đi ngủ sớm = have an early night. stay up late là thức khuya, ngược nghĩa." },
      },
      {
        id: "s5-ex18",
        badge: { en: "Topic: relationships", vi: "Chủ đề · Quan hệ" },
        prompt: "My sister and I ___ really well. We never argue.",
        choices: ["break up", "get on", "fall out", "lose touch"],
        correctIndex: 1,
        hint: { en: "never argue", vi: "never argue = không bao giờ cãi nhau" },
        explanation: { en: "Never argue → get on well.", vi: "Không bao giờ cãi nhau → get on well (hòa hợp). fall out là giận nhau." },
      },
      {
        id: "s5-ex19",
        badge: { en: "Topic: work", vi: "Chủ đề · Công việc" },
        prompt: "My uncle will ___ next year, after forty years as a driver.",
        choices: ["apply", "earn", "promote", "retire"],
        correctIndex: 3,
        hint: { en: "after forty years", vi: "sau bốn mươi năm làm việc" },
        explanation: { en: "Stopping work after forty years = retire.", vi: "Nghỉ làm sau bốn mươi năm = retire (nghỉ hưu)." },
      },
      {
        id: "s5-ex20",
        badge: { en: "Topic: sport", vi: "Chủ đề · Thể thao" },
        prompt: "The two players walked onto the tennis ___.",
        choices: ["court", "pitch", "piste", "aisle"],
        correctIndex: 0,
        hint: { en: "tennis → ?", vi: "quần vợt chơi ở đâu?" },
        explanation: { en: "Tennis is played on a court.", vi: "Quần vợt chơi trên court. pitch là sân bóng đá, piste là đường trượt tuyết." },
      },
    ],
  },
  "stage-6": {
    summary: {
      en: "Part 5 has 5 very short texts. About half are signs, notices or labels and half are personal messages. The right answer says the same thing in simpler words; wrong answers change the person, the time or yes/no.",
      vi: "Part 5 có 5 mẩu chữ rất ngắn. Khoảng một nửa là biển báo, thông báo, nhãn; một nửa là tin nhắn, thư ngắn, bưu thiếp. Đáp án đúng nói lại đúng ý đó bằng từ dễ hơn. Đáp án sai thường đổi người, đổi mốc thời gian, hoặc đảo có thành không.",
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
      { en: "I checked not / never / un- / if before choosing", vi: "Tôi soi kỹ not, never, un- và if (nếu) trước khi chọn" },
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
      title: { en: "What Part 5 texts say", vi: "Part 5 có những kiểu chữ nào?" },
      headers: [
        { en: "Text", vi: "Loại" },
        { en: "Words to notice", vi: "Chữ quan trọng" },
        { en: "The answer often says", vi: "Đáp án thường viết" },
      ],
      rows: [
        [{ en: "Rules and warnings", vi: "Quy định, cảnh báo" }, { en: "only, without, not suitable for", vi: "only (chỉ), without (không có), not suitable for" }, { en: "not allowed unless…, should avoid", vi: "not allowed unless…, should avoid" }],
        [{ en: "Changes and dates", vi: "Thay đổi, ngày tháng" }, { en: "from, until, by, increased", vi: "from, until, by, increased (tăng)" }, { en: "will start, the last day is, pay more", vi: "will start, the last day is, pay more" }],
        [{ en: "Free or paid", vi: "Miễn phí hay mất tiền" }, { en: "free, no extra cost, deposit", vi: "free, no extra cost, deposit (đặt cọc)" }, { en: "for nothing, pay", vi: "for nothing, pay" }],
        [{ en: "Message: a request", vi: "Tin nhắn nhờ việc" }, { en: "Could you…? Don't forget…", vi: "Could you…? Don't forget…" }, { en: "X wants Y to…", vi: "X wants Y to… (X muốn Y…)" }],
        [{ en: "Message: news or a new plan", vi: "Tin nhắn báo tin, đổi hẹn" }, { en: "I'll be late, instead of", vi: "I'll be late, instead of (thay vì)" }, { en: "change an arrangement", vi: "change an arrangement (đổi lịch hẹn)" }],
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
      {
        id: "s6-ex6",
        badge: { en: "Message: a request", vi: "Dạng hay gặp · Tin nhắn nhờ việc" },
        contextTitle: { en: "Message", vi: "Tin nhắn" },
        contextText: "Phong,\nI left my blue folder on your desk. Could you bring it to the meeting this afternoon? I'm already at the office.\nTrang",
        prompt: "Trang wants Phong to",
        choices: ["go to the office early.", "look for a new folder.", "take something to the meeting."],
        correctIndex: 2,
        hint: { en: "Could you…? shows the request.", vi: "Tìm câu Could you…?" },
        explanation: { en: "“Bring it to the meeting” = take something to the meeting.", vi: "“Could you bring it to the meeting” = mang một thứ tới cuộc họp. Trang mới là người đang ở văn phòng." },
      },
      {
        id: "s6-ex7",
        badge: { en: "Rule with “without”", vi: "Dạng hay gặp · Quy định" },
        contextTitle: { en: "Library sign", vi: "Biển ở thư viện" },
        contextText: "No one may borrow books without a library card.",
        prompt: "What does the sign mean?",
        choices: ["You need a card if you want to borrow books.", "Nobody can borrow books today.", "Library cards are free."],
        correctIndex: 0,
        hint: { en: "without = if you don't have", vi: "without = nếu không có" },
        explanation: { en: "No card → no books. So you need a card.", vi: "Không có thẻ thì không được mượn → muốn mượn phải có thẻ. B bỏ mất phần without." },
      },
    ],
  },
  "stage-7": {
    summary: {
      en: "Part 6 is one short text with 5 questions. Most questions ask for a detail, some ask for a reason. The questions usually follow the text. Read the question first, then find the sentence that proves the answer.",
      vi: "Part 6 là một bài ngắn với 5 câu hỏi. Phần lớn câu chỉ hỏi chi tiết, một số câu hỏi lý do. Câu hỏi thường đi theo thứ tự bài. Cách làm dễ nhất: đọc câu hỏi trước, rồi tìm đúng câu trong bài chứng minh cho đáp án. Gặp từ lạ thì bỏ qua, đọc tiếp.",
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
      title: { en: "What Part 6 asks", vi: "Part 6 hay hỏi gì?" },
      headers: [
        { en: "Question type", vi: "Dạng câu hỏi" },
        { en: "What to do", vi: "Cách làm" },
      ],
      rows: [
        [{ en: "Detail: who, where, what, how", vi: "Chi tiết: ai, ở đâu, gì, thế nào" }, { en: "Find the key word, read one sentence around it", vi: "Tìm từ khóa, đọc thêm câu trước và sau" }],
        [{ en: "Reason: why", vi: "Lý do: why" }, { en: "Look for because, so, or the next sentence", vi: "Tìm because, so, hoặc câu ngay sau" }],
        [{ en: "Main idea, title, purpose", vi: "Ý chính, tiêu đề, mục đích" }, { en: "Do it last, think of the whole text", vi: "Làm cuối cùng, nghĩ về cả bài" }],
        [{ en: "Feeling, opinion", vi: "Cảm xúc, ý kiến" }, { en: "Look for feeling words", vi: "Tìm từ cảm xúc: worried, love, can't wait" }],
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
      {
        id: "s7-ex6",
        badge: { en: "Purpose", vi: "Dạng hay gặp · Mục đích bài viết" },
        contextTitle: { en: "Nga's second post", vi: "Bài viết thứ hai của Nga" },
        contextText: "Our next film night is on 20 June. This time we need more chairs, and somebody to choose the film. If you can help, come to my house on Friday evening.",
        prompt: "Why has Nga written this post?",
        choices: ["to say sorry to her neighbours", "to ask people for help", "to describe a film she liked"],
        correctIndex: 1,
        hint: { en: "What does she want readers to do?", vi: "Nga muốn người đọc làm gì?" },
        explanation: { en: "“We need… If you can help, come…” → she is asking for help.", vi: "“We need… If you can help, come…” → Nga đang nhờ mọi người giúp." },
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
        [{ en: "Deep Learning", vi: "Học sâu & Lấp lỗ hổng" }, { en: "Practice Tests 1–4", vi: "Đề ôn tập 1–4 (cùng khuôn đề mẫu)" }, { en: "Practice Mode", vi: "Practice Mode" }, { en: "Understand every mistake", vi: "Hiểu lý do từng câu sai" }],
        [{ en: "Exam Simulation", vi: "Thực chiến bấm giờ" }, { en: "Practice Tests 5–8", vi: "Đề ôn tập 5–8 (đề 6–8 có phần mới)" }, { en: "Exam Mode (60')", vi: "Exam Mode (60')" }, { en: "8.0+ / 10", vi: "8.0+ / 10" }],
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
