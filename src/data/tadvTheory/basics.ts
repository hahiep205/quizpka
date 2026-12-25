import { quizFor, type TadvTheoryTopic } from "./types"

const qSentence = quizFor("cau", 0, "Ôn lại bảng am / is / are và do / does / did")
const qVerb = quizFor("v123", 0, "Ôn lại mục “Khi nào dùng cột nào?”")
const qWord = quizFor("loai", 0, "Ôn lại mục “Nhìn vị trí trong câu”")
const qNumber = quizFor("so", 1, "Ôn lại bảng đọc giờ và thời lượng")

/** Nhóm A (Bắt đầu từ đây) và nhóm B (Nền tảng cho người mất gốc) */
export const TADV_BASICS_TOPICS: TadvTheoryTopic[] = [
  {
    id: "gioi-thieu-chung",
    groupId: "overview",
    title: "Đề thi có gì và chia 60 phút thế nào?",
    shortTitle: "Đề có gì, chia giờ ra sao",
    subtitle: "50 câu trắc nghiệm, 6 Part, 60 phút.",
    readMinutes: 5,
    targetParts: [1, 2, 3, 4, 5, 6],
    curatedNote:
      "Trọng tâm ở trang này bám theo đề mẫu của trường. Dùng nó để biết nên học gì trước, không phải lời hứa đề thật sẽ ra đúng như vậy.",
    beginnerGuide:
      "Đề chỉ có trắc nghiệm: không phải viết, không phải nói. Bạn không cần giỏi tiếng Anh mới bắt đầu được. Các dạng câu lặp lại rất nhiều, nên học đúng dạng là điểm tăng.",
    sections: [
      {
        id: "sau-part",
        heading: "1. Sáu Part hỏi gì?",
        table: {
          headers: ["Part", "Câu", "Bạn phải làm gì", "Nên dùng"],
          rows: [
            ["1. Nghe ngắn", "1–5", "Nghe 5 đoạn rất ngắn, chọn 1 chi tiết", "6–7 phút"],
            ["2. Nghe dài", "6–10", "Nghe 1 cuộc nói chuyện, trả lời 5 câu", "7–8 phút"],
            ["3. Ngữ pháp", "11–25", "Điền đúng dạng từ vào chỗ trống", "12–13 phút"],
            ["4. Từ vựng", "26–40", "Điền từ đúng nghĩa vào chỗ trống", "12–13 phút"],
            ["5. Thông báo", "41–45", "Đọc biển báo, tin nhắn, chọn câu cùng nghĩa", "6–7 phút"],
            ["6. Đọc hiểu", "46–50", "Đọc 1 bài ngắn, trả lời 5 câu", "8 phút"],
          ],
        },
        tadvTip: "Part 3 và Part 4 chiếm 30 trên 50 câu. Ít thời gian thì học hai phần này trước.",
      },
      {
        id: "trong-phong-thi",
        heading: "2. Trong phòng thi",
        bullets: [
          "Đọc kỹ hướng dẫn trên màn hình: cách chọn đáp án, cách chuyển câu, cách quay lại câu cũ.",
          "Dùng khoảng 20 giây trước mỗi đoạn băng để đọc câu hỏi và các đáp án.",
          "Trung bình mỗi câu có 1 phút 12 giây. Ngữ pháp và từ vựng nên làm nhanh hơn để dành giờ cho phần Đọc.",
          "Câu nào nghĩ quá 45 giây thì chọn tạm, làm câu sau rồi quay lại.",
          "Còn 20 phút thì phải sang Part 5.",
          "Không bỏ trống câu nào. Đoán vẫn có cơ hội đúng.",
        ],
      },
      {
        id: "doc-nham",
        heading: "3. Ba lỗi đọc nhầm dễ mất điểm",
        bullets: [
          "Bỏ sót chữ phủ định: not, never, mustn't, un-.",
          "Lẫn thời gian hoặc số lượng: hôm nay với hôm qua, giá cũ với giá mới.",
          "Chọn đáp án chỉ vì thấy một từ quen trong bài.",
        ],
        tadvTip: "Làm xong sớm thì soát theo thứ tự: câu còn phân vân, câu có chữ phủ định, câu ngữ pháp có từ chỉ thời gian.",
      },
      {
        id: "cach-hoc",
        heading: "4. Dùng trang này thế nào?",
        bullets: [
          "Học lần lượt từ trên xuống theo mục lục, hoặc theo Lịch học 14 ngày.",
          "Mỗi bài mất 5–8 phút: đọc ý chính, xem công thức, làm câu luyện.",
          "Sai từ 3 câu luyện trở lên thì đọc lại bài đó vào ngày hôm sau.",
        ],
      },
    ],
    practiceQuestions: [],
  },
  {
    id: "lo-trinh-tu-on-thi",
    groupId: "overview",
    title: "Lịch học 14 ngày và bản rút gọn 7 ngày",
    shortTitle: "Lịch học 14 ngày",
    subtitle: "Mỗi ngày 45–60 phút, biết rõ học bài nào và làm gì.",
    readMinutes: 4,
    targetParts: [1, 2, 3, 4, 5, 6],
    curatedNote: "Lịch này chỉ dùng tài liệu miễn phí: Lý thuyết, đề mẫu, Thực hành 1 và Thực hành 2 trong Lộ trình.",
    beginnerGuide:
      "Mỗi ngày làm ba việc: đọc 2–3 bài ngắn, làm câu luyện của bài đó, rồi xem lại câu sai hôm trước. Học đều mỗi ngày một ít dễ nhớ hơn dồn vào một buổi.",
    sections: [
      {
        id: "tuan-1",
        heading: "1. Tuần 1: nền tảng và ngữ pháp",
        table: {
          headers: ["Ngày", "Học bài", "Làm bài"],
          rows: [
            ["1", "Đề có gì; Lịch học", "Đề mẫu bấm giờ, ghi lại điểm"],
            ["2", "Câu tiếng Anh; V1 – V2 – V3", "Câu luyện trong bài"],
            ["3", "Loại từ; Số và giờ; Hiện tại đơn, quá khứ đơn", "Câu luyện trong bài"],
            ["4", "Thì hoàn thành; will và going to", "Nghe lại Part 1 đề mẫu"],
            ["5", "Cấm, bắt buộc, được phép; Câu điều kiện", "Part 3 của Thực hành 1"],
            ["6", "Tính từ + giới từ; Giới từ nơi chốn", "Nghe lại Part 2 đề mẫu"],
            ["7", "So sánh hơn, so sánh nhất; Bị động; used to", "Part 3 của Thực hành 2"],
          ],
        },
      },
      {
        id: "tuan-2",
        heading: "2. Tuần 2: từ vựng, nghe, đọc và thi thử",
        table: {
          headers: ["Ngày", "Học bài", "Làm bài"],
          rows: [
            ["8", "many, much, someone, anyone; Tường thuật", "Làm lại mọi câu ngữ pháp sai"],
            ["9", "Người và quan hệ; Đi lại và trải nghiệm", "Part 4 của Thực hành 1"],
            ["10", "Thời tiết và thói quen; Tính từ và động từ", "Part 4 của Thực hành 2"],
            ["11", "Part 1; Part 2; Cùng ý, khác từ", "Part 1, 2 của Thực hành 1 và 2"],
            ["12", "Part 5; Part 6", "Part 5, 6 của Thực hành 1 và 2"],
            ["13", "Địa điểm, sự kiện; Sức khỏe, thể thao; Công việc", "Ôn từ đã đánh dấu, làm lại Part yếu nhất"],
            ["14", "Xem lại các bài từng sai", "Làm lại đề mẫu, so điểm với ngày 1"],
          ],
        },
      },
      {
        id: "bay-ngay",
        heading: "3. Chỉ còn 7 ngày?",
        summary: "Mỗi ngày khoảng 90 phút. Không cần học thuộc hàng trăm từ mới, chỉ ôn những điểm có trong đề mẫu.",
        table: {
          headers: ["Ngày", "Học bài", "Làm bài"],
          rows: [
            ["1", "Đề có gì; đọc lướt Câu tiếng Anh và V1 – V2 – V3", "Đề mẫu bấm giờ, ghi lại dạng câu sai"],
            ["2", "Hiện tại đơn, quá khứ đơn; Thì hoàn thành; will và going to", "Câu luyện trong bài"],
            ["3", "Câu điều kiện; Bị động; Tường thuật; So sánh", "Part 3 của Thực hành 1"],
            ["4", "Cấm, bắt buộc, được phép; Lượng từ; Giới từ nơi chốn; used to", "Part 3 của Thực hành 2"],
            ["5", "Part 1; Part 2; Người và quan hệ; Đi lại", "Part 1, 2, 4 của Thực hành 1"],
            ["6", "Part 5; Part 6", "Làm lại đề mẫu trong 60 phút, so điểm từng Part với ngày 1"],
            ["7", "Không học bài mới", "Xem lại câu sai và cấu trúc hay nhầm, rồi nghỉ sớm"],
          ],
        },
      },
      {
        id: "cau-sai",
        heading: "4. Xem lại câu sai",
        bullets: [
          "Hôm nay: đọc giải thích, nói lại bằng lời của bạn vì sao đáp án đúng.",
          "Ngày mai: làm lại đúng câu đó mà không xem đáp án.",
          "Vẫn sai: mở lại bài lý thuyết của điểm đó.",
        ],
      },
    ],
    practiceQuestions: [],
  },
  {
    id: "cau-truc-cau",
    groupId: "foundations",
    title: "Câu tiếng Anh: ai + làm gì",
    shortTitle: "Câu tiếng Anh từ số 0",
    subtitle: "Chủ ngữ, động từ, am / is / are và do / does / did.",
    readMinutes: 8,
    targetParts: [3, 5, 6],
    curatedNote: "Học bài này trước mọi bài ngữ pháp. Các ký hiệu S, V trong trang này đều được giải thích ở đây.",
    beginnerGuide:
      "Câu tiếng Anh nào cũng cần hai phần: AI (chủ ngữ, viết tắt là S) và LÀM GÌ (động từ, viết tắt là V). Tiếng Việt nói “Tôi mệt” là đủ. Tiếng Anh phải thêm động từ: I am tired.",
    sections: [
      {
        id: "chu-ngu",
        heading: "1. Đổi chủ ngữ thành một từ ngắn",
        summary: "Chủ ngữ dài đến đâu cũng đổi được thành he, she, it hoặc they. Đổi xong là biết chia động từ.",
        table: {
          headers: ["Chủ ngữ", "Đổi thành", "Vì sao"],
          rows: [
            ["My brother", "he", "một người nam"],
            ["The teacher's daughter", "she", "một người nữ"],
            ["This old bus", "it", "một vật"],
            ["Nam and Lan", "they", "hai người trở lên"],
            ["The children", "they", "nhiều người"],
          ],
        },
      },
      {
        id: "to-be",
        heading: "2. Động từ to be: “là”, “thì”, “ở”",
        table: {
          headers: ["Chủ ngữ", "Hiện tại", "Quá khứ"],
          rows: [
            ["I", "am", "was"],
            ["he / she / it", "is", "was"],
            ["you / we / they", "are", "were"],
          ],
        },
        examples: [
          { en: "My sister is a nurse.", vi: "Chị tôi là y tá.", note: "My sister = she → is" },
          { en: "The shops were closed.", vi: "Các cửa hàng đã đóng cửa.", note: "The shops = they → were" },
        ],
      },
      {
        id: "do-does-did",
        heading: "3. Câu hỏi và câu có “không”",
        summary: "Với động từ thường, nhờ thêm do, does hoặc did. Đã có chúng thì động từ chính trở về dạng gốc.",
        formulas: [
          "Hiện tại: I / you / we / they + don't + V     he / she / it + doesn't + V",
          "Quá khứ: mọi chủ ngữ + didn't + V",
          "Câu hỏi: Do / Does / Did + S + V?",
        ],
        examples: [
          { en: "He doesn't like fish.", vi: "Anh ấy không thích cá.", note: "có doesn't → like, không phải likes" },
        ],
      },
      {
        id: "dau-hieu",
        heading: "4. Dấu hiệu trong đề",
        bullets: [
          "Đáp án là 4 dạng của một động từ → tìm chủ ngữ trước.",
          "Thấy didn't, doesn't, can, will, must → động từ sau đó để dạng gốc.",
        ],
      },
    ],
    commonMistakes: [
      { wrong: "She tired.", right: "She is tired.", why: "tired là tính từ, không phải động từ. Câu cần thêm is." },
      { wrong: "He doesn't likes tea.", right: "He doesn't like tea.", why: "Đã có doesn't thì động từ trở về dạng gốc." },
      { wrong: "My parents is at home.", right: "My parents are at home.", why: "My parents = they → are." },
    ],
    practiceQuestions: [
      qSentence(1, "My brother ___ very tall.", ["is", "are", "am", "be"], "A", "My brother = he → is. are đi với you / we / they, am chỉ đi với I."),
      qSentence(2, "They ___ at the park yesterday.", ["was", "is", "are", "were"], "D", "yesterday là quá khứ, They → were. was chỉ đi với I / he / she / it."),
      qSentence(3, "She ___ eat meat.", ["don't", "doesn't", "isn't", "aren't"], "B", "She + động từ thường eat → doesn't. isn't chỉ dùng khi không có động từ thường."),
      qSentence(4, "___ you see Mai last night?", ["Do", "Does", "Did", "Were"], "C", "last night là quá khứ và có động từ see → Did."),
      qSentence(5, "Huy didn't ___ the bus this morning.", ["catches", "caught", "catching", "catch"], "D", "Sau didn't, động từ để dạng gốc: catch."),
      qSentence(6, "The keys on the table ___ mine.", ["is", "are", "was", "be"], "B", "Chủ ngữ là The keys (nhiều chìa khóa) = they → are. Đừng nhìn nhầm the table."),
    ],
  },
  {
    id: "dong-tu-bat-quy-tac",
    groupId: "foundations",
    title: "V1, V2, V3 và các động từ hay gặp nhất",
    shortTitle: "V1 – V2 – V3",
    subtitle: "Bảng động từ chia theo nhóm cho dễ thuộc.",
    readMinutes: 8,
    targetParts: [3],
    curatedNote: "Quá khứ đơn, thì hoàn thành, bị động và điều kiện loại 2 đều cần V2 hoặc V3. Thuộc bảng này là học bốn bài sau rất nhẹ.",
    beginnerGuide:
      "Động từ tiếng Anh có ba cột. V1 là dạng gốc (go). V2 dùng cho quá khứ (went). V3 đi sau have, had hoặc be (gone). Đa số động từ chỉ cần thêm -ed cho cả V2 và V3.",
    sections: [
      {
        id: "dung-cot-nao",
        heading: "1. Khi nào dùng cột nào?",
        formulas: [
          "V1: sau can, will, must, to, didn't     →  She will go.",
          "V2: kể việc đã qua     →  She went yesterday.",
          "V3: sau have / has / had / be     →  She has gone. The cake was made.",
        ],
        tadvTip: "Động từ có quy tắc: play – played – played, visit – visited – visited.",
      },
      {
        id: "v2-v3-giong",
        heading: "2. Nhóm V2 giống V3 (dễ nhất, học trước)",
        table: {
          headers: ["V1", "V2 = V3", "Nghĩa"],
          rows: [
            ["buy", "bought", "mua"],
            ["bring", "brought", "mang theo"],
            ["think", "thought", "nghĩ"],
            ["teach", "taught", "dạy"],
            ["catch", "caught", "bắt, đón"],
            ["find", "found", "tìm thấy"],
            ["have", "had", "có"],
            ["hear", "heard", "nghe thấy"],
            ["leave", "left", "rời đi, để lại"],
            ["lose", "lost", "làm mất, thua"],
            ["make", "made", "làm ra"],
            ["meet", "met", "gặp"],
            ["say / tell", "said / told", "nói / kể"],
            ["spend", "spent", "dành, tiêu"],
            ["win", "won", "thắng"],
          ],
        },
      },
      {
        id: "ba-dang-khac",
        heading: "3. Nhóm ba cột khác nhau",
        table: {
          headers: ["V1", "V2", "V3", "Nghĩa"],
          rows: [
            ["be", "was / were", "been", "là, ở"],
            ["begin", "began", "begun", "bắt đầu"],
            ["break", "broke", "broken", "làm vỡ"],
            ["do", "did", "done", "làm"],
            ["drink", "drank", "drunk", "uống"],
            ["drive", "drove", "driven", "lái xe"],
            ["eat", "ate", "eaten", "ăn"],
            ["fall", "fell", "fallen", "ngã, rơi"],
            ["give", "gave", "given", "đưa, cho"],
            ["go", "went", "gone", "đi"],
            ["know", "knew", "known", "biết"],
            ["see", "saw", "seen", "nhìn thấy"],
            ["speak", "spoke", "spoken", "nói"],
            ["take", "took", "taken", "lấy, đi (xe)"],
            ["wake", "woke", "woken", "thức dậy"],
            ["write", "wrote", "written", "viết"],
          ],
        },
      },
      {
        id: "dac-biet",
        heading: "4. Bốn động từ đặc biệt",
        table: {
          headers: ["V1", "V2", "V3", "Lưu ý"],
          rows: [
            ["cost", "cost", "cost", "ba cột giống nhau"],
            ["put", "put", "put", "ba cột giống nhau"],
            ["come", "came", "come", "V1 giống V3"],
            ["run", "ran", "run", "V1 giống V3"],
          ],
        },
        tadvTip: "Mỗi ngày học 5 từ. Đọc to cả ba cột: go – went – gone.",
      },
    ],
    commonMistakes: [
      { wrong: "I seen him yesterday.", right: "I saw him yesterday.", why: "V3 không đứng một mình. Việc hôm qua dùng V2." },
      { wrong: "She has went home.", right: "She has gone home.", why: "Sau has phải là V3." },
      { wrong: "He buyed a car.", right: "He bought a car.", why: "buy là động từ bất quy tắc, không thêm -ed." },
    ],
    practiceQuestions: [
      qVerb(1, "V2 của “leave” là gì?", ["leaved", "left", "leaves", "leaving"], "B", "leave – left – left. leave không thêm -ed."),
      qVerb(2, "V3 của “write” là gì?", ["wrote", "writed", "written", "writing"], "C", "write – wrote – written. wrote là V2."),
      qVerb(3, "I ___ my old teacher at the market last week.", ["met", "meet", "meeting", "meets"], "A", "last week là quá khứ → V2: met."),
      qVerb(4, "Have you ___ your homework?", ["did", "do", "doing", "done"], "D", "Sau Have dùng V3: done. did là V2."),
      qVerb(5, "The window was ___ by a ball.", ["broke", "break", "broken", "breaking"], "C", "Sau was (cửa sổ bị làm vỡ) dùng V3: broken."),
      qVerb(6, "She didn't ___ me the truth.", ["told", "tell", "tells", "telling"], "B", "Sau didn't dùng V1: tell."),
    ],
  },
  {
    id: "tu-loai",
    groupId: "foundations",
    title: "Loại từ: chỗ trống cần từ kiểu gì?",
    shortTitle: "Loại từ",
    subtitle: "Danh từ, động từ, tính từ, trạng từ.",
    readMinutes: 7,
    targetParts: [3, 4],
    curatedNote: "Biết chỗ trống cần loại từ nào, bạn có thể gạch bớt đáp án ở Part 4 dù chưa biết hết nghĩa.",
    beginnerGuide:
      "Có bốn loại từ cần nhớ. Danh từ gọi tên người, vật. Động từ là hành động. Tính từ miêu tả người, vật. Trạng từ cho biết hành động diễn ra thế nào.",
    sampleQuestions: [29, 35, 39],
    sections: [
      {
        id: "vi-tri",
        heading: "1. Nhìn vị trí trong câu",
        table: {
          headers: ["Vị trí chỗ trống", "Cần", "Ví dụ"],
          rows: [
            ["a / an / the / my + ___", "Danh từ", "the ticket"],
            ["can / will / might / to + ___", "Động từ gốc", "might rain"],
            ["___ + danh từ", "Tính từ", "a broken chair"],
            ["be / look / feel + ___", "Tính từ", "She looks happy."],
            ["Động từ + ___", "Trạng từ", "He drives carefully."],
          ],
        },
        examples: [
          { en: "The two boats might collide.", vi: "Hai chiếc thuyền có thể va vào nhau.", note: "Sau might là động từ" },
          { en: "We live in a quiet street.", vi: "Chúng tôi sống ở một con phố yên tĩnh.", note: "Trước danh từ street là tính từ" },
        ],
      },
      {
        id: "duoi-tu",
        heading: "2. Nhìn đuôi từ để đoán loại",
        table: {
          headers: ["Đuôi", "Thường là", "Ví dụ"],
          rows: [
            ["-er, -or, -ist", "người", "villager, visitor, tourist"],
            ["-tion, -ment, -ness", "danh từ sự vật", "exhibition, engagement, fitness"],
            ["-ful, -ous, -al, -able", "tính từ", "colourful, dangerous, local, available"],
            ["-ly", "trạng từ", "slowly, quickly"],
          ],
        },
        tadvTip: "Có ngoại lệ: cooker là cái bếp, không phải người. friendly là tính từ dù có đuôi -ly.",
      },
      {
        id: "dau-hieu",
        heading: "3. Dấu hiệu trong đề",
        bullets: [
          "Bốn đáp án khác loại từ → xét vị trí chỗ trống trước, nghĩa sau.",
          "Có tính từ đứng trước chỗ trống (the friendly ___) → cần danh từ, thường là người.",
        ],
      },
    ],
    commonMistakes: [
      { wrong: "She sings beautiful.", right: "She sings beautifully.", why: "Miêu tả cách hát (động từ) → trạng từ -ly." },
      { wrong: "The cooker made us dinner.", right: "The cook made us dinner.", why: "cook = người nấu ăn, cooker = cái bếp." },
    ],
    practiceQuestions: [
      qWord(1, "I need a new ___.", ["quickly", "buy", "bag", "tall"], "C", "Sau “a new” cần danh từ: bag (cái túi). quickly là trạng từ, buy là động từ, tall là tính từ."),
      qWord(2, "She can ___ three languages.", ["speak", "speaker", "spoken", "speech"], "A", "Sau can là động từ gốc: speak."),
      qWord(3, "It was a very ___ day.", ["happily", "happiness", "enjoy", "happy"], "D", "Đứng trước danh từ day cần tính từ: happy. happiness là danh từ, happily là trạng từ."),
      qWord(4, "Please close the door ___.", ["quiet", "quietly", "quietness", "quieter"], "B", "Miêu tả cách đóng cửa → trạng từ: quietly."),
      qWord(5, "The kind ___ showed us the way to the station.", ["visit", "local", "villager", "solution"], "C", "Cần một người chỉ đường. villager = dân làng (đuôi -er). solution = giải pháp, là vật."),
      qWord(6, "Drivers might ___ if they don't slow down.", ["crash", "obstacle", "dangerous", "accident"], "A", "Sau might cần động từ: crash (đâm xe). obstacle và accident là danh từ, dangerous là tính từ."),
    ],
  },
  {
    id: "so-gio-ngay",
    groupId: "foundations",
    title: "Số, giờ, ngày và giá tiền",
    shortTitle: "Số, giờ, ngày, giá",
    subtitle: "Nghe là ra con số, không cần dịch.",
    readMinutes: 7,
    targetParts: [1, 2],
    curatedNote: "Part 1 và Part 2 đều hay hỏi số, giờ, giá hoặc ngày.",
    beginnerGuide:
      "Người bản xứ hiếm khi đọc “năm giờ ba mươi”. Họ nói “half past five” (nửa tiếng sau 5 giờ). Chỉ cần nhớ hai chữ: past = qua, to = còn thiếu.",
    sampleQuestions: [1, 2, 9],
    sections: [
      {
        id: "gio",
        heading: "1. Đọc giờ",
        table: {
          headers: ["Nghe thấy", "Nghĩa là", "Cách tính"],
          rows: [
            ["ten past eight", "8:10", "8 giờ, cộng 10 phút"],
            ["quarter past eight", "8:15", "quarter = 15 phút"],
            ["half past eight", "8:30", "half = 30 phút"],
            ["quarter to nine", "8:45", "9 giờ, trừ 15 phút"],
            ["twenty-five to nine", "8:35", "9 giờ, trừ 25 phút"],
          ],
        },
      },
      {
        id: "thoi-luong",
        heading: "2. Đọc thời lượng (How long…?)",
        table: {
          headers: ["Nghe thấy", "Số phút"],
          rows: [
            ["half an hour", "30"],
            ["three quarters of an hour", "45"],
            ["an hour and a quarter", "75"],
            ["an hour and a half", "90"],
          ],
        },
      },
      {
        id: "gia-ngay",
        heading: "3. Giá tiền, ngày và cặp số dễ nhầm",
        bullets: [
          "£7.25 đọc là “seven pounds twenty-five”, có khi chỉ là “seven twenty-five”.",
          "1st = first, 2nd = second, 3rd = third, 20th = twentieth, 31st = thirty-first.",
          "thirTEEN (13) nhấn ở cuối. THIRty (30) nhấn ở đầu. Tương tự 14/40, 15/50, 16/60.",
        ],
        examples: [
          { en: "The class starts at twenty to four.", vi: "Lớp bắt đầu lúc 4 giờ kém 20.", note: "4:00 trừ 20 phút = 3:40" },
        ],
      },
      {
        id: "dau-hieu",
        heading: "4. Dấu hiệu trong đề",
        bullets: [
          "Băng thường nhắc 2–3 con số. Ghi cạnh mỗi số nó thuộc về cái gì.",
          "Có khi phải tính: phim lúc 6:00, đi mất 15 phút → phải đi lúc 5:45.",
        ],
      },
    ],
    commonMistakes: [
      { wrong: "quarter to six = 6:15", right: "quarter to six = 5:45", why: "to = còn thiếu 15 phút mới đến 6 giờ." },
      { wrong: "half past two = 1:30", right: "half past two = 2:30", why: "past = đã qua 2 giờ được 30 phút." },
    ],
    practiceQuestions: [
      qNumber(1, "“Quarter past seven” là mấy giờ?", ["6:45", "7:15", "7:45"], "B", "past = cộng. 7 giờ cộng 15 phút = 7:15."),
      qNumber(2, "“Ten to three” là mấy giờ?", ["3:10", "2:10", "2:50"], "C", "to = trừ. 3 giờ trừ 10 phút = 2:50."),
      qNumber(3, "What time does the shop close?", ["8:30", "8:00", "9:30"], "A", "half past eight = 8:30. 8:00 là giờ đóng cửa cũ.", { title: "Lời thoại", text: "Man: Does the shop close at eight?\nWoman: It used to. Now it stays open until half past eight.", listening: true }),
      qNumber(4, "How much is the red cup?", ["£3.50", "£4.50", "£5.00"], "B", "Cốc xanh 3.50 bảng, cốc đỏ đắt hơn 1 bảng → 4.50 bảng.", { title: "Lời thoại", text: "Girl: This blue cup is three pounds fifty.\nMan: And the red one?\nGirl: That's one pound more.", listening: true }),
      qNumber(5, "How long did the man study last night?", ["60 minutes", "75 minutes", "90 minutes"], "C", "last night = an hour and a half = 90 phút. An hour là thời gian của hôm nay.", { title: "Lời thoại", text: "Woman: Did you study a lot last night?\nMan: For an hour and a half. Today I only did an hour.", listening: true }),
      qNumber(6, "What time should they leave home?", ["6:40", "7:00", "7:20"], "A", "Buổi hòa nhạc lúc 7:00, đi mất 20 phút → rời nhà lúc 6:40.", { title: "Lời thoại", text: "Boy: The concert starts at seven.\nGirl: And it takes twenty minutes to get there.\nBoy: So let's leave just in time for the start.", listening: true }),
    ],
  },
]
