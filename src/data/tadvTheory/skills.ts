import { quizFor, type TadvTheoryTopic } from "./types"

const qPart1 = quizFor("p1", 1, "Ôn lại mục “Gạch dần từng đáp án”")
const qPart2 = quizFor("p2", 2, "Ôn lại bảng từ báo hiệu")
const qPart5 = quizFor("p5", 5, "Ôn lại bảng chữ hay gặp trên thông báo")
const qPart6 = quizFor("p6", 6, "Ôn lại mục “Đọc câu hỏi trước”")
const qParaphrase = quizFor("dien-dat", 5, "Ôn lại các cặp cùng nghĩa")

const listen = (text: string) => ({ title: "Lời thoại", text, listening: true })
const PART2_TALK =
  "Hoa: Minh, how was your trip to Da Lat?\nMinh: Great! I went with my cousins, because my parents had to work.\nHoa: Did you stay in a hotel?\nMinh: We wanted to, but it was full. We rented a small house instead. It wasn't cheap, but it was quiet, and I loved that.\nHoa: What did you like best?\nMinh: The waterfall was nice, but the night market was the best part. How about going together next time?\nHoa: I'd love to, but not in June. I have exams. Let's go in July.\nMinh: Perfect."
const PART6_BLOG =
  "Last year I started growing vegetables on our roof. I didn't plan it. My neighbour, Mr Tam, was moving house and gave me six old pots. I nearly threw them away!\nAt first everything went wrong. I gave the plants too much water, and most of them died. I didn't look for help online. I just asked Mr Tam, and he showed me what to do.\nNow we eat our own tomatoes twice a week. My mum was worried that the roof would get dirty, but now she is up there more often than me.\nIf you have a small space and ten minutes a day, you can do this too."
const blog = { title: "Bài blog về vườn rau trên mái nhà", text: PART6_BLOG }

/** Nhóm E: kỹ năng Nghe và Đọc */
export const TADV_SKILL_TOPICS: TadvTheoryTopic[] = [
  {
    id: "part-1-listening",
    groupId: "skills",
    title: "Part 1: Nghe hội thoại ngắn (Câu 1–5)",
    shortTitle: "Part 1 · Nghe ngắn",
    subtitle: "Ba đáp án đều được nhắc tới, chỉ một cái đúng.",
    readMinutes: 7,
    targetParts: [1],
    curatedNote: "Hay hỏi nhất: đồ vật và lựa chọn, nơi chốn, người và ngoại hình, món ăn, lý do. Các bước làm bài có trong Lộ trình Part 1.",
    beginnerGuide:
      "Bạn chỉ cần làm một việc: gạch bỏ. Băng thường nhắc cả ba đáp án rồi từ chối hai cái (bận, hết món, không thích). Cái còn lại là đáp án.",
    sampleQuestions: [1, 2, 3, 4, 5],
    sections: [
      {
        id: "tu-de-hoi",
        heading: "1. Đọc từ để hỏi trước",
        table: {
          headers: ["Từ để hỏi", "Nghĩa", "Cần nghe"],
          rows: [
            ["What time / When", "mấy giờ / khi nào", "giờ, ngày"],
            ["Where", "ở đâu", "on, in, under, next to + nơi chốn"],
            ["Who / Which family", "ai / gia đình nào", "người, tuổi, tóc, quần áo"],
            ["How", "bằng cách nào", "by bus, on foot, email"],
            ["How much", "bao nhiêu tiền", "pounds"],
            ["Why", "vì sao", "because, so, but"],
          ],
        },
      },
      {
        id: "gach",
        heading: "2. Gạch dần từng đáp án",
        table: {
          headers: ["Nghe thấy", "Ý nghĩa", "Làm gì"],
          rows: [
            ["I wanted …, but …", "muốn nhưng không có", "gạch"],
            ["last year, before, earlier", "chuyện trước đây", "gạch nếu hỏi bây giờ"],
            ["My brother has …", "của người khác", "gạch nếu hỏi về người nói"],
            ["Actually, …", "thật ra là …", "nghe kỹ phần sau"],
            ["Let's …, I'll do that", "chốt", "chọn"],
            ["Good idea, Sounds good", "đồng ý với ý vừa nêu", "chọn ý ngay trước đó"],
          ],
        },
        tadvTip: "Nghe từ now, today, first trong câu hỏi: rất nhiều câu cài bẫy bằng chuyện hôm qua hoặc việc làm sau.",
      },
      {
        id: "tu-luyen",
        heading: "3. Mỗi đoạn nghe hai lần",
        bullets: [
          "Khoảng 20 giây trước khi nghe: đọc câu hỏi, đoán xem cần nghe giờ, nơi chốn hay đồ vật.",
          "Lần 1: bắt ý chính và từ khóa, chọn tạm một đáp án.",
          "Lần 2: kiểm tra lại, chú ý chỗ người nói đổi ý hoặc đính chính.",
          "Đừng dịch từng từ. Mải dịch một câu là lỡ luôn câu sau.",
        ],
      },
      {
        id: "tu-luyen-o-nha",
        heading: "4. Tự luyện khi chưa nghe được gì",
        bullets: [
          "Lượt 1: nghe và chọn, không nhìn lời.",
          "Lượt 2: mở lời thoại, vừa nghe vừa đọc.",
          "Lượt 3: cất lời đi, nghe lại và đọc theo từng câu.",
        ],
      },
    ],
    commonMistakes: [
      { wrong: "Nghe thấy “kitchen” là chọn “in the kitchen”", right: "Chờ xem nơi đó có bị sửa lại không", why: "Nơi đầu tiên được nhắc thường là chỗ người nói đoán nhầm." },
    ],
    practiceQuestions: [
      qPart1(1, "Where is Lan's umbrella now?", ["in the car", "on the bus", "behind the door"], "C", "Hôm qua để trong xe, nhưng bố đã mang vào nhà. Trên xe buýt chỉ là đoán. Hiện giờ: behind the door.", listen("Lan: Mum, where's my umbrella? Did I leave it on the bus?\nWoman: No, it was in the car yesterday. Dad brought it in. Look behind the door.\nLan: Oh yes. Thanks!")),
      qPart1(2, "What did the girl buy?", ["a scarf", "a hat", "earrings"], "A", "Mũ quá to nên không mua. Hoa tai là của bạn. Sau so là món thật: scarf.", listen("Boy: What did you get at the market?\nGirl: I wanted a hat, but they were all too big, so I got a scarf. My friend bought some lovely earrings.")),
      qPart1(3, "Why was Tuan late?", ["He got up late.", "His bike broke.", "It was raining."], "B", "Tuấn dậy đúng giờ, trời mưa là hôm qua. Hôm nay xe đạp hỏng nên phải đi bộ.", listen("Teacher: You're late, Tuan. Did you get up late?\nTuan: No, I got up at six. But my bike broke, so I had to walk.\nTeacher: At least it isn't raining like yesterday.")),
      qPart1(4, "What does Mr Hai do now?", ["He's a cook.", "He's a taxi driver.", "He's a teacher."], "A", "Tài xế taxi là việc trước đây. Vợ ông mới là giáo viên. Bây giờ: works in a restaurant kitchen = cook.", listen("Girl: Does your dad, Mr Hai, still drive a taxi?\nBoy: Not any more. He works in a restaurant kitchen now, and he loves it.\nGirl: Is your mum still a teacher?\nBoy: Yes, she is.")),
      qPart1(5, "How will they go to the airport?", ["by taxi", "by car", "by train"], "C", "Taxi quá đắt. Xe của anh trai đang sửa. “So the train, then?” – “Yes” → đi tàu.", listen("Woman: Shall we take a taxi to the airport?\nMan: It's too expensive. My brother offered to drive us, but his car is at the garage.\nWoman: So the train, then?\nMan: Yes, that's the best idea.")),
      qPart1(6, "What will they do first?", ["have lunch", "clean the kitchen", "go shopping"], "B", "Đi mua sắm phải chờ ăn trưa xong. Dọn bếp trước, rồi mới nấu trưa.", listen("Man: Let's go shopping.\nWoman: After lunch. And I can't cook in this kitchen. It's so dirty!\nMan: OK, we'll clean it first, then eat.")),
    ],
  },
  {
    id: "part-2-listening",
    groupId: "skills",
    title: "Part 2: Nghe hội thoại dài (Câu 6–10)",
    shortTitle: "Part 2 · Nghe dài",
    subtitle: "Một cuộc nói chuyện, 5 câu hỏi theo đúng thứ tự.",
    readMinutes: 7,
    targetParts: [2],
    curatedNote: "Hay hỏi nhất là ý kiến: thích gì nhất, thấy thế nào. Sau đó là chi tiết, rồi đến con số hoặc ngày.",
    beginnerGuide:
      "Đoạn này dài nhưng câu hỏi đi theo thứ tự. Nghe tới đâu làm tới đó. Đọc trước 5 câu hỏi là bạn đã biết họ sẽ nói về gì.",
    sampleQuestions: [6, 7, 8, 9, 10],
    sections: [
      {
        id: "bao-hieu",
        heading: "1. Từ báo hiệu đáp án sắp tới",
        table: {
          headers: ["Nghe thấy", "Nghĩa", "Dùng cho câu hỏi"],
          rows: [
            ["but, actually", "nhưng, thật ra", "mọi câu: phần sau quan trọng hơn"],
            ["because, so", "vì, nên", "why, because"],
            ["the best part, most, favourite", "phần hay nhất, thích nhất", "like best"],
            ["worried, boring, not like …", "lo, chán, không như …", "feel, doesn't like"],
            ["Let's …, I'll …, I think I'd better", "chốt lại", "decide, going to"],
          ],
        },
      },
      {
        id: "lam",
        heading: "2. Ba việc cần làm",
        bullets: [
          "Trước khi băng chạy: đọc 5 câu hỏi, gạch chân từ để hỏi.",
          "Lần 1: chọn tạm. Lỡ câu nào thì bỏ qua, nhìn ngay sang câu sau.",
          "Lần 2: chỉ tập trung vào câu còn trống hoặc còn phân vân.",
          "Muốn nghe quen tai hơn: luyện thêm hội thoại ngắn của TOEIC Listening, cách hỏi khá giống.",
        ],
        tadvTip: "Câu hỏi hay nêu tên một người. Nghe đúng lời của người đó, vì người kia có thể nghĩ khác.",
      },
    ],
    commonMistakes: [
      { wrong: "“The waterfall was nice” → thích thác nước nhất", right: "Chờ nghe the best part hoặc most", why: "nice, good, OK chưa phải là thích nhất." },
    ],
    practiceQuestions: [
      qPart2(1, "Who did Minh go to Da Lat with?", ["his parents", "his cousins", "Hoa"], "B", "“I went with my cousins, because my parents had to work.” Bố mẹ bận nên không đi.", listen(PART2_TALK)),
      qPart2(2, "Where did Minh stay?", ["in a hotel", "with his cousins' family", "in a small house"], "C", "Muốn ở khách sạn nhưng hết phòng → “We rented a small house instead.”", listen(PART2_TALK)),
      qPart2(3, "Minh liked the place because it was", ["quiet.", "cheap.", "near the market."], "A", "“It wasn't cheap, but it was quiet, and I loved that.” cheap có not nên bị loại.", listen(PART2_TALK)),
      qPart2(4, "What did Minh like best?", ["the waterfall", "the house", "the night market"], "C", "Thác nước chỉ nice. “the night market was the best part” → thích nhất.", listen(PART2_TALK)),
      qPart2(5, "When will they go together?", ["in July", "in June", "next week"], "A", "June bận thi. “Let's go in July.” – “Perfect.”", listen(PART2_TALK)),
      qPart2(6, "What does An think about her new job?", ["It's boring.", "It's tiring but interesting.", "The money is bad."], "B", "Chán là việc cũ. Việc mới: tired, but … never boring → mệt nhưng thú vị.", listen("Binh: Is your new job better, An?\nAn: The old one was so boring. Now I'm tired every evening, but I learn something new every day.\nBinh: And the money?\nAn: It's fine.")),
    ],
  },
  {
    id: "part-5-notices",
    groupId: "skills",
    title: "Part 5: Thông báo và tin nhắn (Câu 41–45)",
    shortTitle: "Part 5 · Thông báo",
    subtitle: "Ai viết, muốn gì, khi nào.",
    readMinutes: 7,
    targetParts: [5],
    curatedNote: "Khoảng một nửa là biển báo và thông báo, một nửa là tin nhắn cá nhân. Học cả hai kiểu.",
    beginnerGuide:
      "Mẩu chữ rất ngắn, bạn có thể đọc hai lần. Hãy tự nói lại bằng tiếng Việt trước, rồi mới nhìn A, B, C và chọn câu có cùng ý.",
    sampleQuestions: [41, 42, 43, 44, 45],
    sections: [
      {
        id: "thong-bao",
        heading: "1. Chữ hay gặp trên thông báo",
        table: {
          headers: ["Trên thông báo", "Nghĩa", "Đáp án thường viết"],
          rows: [
            ["not suitable for", "không phù hợp", "should avoid"],
            ["at least two hours", "ít nhất hai tiếng", "minimum, two hours or more"],
            ["until / by Friday", "đến / trước thứ Sáu", "the last day is Friday"],
            ["free, at no extra cost", "miễn phí, không thêm tiền", "doesn't cost anything"],
            ["only", "chỉ", "nobody else can"],
            ["without + thẻ, vé", "nếu không có", "unless you have"],
            ["increased charges", "phí tăng", "pay more"],
            ["remains unchanged", "giữ nguyên", "the same"],
          ],
        },
      },
      {
        id: "tin-nhan",
        heading: "2. Chữ hay gặp trong tin nhắn",
        table: {
          headers: ["Trong tin nhắn", "Người viết muốn"],
          rows: [
            ["Could you …? / Can you …?", "nhờ người nhận làm việc đó"],
            ["Don't forget … / Make sure …", "nhắc người nhận làm"],
            ["Let me know if …", "muốn được trả lời"],
            ["instead of Thursday", "đổi sang ngày khác"],
            ["I'll be late", "báo đến muộn"],
            ["pick up", "mua giúp, lấy giúp, hoặc đón ai"],
            ["If you …, please …", "chỉ cần làm khi có điều kiện đó"],
          ],
        },
      },
      {
        id: "sai-cho-nao",
        heading: "3. Đáp án sai thường đổi một trong ba thứ",
        bullets: [
          "Đổi người: người viết nhờ người nhận, đáp án lại nói người viết tự làm.",
          "Đổi thời gian: mốc của việc này gắn sang việc khác.",
          "Đổi có thành không, hoặc bỏ mất chữ only, not, if.",
        ],
      },
    ],
    commonMistakes: [
      { wrong: "“at least two hours” = nhiều nhất hai tiếng", right: "“at least two hours” = từ hai tiếng trở lên", why: "at least = ít nhất. at most mới là nhiều nhất." },
      { wrong: "“Students cannot enter without a card” = sinh viên không được vào", right: "= có thẻ thì được vào", why: "without = nếu không có." },
    ],
    practiceQuestions: [
      qPart5(1, "What should gym members do?", ["Pay to use a locker.", "Put their bags in a locker.", "Leave their bags at home."], "B", "Không để túi trên sàn, tủ khóa miễn phí → cất vào tủ. A sai vì free = miễn phí.", { title: "Thông báo ở phòng tập", text: "GYM MEMBERS\nPlease do not leave bags on the floor. Lockers are free for members." }),
      qPart5(2, "Bao wants Hoa to", ["cook dinner for their son.", "come to his meeting at 6.", "collect their son this evening."], "C", "pick up = collect = đón. Bữa tối đã có trong tủ lạnh.", { title: "Tin nhắn", text: "Hoa,\nI'll be late tonight because my meeting starts at 6. Can you pick up our son from football at 7? Dinner is in the fridge.\nBao" }),
      qPart5(3, "What does the notice say?", ["Children can swim if an adult is with them.", "Children can never swim here.", "Adults must pay for their children."], "A", "without an adult = nếu không có người lớn. Có người lớn đi cùng thì được bơi.", { title: "Biển ở bể bơi", text: "Children under 10 cannot use the pool without an adult." }),
      qPart5(4, "Linh wants to", ["cancel the lunch.", "invite Mai to dinner.", "change the day of the lunch."], "C", "Saturday instead of Sunday → đổi ngày, không hủy.", { title: "Tin nhắn", text: "Hi Mai,\nMy sister is visiting on Sunday. Could we have lunch on Saturday instead?\nLinh" }),
      qPart5(5, "What do you learn about the tour?", ["It lasts two hours or more.", "You should arrive early.", "It costs more than before."], "B", "“Be here 15 minutes before” = đến sớm. Hai tiếng là thời lượng đúng, không phải “trở lên”, và giá không đổi.", { title: "Thông báo", text: "CITY TOUR – 2 hours\nTour leaves at 9.00. Please be here 15 minutes before. Same price as last year." }),
      qPart5(6, "What will change on Monday?", ["Customers will have to pay by card or phone.", "Drinks will be cheaper.", "The café will be closed."], "A", "no longer accept cash = không nhận tiền mặt nữa → trả bằng thẻ hoặc điện thoại.", { title: "Thông báo ở quán cà phê", text: "RIVER CAFÉ\nFrom Monday we will no longer accept cash." }),
    ],
  },
  {
    id: "part-6-reading",
    groupId: "skills",
    title: "Part 6: Đọc hiểu một bài ngắn (Câu 46–50)",
    shortTitle: "Part 6 · Đọc hiểu",
    subtitle: "Mỗi câu hỏi có một câu chứng minh trong bài.",
    readMinutes: 8,
    targetParts: [6],
    curatedNote: "Phần lớn câu chỉ hỏi chi tiết, một số câu hỏi lý do. Câu hỏi về tiêu đề hoặc mục đích ít gặp và luôn nên làm cuối.",
    beginnerGuide:
      "Không cần dịch cả bài. Đọc câu hỏi, tìm đúng chỗ trong bài nói về nó, rồi so ý với A, B, C. Từ lạ mà không nằm ở chỗ đó thì bỏ qua.",
    sampleQuestions: [46, 47, 48, 49, 50],
    sections: [
      {
        id: "cach-lam",
        heading: "1. Đọc câu hỏi trước",
        bullets: [
          "Gạch một từ khóa trong câu hỏi: tên người, nơi chốn, năm, cảm xúc.",
          "Tìm từ đó hoặc từ gần nghĩa trong bài. Câu 46–49 thường đi theo thứ tự đoạn.",
          "Đọc câu chứa từ khóa, thêm một câu trước và một câu sau.",
          "Chọn đáp án nói cùng ý. Chỉ tay được vào câu chứng minh thì mới chắc.",
        ],
      },
      {
        id: "dang",
        heading: "2. Các dạng câu hỏi",
        table: {
          headers: ["Câu hỏi", "Nghĩa", "Tìm gì"],
          rows: [
            ["Where / Who / What did …", "chi tiết", "tên, nơi, việc đã làm"],
            ["Why did …", "lý do", "because, so, hoặc câu ngay sau"],
            ["How does … feel?", "cảm xúc", "worried, pleased, couldn't believe"],
            ["What does the writer say about …?", "người viết nói gì về …", "đoạn nói về chủ đề đó"],
            ["What is the best title?", "tiêu đề hợp nhất", "ý chung của cả bài"],
            ["Why has … written this?", "viết để làm gì", "to tell, to explain, to ask"],
          ],
        },
      },
      {
        id: "bay",
        heading: "3. Hai kiểu đáp án sai",
        bullets: [
          "Đúng với bài nhưng không trả lời câu hỏi.",
          "Dùng lại từ y nguyên trong bài nhưng đổi ý: đổi người, thêm all, only, never.",
        ],
        tadvTip: "Thấy it, they, this… trong câu chứng minh thì đọc lùi một câu để biết nó nói về cái gì.",
      },
    ],
    commonMistakes: [
      { wrong: "Chọn đáp án có nhiều từ giống bài nhất", right: "Chọn đáp án có cùng ý với bài", why: "Đáp án đúng thường được viết lại bằng từ khác." },
    ],
    practiceQuestions: [
      qPart6(1, "How did the writer start growing vegetables?", ["He planned it for a year.", "He got some pots from a neighbour.", "He bought some old pots."], "B", "“Mr Tam … gave me six old pots.” A sai vì “I didn't plan it”. C sai vì được cho, không phải mua.", blog),
      qPart6(2, "Why did most of the first plants die?", ["They got too much water.", "The roof was too hot.", "The pots were too old."], "A", "“I gave the plants too much water, and most of them died.”", blog),
      qPart6(3, "How did the writer learn to do better?", ["from websites", "from his mum", "from Mr Tam"], "C", "“I just asked Mr Tam, and he showed me.” Ông ấy không tìm trên mạng: “I didn't look for help online”.", blog),
      qPart6(4, "What does the writer say about his mum?", ["She wants to close the roof.", "She enjoys being on the roof now.", "She grows more tomatoes than Mr Tam."], "B", "“now she is up there more often than me” = giờ mẹ thích lên đó. Trước đây mẹ mới lo.", blog),
      qPart6(5, "Why has the writer written this text?", ["to sell his vegetables", "to say thank you to his mum", "to show readers they can do this too"], "C", "Câu cuối: “you can do this too.” Người viết muốn khuyến khích người đọc.", blog),
      qPart6(6, "What is the best title for the blog?", ["My garden on the roof", "Why I don't like tomatoes", "Moving to a new house"], "A", "Cả bài kể về vườn rau trên mái. Chuyển nhà chỉ là một chi tiết về ông Tâm.", blog),
    ],
  },
  {
    id: "ky-thuat-paraphrase",
    groupId: "skills",
    title: "Cùng ý, khác từ",
    shortTitle: "Cùng ý, khác từ",
    subtitle: "Kỹ năng dùng cho cả Nghe và Đọc.",
    readMinutes: 6,
    targetParts: [1, 2, 5, 6],
    curatedNote: "Part 1, 2, 5, 6 đều dùng cách này: đáp án đúng nói lại ý trong bài bằng từ khác.",
    beginnerGuide:
      "Đề ít khi chép y nguyên. Bài nói “not easy”, đáp án viết “hard”. Tập nhận ra hai cách nói cùng nghĩa là bạn chọn nhanh hơn hẳn.",
    sampleQuestions: [6, 7, 10],
    sections: [
      {
        id: "ba-cach",
        heading: "1. Ba cách đề đổi từ",
        table: {
          headers: ["Cách đổi", "Trong bài", "Đáp án"],
          rows: [
            ["not + từ trái nghĩa", "isn't easy", "hard"],
            ["not + từ trái nghĩa", "haven't changed", "look the same"],
            ["Từ chung hơn", "something to eat", "food"],
            ["Từ chung hơn", "£20 deposit", "money"],
            ["Nói bằng việc làm", "couldn't believe it", "was surprised"],
            ["Nói bằng việc làm", "Out of bed at six", "early in the morning"],
          ],
        },
      },
      {
        id: "cap",
        heading: "2. Các cặp nên thuộc",
        table: {
          headers: ["Cách nói 1", "Cách nói 2", "Nghĩa"],
          rows: [
            ["on foot", "walk", "đi bộ"],
            ["pick up", "collect / fetch", "đón, lấy"],
            ["take back", "return", "trả lại"],
            ["find out", "learn / discover", "biết được"],
            ["free", "doesn't cost anything", "miễn phí"],
            ["next door", "neighbours", "nhà bên cạnh"],
            ["give someone a lift", "drive someone", "cho đi nhờ xe"],
            ["not allowed", "mustn't / can't", "không được phép"],
          ],
        },
        tadvTip: "Gặp một cặp mới khi chữa đề, ghi ngay vào sổ. Mỗi ngày 2 cặp là đủ.",
      },
    ],
    commonMistakes: [
      { wrong: "Bài có “new” → chọn “It's new”", right: "Xem trước new có not không", why: "“It's not new” nghĩa ngược hẳn." },
    ],
    practiceQuestions: [
      qParaphrase(1, "“The hotel wasn't cheap.” Câu nào cùng nghĩa?", ["The hotel was dirty.", "The hotel was expensive.", "The hotel was small."], "B", "not cheap = expensive (đắt)."),
      qParaphrase(2, "“I'll give you a lift to the station.” Câu nào cùng nghĩa?", ["I'll walk with you to the station.", "I'll meet you at the station.", "I'll drive you to the station."], "C", "give someone a lift = chở ai bằng xe."),
      qParaphrase(3, "“Parking is free after 6 p.m.” Câu nào cùng nghĩa?", ["You don't pay to park in the evening.", "The car park closes at 6 p.m.", "You can only park before 6 p.m."], "A", "free = không mất tiền. after 6 p.m. = buổi tối."),
      qParaphrase(4, "“I couldn't believe how big it was!” Người nói cảm thấy thế nào?", ["angry", "bored", "surprised"], "C", "couldn't believe = không thể tin → surprised (ngạc nhiên)."),
      qParaphrase(5, "“The family next door helped us.” Ai đã giúp?", ["our neighbours", "our cousins", "our classmates"], "A", "the family next door = nhà bên cạnh = neighbours."),
      qParaphrase(6, "“You can't enter without a ticket.” Câu nào cùng nghĩa?", ["Nobody can enter.", "You need a ticket to enter.", "Tickets are free."], "B", "can't … without = phải có mới được vào."),
    ],
  },
]
