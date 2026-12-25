import { quizFor, type TadvTheoryTopic } from "./types"

const qTense = quizFor("thi", 3, "Ôn lại mục “Chọn thì trong 2 bước”")
const qPerfect = quizFor("hoan-thanh", 3, "Ôn lại bảng so sánh have + V3 và had + V3")
const qFuture = quizFor("tuong-lai", 3, "Ôn lại bảng will và be going to")
const qModal = quizFor("khuyet-thieu", 3, "Ôn lại bảng nghĩa của từng từ")
const qIf = quizFor("dieu-kien", 3, "Ôn lại bảng ba loại câu if")
const qAdjPrep = quizFor("tinh-tu-gioi-tu", 3, "Ôn lại bảng tính từ + giới từ")
const qCompare = quizFor("so-sanh", 3, "Ôn lại công thức -er / more")
const qPassive = quizFor("bi-dong", 3, "Ôn lại công thức be + V3")
const qReported = quizFor("tuong-thuat", 3, "Ôn lại bảng lùi một bước")
const qUsedTo = quizFor("used-to", 3, "Ôn lại công thức used to + V")
const qQuantity = quizFor("luong-tu", 3, "Ôn lại bảng đếm được / không đếm được")
const qPlace = quizFor("gioi-tu", 3, "Ôn lại bảng giới từ nơi chốn")

/** Nhóm C: ngữ pháp Part 3, mỗi bài một nhóm điểm hay ra */
export const TADV_GRAMMAR_TOPICS: TadvTheoryTopic[] = [
  {
    id: "he-thong-thi",
    groupId: "grammar",
    title: "Hiện tại đơn, quá khứ đơn và hiện tại tiếp diễn",
    shortTitle: "Hiện tại đơn, quá khứ đơn",
    subtitle: "Việc lặp lại, việc đã xong và việc đang làm.",
    readMinutes: 7,
    targetParts: [3],
    curatedNote: "Ba thì cơ bản nhất, hay gặp nhất là hai thì đầu. Chỉ cần nhìn từ chỉ thời gian là chọn được.",
    beginnerGuide:
      "Tiếng Việt thêm chữ “đã” để nói chuyện cũ. Tiếng Anh đổi chính động từ: go → went. Việc ngày nào cũng làm thì dùng hiện tại đơn. Việc đã xong, có mốc thời gian rõ thì dùng quá khứ đơn.",
    sampleQuestions: [11, 14],
    sections: [
      {
        id: "cong-thuc",
        heading: "1. Công thức",
        formulas: [
          "Hiện tại đơn: I / you / we / they + V     he / she / it + V-s",
          "Quá khứ đơn: mọi chủ ngữ + V2",
        ],
        table: {
          caption: "Thêm -s cho he / she / it",
          headers: ["Động từ", "Cách thêm", "Ví dụ"],
          rows: [
            ["Đa số", "+ s", "drink → drinks"],
            ["Đuôi ch, sh, s, x, o", "+ es", "watch → watches, go → goes"],
            ["Phụ âm + y", "y → ies", "carry → carries"],
            ["have", "đổi hẳn", "has"],
          ],
        },
        examples: [
          { en: "My uncle drives to work every day.", vi: "Chú tôi lái xe đi làm mỗi ngày.", note: "every day + he → drives" },
          { en: "We usually have lunch at noon.", vi: "Chúng tôi thường ăn trưa lúc 12 giờ.", note: "usually + we → have" },
          { en: "Lan bought a bike last month.", vi: "Tháng trước Lan mua một chiếc xe đạp.", note: "last month → V2: bought" },
        ],
      },
      {
        id: "dau-hieu",
        heading: "2. Chọn thì trong 2 bước",
        table: {
          headers: ["Thấy từ này", "Chọn"],
          rows: [
            ["every …, always, usually, often, sometimes, never", "Hiện tại đơn"],
            ["yesterday, last …, … ago, in 2019, when + quá khứ", "Quá khứ đơn"],
          ],
        },
        bullets: [
          "Bước 1: tìm từ chỉ thời gian.",
          "Bước 2: nếu là hiện tại đơn, xem chủ ngữ có phải he / she / it không để thêm -s.",
        ],
      },
      {
        id: "tiep-dien",
        heading: "3. Hiện tại tiếp diễn: việc đang diễn ra",
        formulas: ["am / is / are + V-ing     →  She is cooking now."],
        examples: [
          { en: "Be careful! A car is coming.", vi: "Cẩn thận! Có xe đang tới.", note: "Be careful! → việc trước mắt" },
          { en: "I'm doing my homework at the moment.", vi: "Lúc này tôi đang làm bài tập.", note: "at the moment → am doing" },
        ],
        tadvTip: "Dấu hiệu: now, right now, at the moment, Look!, Listen! Câu có every hoặc usually thì không chọn V-ing.",
      },
    ],
    commonMistakes: [
      { wrong: "She usually walk to school.", right: "She usually walks to school.", why: "she + hiện tại đơn → thêm -s." },
      { wrong: "We go to Hue last summer.", right: "We went to Hue last summer.", why: "last summer là quá khứ → V2." },
      { wrong: "He has bought it two days ago.", right: "He bought it two days ago.", why: "Có ago thì dùng quá khứ đơn, không dùng have / has." },
    ],
    practiceQuestions: [
      qTense(1, "My little sister ___ milk every night.", ["drink", "drank", "is drinking", "drinks"], "D", "every night + sister (she) → drinks. drink thiếu -s, drank là quá khứ, is drinking là đang uống ngay lúc này."),
      qTense(2, "They ___ a new house last year.", ["build", "built", "have built", "building"], "B", "last year → V2: built. have built không đi với mốc đã qua."),
      qTense(3, "Our neighbours often ___ football after work.", ["play", "plays", "playing", "is playing"], "A", "often → hiện tại đơn. Our neighbours = they → play, không thêm -s."),
      qTense(4, "I ___ my keys in the taxi two hours ago.", ["leave", "have left", "left", "leaving"], "C", "two hours ago → V2: left. ago không đi với have."),
      qTense(5, "The bus to the airport usually ___ here at six.", ["stop", "stops", "stopped", "is stopping"], "B", "usually → hiện tại đơn. The bus = it → stops."),
      qTense(6, "When the lights went out, the children ___ to their mother.", ["ran", "run", "have run", "runs"], "A", "went là quá khứ, việc sau cũng xảy ra lúc đó → V2: ran."),
      qTense(7, "Please be quiet. The baby ___ right now.", ["sleeps", "is sleeping", "slept", "has slept"], "B", "right now → đang diễn ra: is sleeping. sleeps chỉ thói quen."),
      qTense(8, "Listen! Someone ___ the piano upstairs.", ["plays", "played", "play", "is playing"], "D", "Listen! → việc đang xảy ra: is playing."),
    ],
  },
  {
    id: "thi-hoan-thanh",
    groupId: "grammar",
    title: "Hiện tại hoàn thành và quá khứ hoàn thành",
    shortTitle: "have + V3, had + V3",
    subtitle: "Kéo dài tới bây giờ, hoặc xảy ra trước một việc quá khứ.",
    readMinutes: 8,
    targetParts: [3],
    curatedNote: "Dạng hay ra nhất là since / for (have + V3) và by the time / already (had + V3).",
    beginnerGuide:
      "have + V3 nối quá khứ với BÂY GIỜ: bắt đầu trước đây và vẫn còn tiếp, hoặc đã từng mấy lần. had + V3 dùng khi có HAI việc quá khứ: việc xảy ra trước dùng had.",
    sampleQuestions: [17, 19],
    sections: [
      {
        id: "so-sanh-hai-thi",
        heading: "1. Hai công thức",
        table: {
          headers: ["", "Hiện tại hoàn thành", "Quá khứ hoàn thành"],
          rows: [
            ["Công thức", "have / has + V3", "had + V3"],
            ["Nối với", "bây giờ", "một việc quá khứ khác"],
            ["Dấu hiệu", "since, for, … times, ever, never, so far", "by the time, already, before + V2"],
            ["Ví dụ", "I have lived here since 2020.", "The bus had left when I arrived."],
          ],
        },
      },
      {
        id: "since-for",
        heading: "2. since và for",
        formulas: [
          "since + mốc bắt đầu: since 2020, since Monday, since last year",
          "for + khoảng thời gian: for five years, for two hours",
        ],
        examples: [
          { en: "She has taught here for ten years.", vi: "Cô ấy dạy ở đây được mười năm.", note: "Vẫn đang dạy → has taught" },
          { en: "I have been to Da Lat twice.", vi: "Tôi đã đến Đà Lạt hai lần.", note: "Đếm số lần → have been" },
        ],
        tadvTip: "since last year vẫn dùng have + V3, vì trọng tâm là since chứ không phải last year.",
      },
      {
        id: "had-v3",
        heading: "3. had + V3: việc nào xảy ra trước?",
        summary: "Vẽ một đường thời gian. Việc xảy ra trước dùng had + V3, việc xảy ra sau dùng V2.",
        examples: [
          { en: "By the time we came, the shop had closed.", vi: "Lúc chúng tôi đến, cửa hàng đã đóng cửa.", note: "Đóng cửa trước (had closed), đến sau (came)" },
        ],
      },
    ],
    commonMistakes: [
      { wrong: "I live here since 2020.", right: "I have lived here since 2020.", why: "Có since và vẫn đang sống → have + V3." },
      { wrong: "She has worked here since five years.", right: "She has worked here for five years.", why: "five years là khoảng thời gian → for." },
      { wrong: "When I arrived, the train has left.", right: "When I arrived, the train had left.", why: "arrived là quá khứ, tàu đi còn trước đó → had." },
    ],
    practiceQuestions: [
      qPerfect(1, "We ___ each other since 2018.", ["know", "knew", "have known", "are knowing"], "C", "since 2018 và vẫn quen tới giờ → have + V3: have known."),
      qPerfect(2, "My uncle ___ as a driver for twenty years, and he still enjoys it.", ["has worked", "worked", "works", "is working"], "A", "for twenty years và still (vẫn còn) → has worked. worked nghĩa là đã nghỉ việc."),
      qPerfect(3, "I ___ this song five times today.", ["hear", "had heard", "am hearing", "have heard"], "D", "Đếm số lần tới bây giờ → have heard."),
      qPerfect(4, "By the time the doctor came, the pain ___.", ["stops", "had stopped", "has stopped", "stop"], "B", "Hết đau TRƯỚC khi bác sĩ đến (came) → had stopped."),
      qPerfect(5, "When I got to the station, the train ___ already gone.", ["has", "have", "had", "was"], "C", "Tàu đi trước, tôi đến sau (got) → had … gone."),
      qPerfect(6, "She was hungry because she ___ breakfast.", ["hadn't eaten", "hasn't eaten", "doesn't eat", "isn't eating"], "A", "Không ăn sáng xảy ra trước, rồi mới đói (was) → hadn't eaten."),
    ],
  },
  {
    id: "will-going-to",
    groupId: "grammar",
    title: "will và be going to",
    shortTitle: "will / be going to",
    subtitle: "Vừa quyết định, hay đã có dấu hiệu trước?",
    readMinutes: 5,
    targetParts: [3],
    curatedNote: "Đề thường cho một câu báo hiệu ở phía trước, ví dụ “Look at…”. Đọc câu đó là chọn được.",
    beginnerGuide:
      "Cả hai đều nghĩa là “sẽ”. Vừa nghe xong rồi nhận làm ngay thì dùng will. Đã có kế hoạch, hoặc nhìn thấy dấu hiệu trước mắt thì dùng be going to.",
    sampleQuestions: [16],
    sections: [
      {
        id: "phan-biet",
        heading: "1. Phân biệt",
        table: {
          headers: ["", "will + V", "am / is / are going to + V"],
          rows: [
            ["Dùng khi", "Quyết định ngay lúc nói, hứa, đề nghị giúp", "Kế hoạch có sẵn, dấu hiệu nhìn thấy được"],
            ["Dấu hiệu", "Don't worry, OK, I think, promise", "Look!, Be careful!, đã chuẩn bị rồi"],
          ],
        },
        examples: [
          { en: "I'm cold. – I'll close the window.", vi: "Tôi lạnh. – Để tôi đóng cửa sổ.", note: "Vừa nghe rồi làm ngay → will" },
          { en: "Look at that boy! He is going to fall.", vi: "Nhìn cậu bé kìa! Cậu ấy sắp ngã.", note: "Thấy dấu hiệu trước mắt → going to" },
          { en: "We are going to move next month.", vi: "Tháng sau chúng tôi chuyển nhà.", note: "Kế hoạch có sẵn → going to" },
        ],
        tadvTip: "going to phải có am / is / are đi trước. Đáp án chỉ ghi “going to” là sai.",
      },
    ],
    commonMistakes: [
      { wrong: "I going to call him.", right: "I am going to call him.", why: "Thiếu am trước going to." },
      { wrong: "Look at the sky! It will rain.", right: "Look at the sky! It is going to rain.", why: "Dấu hiệu đang ở trước mắt → be going to." },
    ],
    practiceQuestions: [
      qFuture(1, "“The phone is ringing.” – “OK, I ___ get it.”", ["am going to", "will", "going to", "would"], "B", "Nghe chuông rồi quyết định ngay → will."),
      qFuture(2, "Look at that car! It ___ hit the wall!", ["will", "hits", "going to", "is going to"], "D", "Look at… là dấu hiệu trước mắt → is going to. “going to” đứng một mình thì thiếu is."),
      qFuture(3, "We have bought the tickets. We ___ visit Sa Pa in May.", ["are going to", "will to", "going to", "would"], "A", "Đã mua vé = có kế hoạch → are going to. will to sai vì sau will không có to."),
      qFuture(4, "Don't cry. I ___ help you find your cat.", ["would", "going to", "will", "am going"], "C", "Lời đề nghị giúp ngay lúc nói → will."),
      qFuture(5, "Be careful! The glass ___ fall off the table.", ["falls", "is going to", "fell", "will be"], "B", "Be careful! báo có dấu hiệu sắp xảy ra → is going to + fall."),
      qFuture(6, "I promise I ___ tell anyone your secret.", ["don't", "am not", "didn't", "won't"], "D", "Lời hứa (promise) về tương lai → won't = will not."),
    ],
  },
  {
    id: "dong-tu-khuyet-thieu",
    groupId: "grammar",
    title: "Cấm, bắt buộc, được phép, có thể",
    shortTitle: "mustn't, have to, might, let",
    subtitle: "mustn't, have to, don't have to, might, be allowed to, let.",
    readMinutes: 8,
    targetParts: [3, 5],
    curatedNote: "mustn't (cấm) là dạng hay ra nhất. Các từ này cũng xuất hiện trong đáp án của Part 5.",
    beginnerGuide:
      "Nhóm từ này cho biết một việc bị cấm, bắt buộc, không cần hay có thể xảy ra. Hãy tìm lý do trong câu: “trái quy định” là cấm, “hôm nay được nghỉ” là không cần.",
    sampleQuestions: [12],
    sections: [
      {
        id: "nghia",
        heading: "1. Nghĩa của từng từ",
        table: {
          headers: ["Từ", "Nghĩa", "Dấu hiệu trong câu"],
          rows: [
            ["mustn't + V", "cấm, không được", "not allowed, against the rules, dangerous"],
            ["have to / must + V", "phải", "it's the rule, necessary"],
            ["had to + V", "đã phải (quá khứ)", "yesterday, when I was young"],
            ["don't have to + V", "không cần", "it's free, it's a holiday"],
            ["didn't need to + V", "đã không cần", "quá khứ + đã có đủ rồi"],
            ["might + V", "có lẽ, có thể", "perhaps, not sure, take an umbrella"],
          ],
        },
        examples: [
          { en: "You mustn't smoke here.", vi: "Bạn không được hút thuốc ở đây.", note: "Cấm" },
          { en: "Tomorrow is Sunday. I don't have to get up early.", vi: "Mai là Chủ nhật. Tôi không cần dậy sớm.", note: "Không cần" },
        ],
      },
      {
        id: "to-hay-khong",
        heading: "2. Sau nó là V hay to V?",
        formulas: [
          "must, can, might, should + V (không có to)",
          "let / make + người + V (không có to)     →  They let me go.",
          "be allowed / be forced + to V     →  I was allowed to go.",
        ],
        examples: [
          { en: "My dad let me use his car.", vi: "Bố cho tôi dùng xe của bố.", note: "let + me + use, không có to" },
          { en: "We are not allowed to eat in class.", vi: "Chúng tôi không được phép ăn trong lớp.", note: "allowed + to eat" },
        ],
      },
    ],
    commonMistakes: [
      { wrong: "You mustn't pay. It's free.", right: "You don't have to pay. It's free.", why: "Miễn phí nghĩa là không cần trả, không phải bị cấm trả." },
      { wrong: "She let me to stay.", right: "She let me stay.", why: "Sau let + người là V, không có to." },
      { wrong: "It might to rain.", right: "It might rain.", why: "Sau might là V, không có to." },
    ],
    practiceQuestions: [
      qModal(1, "You ___ swim here. The water is very dangerous.", ["mustn't", "don't have to", "can", "have to"], "A", "Nguy hiểm → cấm: mustn't. don't have to chỉ là “không cần”."),
      qModal(2, "The museum is free on Mondays, so we ___ buy tickets.", ["mustn't", "have to", "might", "don't have to"], "D", "Miễn phí → không cần mua vé: don't have to."),
      qModal(3, "I'm not sure where Hoa is. She ___ be in the library.", ["must to", "had", "might", "lets"], "C", "not sure (không chắc) → might = có lẽ."),
      qModal(4, "Last night the bus didn't come, so we ___ walk home.", ["must", "had to", "have to", "might to"], "B", "Last night là quá khứ, bắt buộc phải đi bộ → had to."),
      qModal(5, "My parents don't let me ___ out after ten.", ["stay", "to stay", "staying", "stayed"], "A", "let + người + V → stay, không có to."),
      qModal(6, "Visitors are not allowed ___ the paintings.", ["touch", "touching", "touched", "to touch"], "D", "be allowed + to V → to touch."),
    ],
  },
  {
    id: "cau-dieu-kien",
    groupId: "grammar",
    title: "Câu điều kiện: if loại 0, 1 và 2",
    shortTitle: "Câu điều kiện (if)",
    subtitle: "Luôn đúng, có thể xảy ra, và chỉ là tưởng tượng.",
    readMinutes: 8,
    targetParts: [3, 5],
    curatedNote: "Thường có 2 câu if: một câu thật (loại 0 hoặc 1) và một câu tưởng tượng (loại 2).",
    beginnerGuide:
      "Câu if có hai vế: vế ĐIỀU KIỆN (có if) và vế KẾT QUẢ. Đề che một vế, bạn nhìn vế còn lại để chọn. Đây là dạng dễ lấy điểm nếu thuộc ba cặp dưới đây.",
    sampleQuestions: [18, 22],
    sections: [
      {
        id: "ba-loai",
        heading: "1. Ba cặp cần thuộc",
        table: {
          headers: ["Loại", "Vế có if", "Vế kết quả", "Dùng khi"],
          rows: [
            ["0", "V / V-s", "V / V-s", "Luôn đúng: khoa học, máy móc"],
            ["1", "V / V-s", "will + V", "Có thể xảy ra trong tương lai"],
            ["2", "V2", "would + V", "Tưởng tượng, trái với hiện tại"],
          ],
        },
        examples: [
          { en: "If you heat ice, it melts.", vi: "Nếu bạn làm nóng nước đá, nó tan.", note: "Loại 0: luôn đúng" },
          { en: "If it rains, we will stay home.", vi: "Nếu trời mưa, chúng tôi sẽ ở nhà.", note: "Loại 1: có thể xảy ra" },
          { en: "If I had a car, I would drive to work.", vi: "Nếu có xe, tôi sẽ lái xe đi làm.", note: "Loại 2: thật ra tôi không có xe" },
        ],
      },
      {
        id: "dau-hieu",
        heading: "2. Cách làm",
        bullets: [
          "Vế kia có will → chỗ trống sau if dùng hiện tại đơn.",
          "Vế kia có would → chỗ trống sau if dùng V2.",
          "Vế if là V2 → chỗ trống ở vế kết quả là would + V.",
          "Vế if là hiện tại đơn: sự thật khoa học → loại 0; chuyện sắp tới → will.",
        ],
        tadvTip: "Loại 2 với be: hay dùng were cho mọi chủ ngữ. If I were you, I would wait.",
      },
    ],
    commonMistakes: [
      { wrong: "If it will rain, we will stay home.", right: "If it rains, we will stay home.", why: "Ngay sau if không dùng will." },
      { wrong: "If I had time, I will help you.", right: "If I had time, I would help you.", why: "had là V2 → vế kia phải là would." },
    ],
    practiceQuestions: [
      qIf(1, "If she ___ the early train, she will arrive before noon.", ["will catch", "catches", "caught", "catch"], "B", "Vế kia có will → hiện tại đơn, she → catches."),
      qIf(2, "If I ___ more money, I would travel around the world.", ["had", "have", "will have", "would have"], "A", "Vế kia có would → V2: had."),
      qIf(3, "Plants ___ if they don't get any water.", ["died", "would die", "dying", "die"], "D", "Sự thật luôn đúng → loại 0, cả hai vế hiện tại đơn: die."),
      qIf(4, "If you don't hurry, you ___ the start of the film.", ["missed", "would miss", "will miss", "missing"], "C", "Vế if ở hiện tại, chuyện sắp xảy ra → will miss."),
      qIf(5, "If we lived near the park, we ___ there every day.", ["would run", "will run", "run", "ran"], "A", "lived là V2 → would run. Thật ra chúng tôi không sống gần công viên."),
      qIf(6, "If I ___ you, I would talk to the teacher.", ["am", "be", "were", "will be"], "C", "Vế kia có would → loại 2. If I were you = nếu tôi là bạn."),
    ],
  },
  {
    id: "tinh-tu-gioi-tu",
    groupId: "grammar",
    title: "Tính từ + giới từ: good at, afraid of",
    shortTitle: "Tính từ + giới từ",
    subtitle: "Học cả cụm như một từ, không dịch từng chữ.",
    readMinutes: 8,
    targetParts: [3],
    curatedNote: "Đề mẫu không có câu nào dạng này, nhưng đây là điểm ngữ pháp cơ bản nên học. Chỉ cần thuộc cụm là làm được ngay.",
    beginnerGuide:
      "Mỗi tính từ thường đi với một giới từ cố định. Tiếng Việt nói “giỏi toán”, tiếng Anh nói “good at maths”. Không có quy tắc để suy ra, nên hãy học theo nhóm cùng giới từ và đọc to cả cụm.",
    sections: [
      {
        id: "bang-cum",
        heading: "1. Các cụm cần thuộc",
        table: {
          headers: ["Giới từ", "Đi sau các tính từ", "Nghĩa"],
          rows: [
            ["of", "afraid, proud, tired, capable, typical, envious", "sợ, tự hào, chán, có khả năng, đặc trưng, ghen tị"],
            ["to", "similar, related, addicted, engaged, rude", "giống, liên quan, nghiện, đính hôn, thô lỗ"],
            ["with", "angry, bored, patient, crowded, fed up", "giận ai, chán, kiên nhẫn, đông, chán ngấy"],
            ["for", "famous, responsible, late", "nổi tiếng, chịu trách nhiệm, trễ"],
            ["from", "different, absent", "khác, vắng mặt"],
            ["about", "anxious, worried, disappointed", "lo, lo lắng, thất vọng"],
            ["at", "good, excellent, bad", "giỏi, xuất sắc, kém"],
            ["in / on / by", "interested in, keen on, impressed by", "quan tâm, thích, ấn tượng"],
          ],
        },
      },
      {
        id: "sau-gioi-tu",
        heading: "2. Sau giới từ là gì?",
        formulas: ["Tính từ + giới từ + danh từ     →  She is afraid of dogs.", "Tính từ + giới từ + V-ing     →  I'm tired of waiting."],
        examples: [
          { en: "My son is good at drawing.", vi: "Con trai tôi vẽ giỏi.", note: "at + V-ing" },
          { en: "This town is famous for its beaches.", vi: "Thị trấn này nổi tiếng nhờ bãi biển.", note: "famous for" },
          { en: "Her bag is different from mine.", vi: "Túi của cô ấy khác túi của tôi.", note: "different from" },
        ],
      },
      {
        id: "cach-hoc",
        heading: "3. Hai cặp hay nhầm",
        bullets: [
          "angry with + NGƯỜI, angry about + VIỆC: angry with me, angry about the noise.",
          "tired of = chán làm mãi một việc. tired from = mệt vì làm việc đó.",
        ],
        tadvTip: "Mỗi ngày học 2 dòng trong bảng. Đọc cả cụm: afraid of, proud of, tired of.",
      },
    ],
    commonMistakes: [
      { wrong: "She is good in English.", right: "She is good at English.", why: "good luôn đi với at khi nói về khả năng." },
      { wrong: "I'm interested about music.", right: "I'm interested in music.", why: "interested đi với in." },
      { wrong: "He is afraid of fly.", right: "He is afraid of flying.", why: "Sau giới từ, động từ thêm -ing." },
    ],
    practiceQuestions: [
      qAdjPrep(1, "My brother is really good ___ chess.", ["in", "on", "at", "with"], "C", "good at + môn, việc = giỏi về."),
      qAdjPrep(2, "Are you interested ___ joining our music club?", ["in", "at", "about", "of"], "A", "interested in + V-ing = quan tâm, muốn."),
      qAdjPrep(3, "Hoi An is famous ___ its old yellow houses.", ["of", "for", "by", "with"], "B", "famous for = nổi tiếng nhờ."),
      qAdjPrep(4, "Little Minh is afraid ___ the dark.", ["from", "with", "about", "of"], "D", "afraid of = sợ."),
      qAdjPrep(5, "Your answer is different ___ the one in the book.", ["from", "of", "with", "at"], "A", "different from = khác với."),
      qAdjPrep(6, "I'm tired ___ eating the same thing every day.", ["to", "of", "for", "in"], "B", "tired of + V-ing = chán làm mãi một việc."),
      qAdjPrep(7, "The nurse was very patient ___ the crying baby.", ["to", "about", "for", "with"], "D", "patient with + người = kiên nhẫn với ai."),
      qAdjPrep(8, "Who is responsible ___ locking the doors at night?", ["of", "to", "for", "with"], "C", "responsible for = chịu trách nhiệm về."),
    ],
  },
  {
    id: "so-sanh",
    groupId: "grammar",
    title: "So sánh hơn và so sánh nhất",
    shortTitle: "So sánh hơn, so sánh nhất",
    subtitle: "Hai thứ: -er / more. Từ ba thứ: the -est / the most.",
    readMinutes: 6,
    targetParts: [3],
    curatedNote: "So sánh hơn hay ra hơn, dấu hiệu là chữ than. So sánh nhất có the ở phía trước.",
    beginnerGuide:
      "Tiếng Việt nói “nhẹ hơn”. Tiếng Anh thêm -er vào từ ngắn (lighter) hoặc đặt more trước từ dài (more expensive). Chữ than nghĩa là “hơn so với”.",
    sampleQuestions: [13],
    sections: [
      {
        id: "cong-thuc",
        heading: "1. So sánh hơn",
        table: {
          headers: ["Tính từ", "Cách đổi", "Ví dụ"],
          rows: [
            ["Ngắn (1 âm tiết)", "+ er", "fast → faster, cheap → cheaper"],
            ["Đuôi e", "+ r", "large → larger"],
            ["Ngắn: phụ âm – nguyên âm – phụ âm", "gấp đôi chữ cuối + er", "big → bigger, hot → hotter"],
            ["Đuôi y", "y → ier", "easy → easier"],
            ["Dài (2 âm tiết trở lên)", "more + từ", "more modern, more comfortable"],
            ["Đặc biệt", "đổi hẳn", "good → better, bad → worse, far → further"],
          ],
        },
        examples: [
          { en: "This room is bigger than mine.", vi: "Phòng này rộng hơn phòng tôi.", note: "big → bigger" },
          { en: "Trains are much safer than motorbikes.", vi: "Tàu hỏa an toàn hơn xe máy nhiều.", note: "much = hơn NHIỀU, vẫn giữ -er" },
          { en: "The second test was more difficult than the first.", vi: "Bài kiểm tra thứ hai khó hơn bài đầu.", note: "difficult dài → more" },
        ],
        tadvTip: "Có than thì gạch ngay đáp án …-est hoặc most.",
      },
      {
        id: "so-sanh-nhat",
        heading: "2. So sánh nhất",
        table: {
          headers: ["Tính từ", "Cách đổi", "Ví dụ"],
          rows: [
            ["Ngắn", "the + từ + est", "the fastest, the biggest, the easiest"],
            ["Dài", "the most + từ", "the most expensive"],
            ["Đặc biệt", "đổi hẳn", "good → the best, bad → the worst"],
          ],
        },
        examples: [
          { en: "Nam is the tallest boy in my class.", vi: "Nam là bạn nam cao nhất lớp tôi.", note: "in my class → cao NHẤT" },
          { en: "It's the best meal I have ever had.", vi: "Đó là bữa ăn ngon nhất tôi từng ăn.", note: "ever → the best" },
        ],
        tadvTip: "Dấu hiệu: in the class, in the world, of all, … I have ever. Sau my, your, his thì không cần the: my best friend.",
      },
    ],
    commonMistakes: [
      { wrong: "This bag is more cheaper.", right: "This bag is cheaper.", why: "Đã có -er thì không thêm more." },
      { wrong: "My bike is cheap than yours.", right: "My bike is cheaper than yours.", why: "Có than thì tính từ phải đổi dạng." },
    ],
    practiceQuestions: [
      qCompare(1, "The blue shoes are ___ than the white ones.", ["cheap", "cheapest", "cheaper", "more cheap"], "C", "Có than, cheap là từ ngắn → cheaper."),
      qCompare(2, "This chair is much ___ than that one.", ["more comfortable", "comfortable", "most comfortable", "comfortabler"], "A", "comfortable là từ dài → more comfortable."),
      qCompare(3, "Today is ___ than yesterday.", ["hot", "more hot", "the hottest", "hotter"], "D", "hot: gấp đôi t rồi thêm -er → hotter."),
      qCompare(4, "My English is ___ than it was last year.", ["good", "better", "best", "more good"], "B", "good đổi hẳn thành better."),
      qCompare(5, "Going by bus is much ___ than taking a taxi.", ["more slow", "slowest", "slow", "slower"], "D", "slow là từ ngắn → slower. much chỉ nhấn mạnh."),
      qCompare(6, "The new exam is ___ than the old one.", ["easier", "more easier", "easy", "easiest"], "A", "easy: y → ier: easier. more easier thừa more."),
      qCompare(7, "This is ___ building in our city.", ["taller", "tall", "the tallest", "more tall"], "C", "in our city, không có than → cao nhất: the tallest."),
      qCompare(8, "That was ___ film I have ever seen.", ["the most boring", "more boring", "most boring", "the boringest"], "A", "I have ever seen → nhất. boring là từ dài → the most boring. most boring thiếu the."),
    ],
  },
  {
    id: "cau-bi-dong",
    groupId: "grammar",
    title: "Câu bị động: be + V3",
    shortTitle: "Câu bị động",
    subtitle: "Vật được làm, không tự làm.",
    readMinutes: 6,
    targetParts: [3],
    curatedNote: "Đề hay cho chủ ngữ là một công trình, bài hát hoặc địa điểm, kèm chữ by.",
    beginnerGuide:
      "Cây cầu không tự xây. Nó ĐƯỢC xây. Khi chủ ngữ là thứ nhận hành động, tiếng Anh dùng be (is, are, was, were) cộng V3.",
    sampleQuestions: [20],
    sections: [
      {
        id: "cong-thuc",
        heading: "1. Công thức",
        table: {
          headers: ["Khi nào", "Một vật (it)", "Nhiều vật (they)"],
          rows: [
            ["Hiện tại: every year, usually", "is + V3", "are + V3"],
            ["Quá khứ: yesterday, ago, in 1990", "was + V3", "were + V3"],
          ],
        },
        examples: [
          { en: "This cake was made by my aunt.", vi: "Chiếc bánh này do dì tôi làm.", note: "Một cái bánh, đã xong → was made" },
          { en: "These cars are made in Japan.", vi: "Những chiếc xe này được sản xuất ở Nhật.", note: "Nhiều xe, sự thật hiện tại → are made" },
          { en: "The school was built in 1995.", vi: "Ngôi trường được xây năm 1995.", note: "in 1995 → was built" },
        ],
      },
      {
        id: "cach-lam",
        heading: "2. Làm bài trong 3 câu hỏi",
        bullets: [
          "Chủ ngữ có tự làm việc đó được không? Không → bị động, cần be + V3.",
          "Hiện tại hay quá khứ? Nhìn từ chỉ thời gian.",
          "Một hay nhiều? Một → is / was. Nhiều → are / were.",
        ],
        tadvTip: "Đáp án chỉ có V2 (built, wrote) mà không có be là câu chủ động. Gạch đi nếu chủ ngữ là vật.",
      },
    ],
    commonMistakes: [
      { wrong: "The house built in 2001.", right: "The house was built in 2001.", why: "Ngôi nhà không tự xây → thiếu was." },
      { wrong: "The songs was written by Lan.", right: "The songs were written by Lan.", why: "The songs là số nhiều → were." },
    ],
    practiceQuestions: [
      qPassive(1, "This photo ___ by my grandfather in 1980.", ["took", "was taken", "takes", "is taking"], "B", "Bức ảnh ĐƯỢC chụp, năm 1980 → was taken."),
      qPassive(2, "Rice ___ in many Asian countries.", ["grows by", "is growing", "grew", "is grown"], "D", "Lúa được trồng, sự thật hiện tại → is grown."),
      qPassive(3, "The broken windows ___ yesterday afternoon.", ["were repaired", "was repaired", "repaired", "are repaired"], "A", "Nhiều cửa sổ + yesterday → were repaired."),
      qPassive(4, "English ___ in this hotel.", ["speaks", "spoke", "is spoken", "speaking"], "C", "Tiếng Anh ĐƯỢC nói → is spoken."),
      qPassive(5, "The letters ___ by a young postman every morning.", ["bring", "are brought", "were bringing", "is brought"], "B", "The letters số nhiều + every morning → are brought."),
      qPassive(6, "My phone ___ on the bus last week.", ["stole", "is stolen", "steals", "was stolen"], "D", "Điện thoại BỊ lấy trộm + last week → was stolen."),
    ],
  },
  {
    id: "cau-tuong-thuat",
    groupId: "grammar",
    title: "Câu tường thuật: said that … would",
    shortTitle: "Câu tường thuật",
    subtitle: "Kể lại lời người khác thì lùi một thì.",
    readMinutes: 6,
    targetParts: [3],
    curatedNote: "Dạng ra nhiều nhất là will đổi thành would. Nhớ riêng điểm này là làm được phần lớn câu.",
    beginnerGuide:
      "Khi kể lại lời ai đó bằng said, told me hoặc announced, động từ lùi về quá khứ một bước. Bạn ấy nói “I will come” → She said she would come.",
    sampleQuestions: [21],
    sections: [
      {
        id: "lui-mot-buoc",
        heading: "1. Lùi một bước",
        table: {
          headers: ["Lời nói gốc", "Khi kể lại"],
          rows: [
            ["will", "would"],
            ["am / is / are", "was / were"],
            ["V / V-s", "V2"],
            ["V2 hoặc have + V3", "had + V3"],
            ["can", "could"],
          ],
        },
        examples: [
          { en: "He said that he would be late.", vi: "Anh ấy nói anh ấy sẽ đến muộn.", note: "I will be late → would be late" },
          { en: "She told me she was tired.", vi: "Cô ấy bảo tôi là cô ấy mệt.", note: "I am tired → was tired" },
        ],
      },
      {
        id: "dau-hieu",
        heading: "2. Dấu hiệu trong đề",
        bullets: [
          "Có said, told, announced, explained, mentioned + that.",
          "the next day, the following week → việc chưa xảy ra lúc nói → would.",
          "before … → việc đã xong trước đó → had + V3.",
        ],
        tadvTip: "say không đi thẳng với người: She said that… nhưng She told ME that…",
      },
    ],
    commonMistakes: [
      { wrong: "He said that he will call me.", right: "He said that he would call me.", why: "said là quá khứ → will lùi thành would." },
      { wrong: "She said me she was busy.", right: "She told me she was busy.", why: "Có người nghe (me) thì dùng told." },
    ],
    practiceQuestions: [
      qReported(1, "Nam said that he ___ me the next day.", ["will help", "helps", "would help", "has helped"], "C", "said + the next day → will thành would."),
      qReported(2, "The teacher told us that the test ___ easy.", ["was", "is being", "be", "will"], "A", "told là quá khứ → is lùi thành was."),
      qReported(3, "She said she ___ swim very well.", ["can", "could", "cans", "will can"], "B", "can lùi thành could."),
      qReported(4, "Mr Binh announced that the shop ___ the following week.", ["closes", "will close", "has closed", "would close"], "D", "announced + the following week → would close."),
      qReported(5, "My friend told me that she ___ her phone the day before.", ["loses", "had lost", "will lose", "has lost"], "B", "Việc mất xảy ra trước lúc kể (the day before) → had lost."),
      qReported(6, "He ___ me that he was hungry.", ["told", "said", "spoke", "talked"], "A", "Có người nghe đứng ngay sau (me) → told."),
    ],
  },
  {
    id: "used-to",
    groupId: "grammar",
    title: "used to: trước đây từng, giờ không còn",
    shortTitle: "used to",
    subtitle: "Một thói quen cũ đã thay đổi.",
    readMinutes: 5,
    targetParts: [3],
    curatedNote: "Đáp án nhiễu thường là is used to, was used to, use to.",
    beginnerGuide:
      "used to + V nói về việc trước đây thường làm, bây giờ không làm nữa. Ví dụ: ngày xưa ông tôi hút thuốc, giờ đã bỏ.",
    sampleQuestions: [24],
    sections: [
      {
        id: "cong-thuc",
        heading: "1. Công thức",
        formulas: [
          "S + used to + V     (mọi chủ ngữ đều giống nhau)",
          "S + didn't use to + V     Did + S + use to + V?",
        ],
        examples: [
          { en: "I used to live in Vinh.", vi: "Trước đây tôi sống ở Vinh.", note: "Giờ không sống ở đó nữa" },
          { en: "She used to have long hair.", vi: "Trước đây cô ấy để tóc dài.", note: "Giờ tóc ngắn" },
          { en: "Did you use to play the piano?", vi: "Trước đây bạn có chơi piano không?", note: "Có Did → use to, không có d" },
        ],
      },
      {
        id: "dung-nham",
        heading: "2. Đừng nhầm với be used to",
        table: {
          headers: ["Cụm", "Nghĩa", "Sau nó"],
          rows: [
            ["used to", "trước đây từng", "V: used to work"],
            ["be used to", "quen với", "V-ing: is used to working"],
          ],
        },
        tadvTip: "Nhìn từ sau chỗ trống: là V gốc (live, smoke, play) thì chọn used to.",
      },
      {
        id: "dau-hieu",
        heading: "3. Dấu hiệu trong đề",
        bullets: [
          "but now, but he quit, any more → chuyện cũ đã thay đổi.",
          "When I was a child, When he was younger → thói quen ngày xưa.",
        ],
      },
    ],
    commonMistakes: [
      { wrong: "He uses to play tennis.", right: "He used to play tennis.", why: "Không có dạng uses to." },
      { wrong: "I am used to live here.", right: "I used to live here.", why: "Sau chỗ trống là live (V gốc) và nói chuyện cũ → used to." },
    ],
    practiceQuestions: [
      qUsedTo(1, "My mum ___ work in a hospital, but now she stays at home.", ["uses to", "used to", "is used to", "use to"], "B", "Trước làm, giờ không → used to + work."),
      qUsedTo(2, "When we were children, we ___ swim in this river.", ["are used to", "were used to", "use to", "used to"], "D", "Thói quen ngày xưa → used to + swim."),
      qUsedTo(3, "There ___ be a cinema here, but it closed years ago.", ["used to", "use to", "uses to", "was used to"], "A", "Trước có rạp phim, giờ đã đóng → used to be."),
      qUsedTo(4, "Did your father ___ smoke?", ["used to", "uses to", "use to", "using to"], "C", "Đã có Did → use to (bỏ d)."),
      qUsedTo(5, "Tuan used to ___ very shy.", ["being", "be", "was", "is"], "B", "used to + V gốc: be."),
      qUsedTo(6, "I ___ like coffee, but I drink it every day now.", ["am not used to", "didn't used to", "don't use to", "didn't use to"], "D", "Câu có “không” ở quá khứ: didn't use to. Có didn't thì bỏ d."),
    ],
  },
  {
    id: "luong-tu",
    groupId: "grammar",
    title: "many, much, a few, a little và someone, anyone, nobody",
    shortTitle: "many / much, someone / anyone",
    subtitle: "Đếm được hay không? Câu có “không” hay không?",
    readMinutes: 8,
    targetParts: [3],
    curatedNote: "Hai điểm nhỏ nhưng hay gặp. Chỉ cần nhìn danh từ và nhìn chữ not.",
    beginnerGuide:
      "Quả táo đếm được: một quả, hai quả → many. Sữa không đếm được: không ai nói “hai sữa” → much. Với someone, anyone: câu bình thường dùng some-, câu hỏi và câu có not dùng any-.",
    sampleQuestions: [15, 25],
    sections: [
      {
        id: "dem",
        heading: "1. Đếm được và không đếm được",
        table: {
          headers: ["", "Đếm được số nhiều", "Không đếm được"],
          rows: [
            ["Ví dụ", "students, apples, seats", "milk, sugar, butter, time, money"],
            ["nhiều (câu hỏi, câu có not)", "many", "much"],
            ["nhiều (câu khẳng định)", "a lot of", "a lot of"],
            ["một ít, vài (câu khẳng định)", "some", "some"],
            ["nào (câu hỏi, câu có not)", "any", "any"],
            ["một ít, vẫn còn", "a few", "a little"],
            ["rất ít, gần như không", "few", "little"],
          ],
        },
        examples: [
          { en: "How many eggs do we need?", vi: "Ta cần bao nhiêu quả trứng?", note: "eggs đếm được → many" },
          { en: "There is a little water in the bottle.", vi: "Trong chai còn một ít nước.", note: "water không đếm được → a little" },
        ],
        tadvTip: "Danh từ có -s sau chỗ trống → many hoặc a few. There IS + chỗ trống → thường là a little.",
      },
      {
        id: "some-any-no",
        heading: "2. some-, any-, no-, every-",
        table: {
          headers: ["Nhóm", "Dùng trong", "Người", "Vật", "Nơi"],
          rows: [
            ["some-", "câu khẳng định", "someone", "something", "somewhere"],
            ["any-", "câu hỏi, câu có not", "anyone", "anything", "anywhere"],
            ["no-", "nghĩa “không”, câu KHÔNG có not", "nobody", "nothing", "nowhere"],
            ["every-", "tất cả", "everyone", "everything", "everywhere"],
          ],
        },
        examples: [
          { en: "Someone is calling your name.", vi: "Có ai đó đang gọi tên bạn.", note: "Câu khẳng định → someone" },
          { en: "Nobody knew the answer.", vi: "Không ai biết câu trả lời.", note: "Không có not → Nobody" },
        ],
      },
      {
        id: "dau-hieu",
        heading: "3. Cách làm",
        bullets: [
          "Tìm chữ not (isn't, couldn't, haven't). Có not → any-.",
          "Câu mang nghĩa “không” nhưng không có chữ not → no-.",
          "-one và -body giống nhau: someone = somebody.",
        ],
      },
    ],
    commonMistakes: [
      { wrong: "How much books do you have?", right: "How many books do you have?", why: "books đếm được → many." },
      { wrong: "I didn't see nobody.", right: "I didn't see anybody.", why: "Đã có didn't thì dùng any-, không phủ định hai lần." },
    ],
    practiceQuestions: [
      qQuantity(1, "How ___ people came to your party?", ["much", "a little", "many", "little"], "C", "people đếm được (số nhiều) → many."),
      qQuantity(2, "There is only ___ rice left. Let's buy some more.", ["a little", "a few", "many", "few"], "A", "rice không đếm được → a little."),
      qQuantity(3, "I have ___ friends in Hanoi, so I'm not lonely.", ["a little", "much", "little", "a few"], "D", "friends đếm được, vẫn có một vài → a few."),
      qQuantity(4, "I didn't meet ___ I knew at the party.", ["someone", "anyone", "no one", "everywhere"], "B", "Có didn't → anyone."),
      qQuantity(5, "I rang the bell, but ___ opened the door.", ["anybody", "somebody", "nobody", "anywhere"], "C", "Không có chữ not, nghĩa là “không ai mở cửa” → nobody."),
      qQuantity(6, "There is ___ waiting for you outside.", ["someone", "anyone", "anywhere", "nowhere"], "A", "Câu khẳng định, có một người → someone."),
      qQuantity(7, "We don't have ___ milk. Can you buy a bottle?", ["some", "a few", "many", "any"], "D", "Có don't → any. many và a few chỉ đi với danh từ đếm được."),
    ],
  },
  {
    id: "gioi-tu-noi-chon",
    groupId: "grammar",
    title: "Giới từ nơi chốn: between, opposite, above",
    shortTitle: "Giới từ nơi chốn",
    subtitle: "Vật này ở đâu so với vật kia?",
    readMinutes: 6,
    targetParts: [1, 3],
    curatedNote: "Có ích cho cả Part 1 (hỏi đồ vật ở đâu) và Part 3.",
    beginnerGuide:
      "Hãy hình dung bức tranh trong đầu rồi chọn từ. Quyển sách nằm trên mặt bàn là on. Đồng hồ treo phía trên lò sưởi, không chạm vào, là above.",
    sampleQuestions: [23],
    sections: [
      {
        id: "bang",
        heading: "1. Bảng cần nhớ",
        table: {
          headers: ["Từ", "Nghĩa", "Hình dung"],
          rows: [
            ["on", "trên, chạm vào", "cốc trên bàn"],
            ["in / inside", "bên trong", "sữa trong tủ lạnh"],
            ["under", "bên dưới", "mèo dưới gầm giường"],
            ["above", "phía trên, không chạm", "đèn phía trên bàn"],
            ["between A and B", "ở giữa hai thứ", "nhà giữa trường và chợ"],
            ["next to", "ngay bên cạnh", "ngồi cạnh nhau"],
            ["opposite", "đối diện", "bên kia đường"],
            ["through", "xuyên qua", "tàu chạy qua đường hầm"],
          ],
        },
        examples: [
          { en: "The bank is opposite the school.", vi: "Ngân hàng đối diện trường học.", note: "opposite, không có of hay to" },
          { en: "Your shoes are under the bed.", vi: "Giày của bạn ở dưới gầm giường.", note: "under" },
          { en: "She sat between Hoa and me.", vi: "Cô ấy ngồi giữa Hoa và tôi.", note: "có and → between" },
        ],
        tadvTip: "near không đi với to (near the bank). next bắt buộc có to (next to the bank).",
      },
    ],
    commonMistakes: [
      { wrong: "The café is near to the park.", right: "The café is near the park.", why: "Trong đề, near đi thẳng với danh từ." },
      { wrong: "He lives opposite of the market.", right: "He lives opposite the market.", why: "opposite không cần of." },
    ],
    practiceQuestions: [
      qPlace(1, "My house is ___ the library and the post office.", ["opposite", "next", "above", "between"], "D", "Có A and B → between."),
      qPlace(2, "The dog is sleeping ___ the table, out of the sun.", ["under", "through", "between", "above"], "A", "Tránh nắng dưới gầm bàn → under."),
      qPlace(3, "There is a big lamp hanging ___ the dining table.", ["in", "above", "between", "through"], "B", "Đèn treo phía trên, không chạm bàn → above."),
      qPlace(4, "The pharmacy is ___ the supermarket. You only have to cross the road.", ["inside", "under", "opposite", "on"], "C", "Chỉ cần băng qua đường → đối diện: opposite."),
      qPlace(5, "Don't leave your wet towel ___ the bed.", ["on", "between", "through", "opposite"], "A", "Khăn nằm trên mặt giường → on."),
      qPlace(6, "We walked ___ the forest to reach the lake.", ["on", "above", "next to", "through"], "D", "Đi xuyên qua khu rừng → through."),
    ],
  },
]
