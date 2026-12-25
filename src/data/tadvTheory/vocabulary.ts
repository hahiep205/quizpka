import { quizFor, type TadvTheoryTopic } from "./types"

const qPeople = quizFor("nguoi", 4, "Ôn lại bảng từ chỉ người và quan hệ")
const qTravel = quizFor("di-lai", 4, "Ôn lại bảng từ về đi lại")
const qWeather = quizFor("thoi-tiet", 4, "Ôn lại bảng thời tiết và thói quen")
const qPlaces = quizFor("dia-diem", 4, "Ôn lại bảng địa điểm và sự kiện")
const qAdjectives = quizFor("tinh-tu", 4, "Ôn lại bảng tính từ")
const qHealth = quizFor("the-thao", 4, "Ôn lại bảng sức khỏe và thể thao")
const qWork = quizFor("cong-viec", 4, "Ôn lại bảng từ về công việc")

const WORD_HEADERS = ["Từ", "Nghĩa", "Nhớ theo cụm"]

/** Nhóm D: từ vựng Part 4, gom theo chủ đề */
export const TADV_VOCABULARY_TOPICS: TadvTheoryTopic[] = [
  {
    id: "tu-vung-con-nguoi",
    groupId: "vocabulary",
    title: "Người và quan hệ",
    shortTitle: "Người và quan hệ",
    subtitle: "Dân làng, kẻ trộm, bạn bè, đính hôn, kết hôn.",
    readMinutes: 8,
    targetParts: [4],
    curatedNote: "Chủ đề hay gặp nhất Part 4. Nhớ kỹ hai nhóm: từ chỉ kẻ trộm và từ về cưới hỏi.",
    beginnerGuide:
      "Part 4 cho 4 từ khác hẳn nghĩa nhau, nên bạn chỉ cần biết từ đúng thuộc chủ đề nào. Thấy police hay steal thì tìm từ chỉ kẻ trộm. Thấy ring hay ceremony thì tìm từ về cưới hỏi.",
    sampleQuestions: [29, 31, 40],
    sections: [
      {
        id: "nguoi",
        heading: "1. Từ chỉ người",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["resident / villager / islander", "người dân / dân làng / dân đảo", "a local resident"],
            ["guide", "hướng dẫn viên", "a tour guide"],
            ["porter", "người khuân hành lý", "a hotel porter"],
            ["climber", "người leo núi", "an experienced climber"],
            ["thief", "kẻ trộm nói chung", "catch a thief"],
            ["robber", "kẻ cướp", "a bank robber"],
            ["burglar", "kẻ đột nhập nhà để trộm", "a burglar broke in"],
            ["intruder", "kẻ xâm nhập", "see an intruder"],
          ],
        },
        tadvTip: "Bốn từ cuối khác nhau một chút, nhưng đề chỉ cho một từ nên không phải phân biệt kỹ.",
      },
      {
        id: "tinh-ban",
        heading: "2. Bạn bè",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["get to know", "làm quen, hiểu thêm về ai", "get to know her better"],
            ["get on (well)", "hòa hợp", "get on well with my sister"],
            ["hang out", "đi chơi cùng", "hang out with friends"],
            ["keep in touch", "giữ liên lạc", "keep in touch by email"],
            ["lose touch", "mất liên lạc", "lose touch with old friends"],
            ["fall out", "cãi nhau, giận nhau", "fall out with a friend"],
          ],
        },
      },
      {
        id: "tinh-yeu",
        heading: "3. Tình yêu và cưới hỏi",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["have a crush on", "thầm thích", "have a crush on a classmate"],
            ["propose to", "cầu hôn", "propose to his girlfriend"],
            ["engaged / engagement", "đã đính hôn / lễ đính hôn", "get engaged to Tom"],
            ["get married / wedding", "kết hôn / đám cưới", "a wedding invitation"],
            ["break up", "chia tay", "break up after an argument"],
            ["have an affair", "ngoại tình", "have an affair with someone"],
          ],
        },
      },
    ],
    commonMistakes: [
      { wrong: "She is engaged with Tom.", right: "She is engaged to Tom.", why: "engaged đi với to." },
      { wrong: "I fell out with him = tôi bị ngã cùng anh ấy", right: "I fell out with him = tôi giận nhau với anh ấy", why: "fall out là một cụm riêng, không liên quan tới ngã." },
    ],
    practiceQuestions: [
      qPeople(1, "The ___ took the money and ran out of the shop.", ["guide", "robber", "porter", "wedding"], "B", "Từ gợi ý: took the money and ran → robber (kẻ cướp). guide = hướng dẫn viên, porter = người khuân đồ, wedding = đám cưới."),
      qPeople(2, "Our tour ___ told us many stories about the old city.", ["thief", "engagement", "climate", "guide"], "D", "tour + người kể chuyện → guide. climate = khí hậu."),
      qPeople(3, "He gave her a ring and asked her to marry him. Now they are ___.", ["engaged", "crowded", "polluted", "frozen"], "A", "ring + marry → engaged (đã đính hôn). crowded = đông, polluted = ô nhiễm, frozen = đóng băng."),
      qPeople(4, "I moved to another city, but I ___ with my old classmates by phone.", ["break up", "fall out", "keep in touch", "propose"], "C", "Chuyển nhà nhưng vẫn gọi điện → keep in touch (giữ liên lạc)."),
      qPeople(5, "Mai and Thu ___ last week, and now they don't talk to each other.", ["got on", "fell out", "hung out", "got to know"], "B", "Không nói chuyện nữa → fell out (giận nhau). got on = hòa hợp, ngược nghĩa."),
      qPeople(6, "We got two hundred guests at our ___.", ["burglar", "passport", "shoulder", "wedding"], "D", "guests (khách mời) → wedding (đám cưới). shoulder = vai."),
    ],
  },
  {
    id: "tu-vung-di-lai",
    groupId: "vocabulary",
    title: "Đi lại, chuyến đi và tai nạn",
    shortTitle: "Đi lại, trải nghiệm, tai nạn",
    subtitle: "Sân bay, đường hầm, chuyến phiêu lưu, va chạm.",
    readMinutes: 8,
    targetParts: [4],
    curatedNote: "Bốn cảnh hay gặp: ở sân bay, một chuyến đi đáng nhớ, một công trình để đi qua, và xe va chạm.",
    beginnerGuide:
      "Hãy nhớ từ theo cảnh. Đến sân bay: check-in counter, boarding pass, gate, rồi lên máy bay đi dọc aisle. Học theo thứ tự này dễ nhớ hơn học từng từ rời.",
    sampleQuestions: [28, 32, 34, 35],
    sections: [
      {
        id: "san-bay",
        heading: "1. Ở sân bay và trên xe",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["counter", "quầy", "the check-in counter"],
            ["boarding pass", "thẻ lên máy bay", "show your boarding pass"],
            ["gate", "cổng ra máy bay", "go to gate 5"],
            ["aisle", "lối đi giữa các hàng ghế", "walk down the aisle"],
            ["fare", "tiền vé xe, tàu", "the bus fare"],
            ["luggage", "hành lý", "heavy luggage"],
            ["come to a stop", "dừng hẳn", "The bus came to a stop."],
          ],
        },
      },
      {
        id: "chuyen-di",
        heading: "2. Chuyến đi",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["adventure", "chuyến phiêu lưu", "an exciting adventure"],
            ["experience", "trải nghiệm", "an unforgettable experience"],
            ["excursion", "chuyến đi chơi ngắn", "a school excursion"],
            ["expedition", "chuyến thám hiểm", "a jungle expedition"],
            ["voyage", "chuyến đi biển dài", "a long sea voyage"],
          ],
        },
        tadvTip: "Đừng nhầm experience (trải nghiệm) với experiment (thí nghiệm).",
      },
      {
        id: "cong-trinh",
        heading: "3. Đường đi và công trình",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["tunnel", "đường hầm", "through a tunnel"],
            ["bridge", "cây cầu", "a bridge over the river"],
            ["canal / channel", "kênh đào / luồng nước", "ships in the canal"],
            ["passage", "lối đi, đường thông", "a secret passage"],
            ["trench", "rãnh, mương sâu", "dig a trench"],
          ],
        },
      },
      {
        id: "tai-nan",
        heading: "4. Tai nạn trên đường",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["collide (động từ)", "va vào nhau", "two cars collided"],
            ["crash (danh từ, động từ)", "vụ đâm xe, đâm", "a car crash"],
            ["skid", "trượt bánh", "skid on a wet road"],
            ["pile-up", "vụ đâm xe liên hoàn", "a motorway pile-up"],
            ["obstacle", "vật cản", "an obstacle on the road"],
          ],
        },
      },
    ],
    commonMistakes: [
      { wrong: "Walk down the gate to your seat.", right: "Walk down the aisle to your seat.", why: "gate ở sân bay, aisle ở trong máy bay." },
      { wrong: "The trip was a great experiment.", right: "The trip was a great experience.", why: "experiment là thí nghiệm." },
    ],
    practiceQuestions: [
      qTravel(1, "You need a ___ pass to get on the plane.", ["cooking", "boarding", "wedding", "racing"], "B", "Lên máy bay cần boarding pass (thẻ lên máy bay)."),
      qTravel(2, "The bus ___ has gone up, so I cycle to school now.", ["aisle", "tunnel", "fare", "voyage"], "C", "has gone up (tăng) → tiền vé: fare. aisle = lối đi, voyage = chuyến đi biển."),
      qTravel(3, "It was dark inside the ___, and we could hear the train coming.", ["tunnel", "festival", "luggage", "recipe"], "A", "Tối bên trong + train → tunnel (đường hầm). recipe = công thức nấu ăn."),
      qTravel(4, "Be careful, or the two bikes will ___!", ["obstacle", "aisle", "climate", "collide"], "D", "Sau will cần động từ, hai xe → collide (va vào nhau). obstacle là danh từ."),
      qTravel(5, "Sleeping in the desert was an ___ I will never forget.", ["experiment", "ingredient", "experience", "obstacle"], "C", "never forget → experience (trải nghiệm). experiment = thí nghiệm, ingredient = nguyên liệu."),
      qTravel(6, "They are building a ___ so people can cross the river.", ["bridge", "ceiling", "fare", "blanket"], "A", "cross the river (qua sông) → bridge (cây cầu). ceiling = trần nhà."),
    ],
  },
  {
    id: "tu-vung-thoi-tiet",
    groupId: "vocabulary",
    title: "Thời tiết và thói quen hằng ngày",
    shortTitle: "Thời tiết, thói quen",
    subtitle: "humid, drizzle, have a nap, run errands.",
    readMinutes: 8,
    targetParts: [1, 4],
    curatedNote: "Part 1 cũng có câu hỏi về thời tiết, nên học một lần dùng được hai Part.",
    beginnerGuide:
      "Phần thói quen dùng các CỤM TỪ, không phải từ đơn. Đừng dịch từng chữ: run errands không phải “chạy”, mà là “đi làm mấy việc lặt vặt”.",
    sections: [
      {
        id: "tinh-tu",
        heading: "1. Thời tiết: tính từ (It is …)",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["sunny / cloudy / rainy / windy", "nắng / nhiều mây / mưa / gió", "a cloudy day"],
            ["wet / dry", "ẩm ướt / khô", "dry weather"],
            ["humid", "nóng ẩm, oi", "hot and humid"],
            ["freezing", "lạnh cóng", "It's freezing outside!"],
          ],
        },
      },
      {
        id: "danh-tu",
        heading: "2. Thời tiết: danh từ (There was …)",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["degree", "độ", "30 degrees"],
            ["drizzle", "mưa phùn", "a bit of drizzle"],
            ["shower", "mưa rào ngắn", "a heavy shower"],
            ["hail", "mưa đá", "balls of hail"],
            ["thunderstorm", "bão có sấm sét", "a loud thunderstorm"],
            ["snowstorm", "bão tuyết", "after the snowstorm"],
          ],
        },
        tadvTip: "Sau It is … cần tính từ (rainy). Sau a / the hoặc some cần danh từ (drizzle).",
      },
      {
        id: "sang-toi",
        heading: "3. Thói quen: ngủ và dậy",
        table: {
          headers: ["Cụm từ", "Nghĩa", "Gợi ý trong câu"],
          rows: [
            ["set my alarm", "đặt báo thức", "for 6:30"],
            ["hit the snooze button", "bấm báo lại để ngủ thêm", "five more minutes"],
            ["sleep in", "ngủ nướng", "until 10 a.m."],
            ["have a nap", "chợp mắt ban ngày", "in the afternoon"],
            ["have an early night", "đi ngủ sớm", "tired"],
            ["stay up late", "thức khuya", "until midnight"],
          ],
        },
      },
      {
        id: "viec-nha",
        heading: "4. Thói quen: việc hằng ngày",
        table: {
          headers: ["Cụm từ", "Nghĩa", "Gợi ý trong câu"],
          rows: [
            ["commute to work", "đi làm hằng ngày", "by bus, by bike"],
            ["run errands", "làm việc lặt vặt bên ngoài", "in town, bank, post office"],
            ["walk the dog", "dắt chó đi dạo", "in the park"],
            ["make my own lunch", "tự nấu bữa trưa", "kitchen, busy mum"],
            ["grab a coffee", "mua nhanh ly cà phê", "do you want one?"],
            ["chill on the sofa", "thư giãn trên ghế", "watch a film"],
            ["have a shave", "cạo râu", "bathroom"],
          ],
        },
      },
    ],
    commonMistakes: [
      { wrong: "Today is rain.", right: "Today is rainy.", why: "Sau is cần tính từ: rainy." },
      { wrong: "have a nap = ngủ cả đêm", right: "have a nap = ngủ ngắn ban ngày", why: "nap là giấc ngủ ngắn, thường buổi trưa hoặc chiều." },
    ],
    practiceQuestions: [
      qWeather(1, "Wear your gloves and a hat. It's ___ outside!", ["humid", "sunny", "freezing", "dry"], "C", "gloves (găng tay) + hat → rất lạnh: freezing. humid = nóng ẩm."),
      qWeather(2, "The ___ broke some car windows. The balls of ice were huge.", ["hail", "drizzle", "cloudy", "degree"], "A", "balls of ice (viên đá) → hail (mưa đá). drizzle là mưa phùn, rất nhẹ."),
      qWeather(3, "It's 38 ___ today. Let's stay inside.", ["showers", "hails", "storms", "degrees"], "D", "Con số nhiệt độ → degrees (độ)."),
      qWeather(4, "Grandpa usually ___ after lunch for half an hour.", ["sets his alarm", "has a nap", "commutes to work", "stays up late"], "B", "after lunch + half an hour → has a nap (chợp mắt)."),
      qWeather(5, "I need to ___: go to the bank, the post office and the market.", ["have a shave", "sleep in", "run errands", "have a nap"], "C", "Ba việc lặt vặt bên ngoài → run errands."),
      qWeather(6, "On Sundays I don't have classes, so I can ___.", ["sleep in", "run errands to work", "set my alarm early", "commute"], "A", "Không phải đi học → sleep in (ngủ nướng). commute = đi làm, đi học hằng ngày."),
    ],
  },
  {
    id: "tu-vung-tinh-tu",
    groupId: "vocabulary",
    title: "Tính từ miêu tả và động từ hành động",
    shortTitle: "Tính từ và động từ",
    subtitle: "Còn trống, tương phản, cổ, vui mừng.",
    readMinutes: 7,
    targetParts: [4],
    curatedNote: "Ba nhóm hay gặp: tả phòng hoặc chỗ trống, tả màu sắc, tả đồ cũ.",
    beginnerGuide:
      "Tính từ đứng trước danh từ (an old photo) hoặc sau be (The room is available). Nhìn danh từ đi cùng: colours thì tìm từ tả màu, room thì tìm từ như “còn trống”.",
    sampleQuestions: [30, 38, 39],
    sections: [
      {
        id: "phong",
        heading: "1. Phòng, chỗ và đồ dùng",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["available", "còn trống, dùng được", "The room is available."],
            ["suitable (for)", "phù hợp", "suitable for children"],
            ["accessible (to)", "vào được, dùng được", "accessible to guests"],
            ["equipped (with)", "được trang bị", "equipped with a projector"],
            ["full", "đầy, kín chỗ", "The bus is full."],
            ["broken", "bị hỏng, bị vỡ", "a broken chair"],
            ["wireless", "không dây", "wireless headphones"],
          ],
        },
      },
      {
        id: "mau-tuoi",
        heading: "2. Màu sắc và tuổi của đồ vật",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["contrasting", "tương phản", "contrasting colours"],
            ["colourful / vivid", "nhiều màu / màu rực rỡ", "vivid shades of red"],
            ["soft / dramatic", "dịu, mềm / gây ấn tượng mạnh", "dramatic lighting"],
            ["ancient", "cổ, rất lâu đời", "an ancient temple"],
            ["vintage / classic", "cổ điển, có giá trị / kiểu kinh điển", "a vintage clock"],
            ["primitive", "nguyên thủy, thô sơ", "primitive tools"],
          ],
        },
      },
      {
        id: "cam-xuc",
        heading: "3. Cảm xúc và tính chất",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["delighted / thrilled", "rất vui mừng", "thrilled to hear the news"],
            ["disgusting", "kinh tởm", "a disgusting smell"],
            ["massive", "khổng lồ", "a massive building"],
            ["formal", "trang trọng", "formal clothes"],
            ["local", "thuộc địa phương", "local food"],
            ["native", "bản xứ", "a native speaker"],
          ],
        },
        tadvTip: "Bốn từ disgusting, formal, native, local rất hay làm đáp án sai. Biết nghĩa là gạch được ngay.",
      },
      {
        id: "dong-tu-hanh-dong",
        heading: "4. Động từ chỉ hành động",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["overhear", "tình cờ nghe thấy", "overhear a conversation"],
            ["borrow / lend", "mượn / cho mượn", "borrow a pen, lend me a pen"],
            ["repair", "sửa chữa", "repair a bike"],
            ["hide", "trốn, giấu", "hide under the bed"],
            ["spill", "làm đổ", "spill coffee"],
            ["throw away", "vứt đi", "throw away old shoes"],
          ],
        },
        tadvTip: "Sau to, can, will, might là động từ. Nhìn danh từ phía sau để chọn từ đi cùng: spill coffee, repair a bike.",
      },
    ],
    commonMistakes: [
      { wrong: "The room is delighted, so we can use it.", right: "The room is available, so we can use it.", why: "delighted tả cảm xúc của người, không tả căn phòng." },
      { wrong: "an ancient phone from 2015", right: "an old phone from 2015", why: "ancient dùng cho thứ rất lâu đời, hàng trăm năm." },
    ],
    practiceQuestions: [
      qAdjectives(1, "Is this seat ___, or is somebody sitting here?", ["formal", "available", "delighted", "ancient"], "B", "Hỏi ghế có ai ngồi chưa → available (còn trống)."),
      qAdjectives(2, "Black and white are ___ colours.", ["wireless", "native", "equipped", "contrasting"], "D", "Đen và trắng khác hẳn nhau → contrasting (tương phản)."),
      qAdjectives(3, "People built this ___ temple over two thousand years ago.", ["ancient", "wireless", "disgusting", "full"], "A", "over two thousand years ago → ancient (cổ)."),
      qAdjectives(4, "She was ___ when she won first prize.", ["suitable", "broken", "thrilled", "massive"], "C", "won first prize → thrilled (rất vui)."),
      qAdjectives(5, "This film isn't ___ for young children. It's too scary.", ["primitive", "suitable", "wireless", "native"], "B", "too scary (quá đáng sợ) → không phù hợp: suitable for."),
      qAdjectives(6, "You can't sit on that chair. One leg is ___.", ["vivid", "local", "delighted", "broken"], "D", "Không ngồi được → broken (bị gãy)."),
      qAdjectives(7, "The walls are thin, so I often ___ my neighbours talking.", ["overhear", "repair", "spill", "throw away"], "A", "Tường mỏng nên nghe được người khác nói chuyện → overhear (tình cờ nghe thấy)."),
      qAdjectives(8, "Can I ___ your pen for a minute? I forgot mine.", ["lend", "hide", "borrow", "spill"], "C", "Tôi quên bút nên xin MƯỢN → borrow. lend là CHO mượn."),
    ],
  },
  {
    id: "tu-vung-dia-diem",
    groupId: "vocabulary",
    title: "Địa điểm, sự kiện, động vật và thiên nhiên",
    shortTitle: "Địa điểm, sự kiện, động vật",
    subtitle: "Tượng đài, triển lãm, cánh, vây, móng vuốt.",
    readMinutes: 6,
    targetParts: [4],
    curatedNote: "Ba nhóm đầu có trong đề mẫu (câu 33, 36, 37). Nhóm thiên nhiên học thêm cho chắc.",
    beginnerGuide:
      "Mỗi nhóm có một từ gợi ý riêng. City square (quảng trường) → bức tượng. Showing, displaying (trưng bày) → triển lãm. Tên con vật + strong → bộ phận cơ thể của nó.",
    sampleQuestions: [33, 36, 37],
    sections: [
      {
        id: "cong-trinh",
        heading: "1. Trong thành phố",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["statue", "bức tượng", "a marble statue"],
            ["monument", "đài tưởng niệm", "a monument to heroes"],
            ["column", "cột đá", "a tall stone column"],
            ["fountain", "đài phun nước", "a fountain in the garden"],
            ["square", "quảng trường", "the city square"],
          ],
        },
      },
      {
        id: "su-kien",
        heading: "2. Sự kiện",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["exhibition", "triển lãm", "an art exhibition"],
            ["fair", "hội chợ", "a book fair"],
            ["festival", "lễ hội", "a music festival"],
            ["performance", "buổi biểu diễn", "a live performance"],
            ["show", "chương trình diễn", "a theatre show"],
          ],
        },
        tadvTip: "Ảnh, tranh, đồ cổ được trưng bày → exhibition. Có hát, múa, diễn → performance hoặc show.",
      },
      {
        id: "dong-vat",
        heading: "3. Bộ phận động vật",
        table: {
          headers: ["Từ", "Nghĩa", "Con vật"],
          rows: [
            ["wings", "cánh", "chim, đại bàng"],
            ["claws / talons", "móng vuốt / vuốt chim săn mồi", "mèo, hổ / đại bàng"],
            ["fins", "vây", "cá, cá heo"],
            ["flippers", "chân chèo, vây to", "cá voi, chim cánh cụt, rùa biển"],
            ["tentacles", "xúc tu", "bạch tuộc"],
          ],
        },
      },
      {
        id: "thien-nhien",
        heading: "4. Thiên nhiên",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["desert", "sa mạc", "hot and dry desert"],
            ["jungle / forest", "rừng rậm / rừng", "walk through the forest"],
            ["waterfall", "thác nước", "swim near a waterfall"],
            ["coast", "bờ biển", "a village on the coast"],
            ["island", "hòn đảo", "a small island"],
          ],
        },
      },
    ],
    commonMistakes: [
      { wrong: "a performance of old photos", right: "an exhibition of old photos", why: "Ảnh được trưng bày, không biểu diễn." },
      { wrong: "Birds fly with their fins.", right: "Birds fly with their wings.", why: "fins là vây cá." },
    ],
    practiceQuestions: [
      qPlaces(1, "There is a ___ of a famous writer in front of the library.", ["storm", "bone", "statue", "fin"], "C", "Hình một nhà văn trước thư viện → statue (bức tượng)."),
      qPlaces(2, "The bird hurt one of its ___, so it couldn't fly.", ["wings", "tentacles", "pipes", "buttons"], "A", "couldn't fly (không bay được) → wings (cánh)."),
      qPlaces(3, "Our school is having an ___ of students' paintings this week.", ["ingredient", "exhibition", "audience", "islander"], "B", "paintings (tranh) → exhibition (triển lãm). audience = khán giả."),
      qPlaces(4, "An octopus has eight ___.", ["wings", "statues", "turbines", "tentacles"], "D", "octopus (bạch tuộc) → tentacles (xúc tu)."),
      qPlaces(5, "Children love playing near the ___ because the water keeps them cool.", ["column", "exhibition", "fountain", "ceiling"], "C", "water (nước) → fountain (đài phun nước)."),
      qPlaces(6, "The singer gave a wonderful ___ last night.", ["performance", "monument", "claw", "square"], "A", "singer (ca sĩ) → performance (buổi biểu diễn)."),
      qPlaces(7, "It hardly ever rains in the ___, so very few plants grow there.", ["waterfall", "desert", "fountain", "coast"], "B", "hardly ever rains (gần như không mưa) → desert (sa mạc)."),
    ],
  },
  {
    id: "tu-vung-suc-khoe",
    groupId: "vocabulary",
    title: "Sức khỏe, giải trí và thể thao",
    shortTitle: "Sức khỏe, thể thao",
    subtitle: "Lối sống, môn thể thao, sân thi đấu, trọng tài.",
    readMinutes: 7,
    targetParts: [4],
    curatedNote: "Câu 26 và 27 của đề mẫu thuộc chủ đề này.",
    beginnerGuide:
      "Với thể thao, mỗi môn có sân, dụng cụ và người điều khiển riêng. Hãy nhớ theo môn: bóng đá – pitch – referee, quần vợt – court – umpire.",
    sampleQuestions: [26, 27],
    sections: [
      {
        id: "suc-khoe",
        heading: "1. Sức khỏe",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["health / healthy", "sức khỏe / lành mạnh", "good for your health"],
            ["lifestyle", "lối sống", "a healthy lifestyle"],
            ["fitness", "thể lực", "improve your fitness"],
            ["diet", "chế độ ăn", "a balanced diet"],
            ["well-being", "sự khỏe mạnh, dễ chịu", "mental well-being"],
          ],
        },
      },
      {
        id: "mon",
        heading: "2. Môn thể thao và giải trí",
        table: {
          headers: ["Từ", "Nghĩa", "Từ gợi ý"],
          rows: [
            ["wrestling / boxing", "đấu vật / quyền anh", "strong, combat, fight"],
            ["racing", "đua xe", "speed, sports cars"],
            ["ballet", "múa ba lê", "dance, flexibility"],
            ["yoga", "yoga", "relax, stretch"],
            ["exploration", "sự khám phá", "space, planets"],
          ],
        },
      },
      {
        id: "san",
        heading: "3. Sân, người và hành động",
        table: {
          headers: ["Môn", "Nơi chơi", "Người / hành động"],
          rows: [
            ["Bóng đá", "pitch (sân cỏ), stadium (sân vận động)", "referee (trọng tài), goalkeeper (thủ môn), kick (đá)"],
            ["Quần vợt", "court", "umpire (trọng tài), hit (đánh bóng)"],
            ["Bóng rổ trong nhà", "sports hall, court", "coach (huấn luyện viên), pass (chuyền), catch (bắt)"],
            ["Chạy, đua xe", "track", "runner (người chạy)"],
            ["Trượt tuyết", "piste", "skier (người trượt tuyết)"],
            ["Gôn", "course", "hit (đánh bóng)"],
          ],
        },
        tadvTip: "Bóng đá, bóng rổ dùng referee. Quần vợt, bóng chày dùng umpire.",
      },
    ],
    commonMistakes: [
      { wrong: "a tennis pitch", right: "a tennis court", why: "pitch dùng cho bóng đá, court dùng cho quần vợt." },
      { wrong: "My new health includes running.", right: "My new lifestyle includes running.", why: "Thói quen sống gọi là lifestyle." },
    ],
    practiceQuestions: [
      qHealth(1, "Eating too much sugar is bad for your ___.", ["court", "referee", "health", "ballet"], "C", "Ăn nhiều đường có hại cho → health (sức khỏe)."),
      qHealth(2, "She does ___ every morning to relax and stretch her body.", ["boxing", "yoga", "racing", "luggage"], "B", "relax and stretch (thư giãn, giãn cơ) → yoga."),
      qHealth(3, "The ___ showed the football player a red card.", ["referee", "umpire", "skier", "track"], "A", "Bóng đá + thẻ đỏ → referee. umpire dùng cho quần vợt."),
      qHealth(4, "We booked a tennis ___ for six o'clock.", ["pitch", "piste", "stadium", "court"], "D", "Sân quần vợt → court. pitch là sân bóng đá, piste là đường trượt tuyết."),
      qHealth(5, "The goalkeeper jumped to ___ the ball with both hands.", ["kick", "walk", "catch", "drive"], "C", "with both hands (bằng hai tay) → catch (bắt bóng)."),
      qHealth(6, "The doctor said a balanced ___ should have more vegetables.", ["track", "diet", "coach", "speed"], "B", "vegetables + balanced → diet (chế độ ăn)."),
    ],
  },
  {
    id: "tu-vung-cong-viec",
    groupId: "vocabulary",
    title: "Công việc",
    shortTitle: "Công việc",
    subtitle: "Xin việc, nghỉ việc, làm ca, tự làm chủ.",
    readMinutes: 6,
    targetParts: [4],
    curatedNote: "Nhóm này hay có cặp từ gần nghĩa, nên học kỹ phần phân biệt.",
    beginnerGuide:
      "Hãy nhớ theo một câu chuyện: apply for a job (nộp đơn) → get the job (được nhận) → work (làm) → be promoted (thăng chức) → quit hoặc resign (nghỉ) → retire (về hưu).",
    sections: [
      {
        id: "dong-tu",
        heading: "1. Động từ",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["apply for", "nộp đơn xin", "apply for a job"],
            ["earn", "kiếm được (tiền)", "earn a good salary"],
            ["be promoted", "được thăng chức", "She was promoted."],
            ["be fired", "bị đuổi việc", "be fired for being late"],
            ["quit", "bỏ việc", "quit my job"],
            ["resign (from)", "từ chức, xin nghỉ", "resign from my job"],
            ["retire", "nghỉ hưu", "retire at 60"],
            ["work shifts / do overtime", "làm ca / làm thêm giờ", "do overtime at weekends"],
          ],
        },
      },
      {
        id: "tinh-tu",
        heading: "2. Kiểu công việc",
        table: {
          headers: WORD_HEADERS,
          rows: [
            ["full-time / part-time", "toàn thời gian / bán thời gian", "a part-time job"],
            ["self-employed", "tự làm chủ", "I'm self-employed."],
            ["unemployed", "thất nghiệp", "He is unemployed."],
            ["responsible for", "chịu trách nhiệm về", "responsible for the money"],
            ["in charge of", "phụ trách", "in charge of the shop"],
            ["qualifications", "bằng cấp", "no qualifications"],
          ],
        },
      },
      {
        id: "phan-biet",
        heading: "3. Cặp dễ nhầm",
        bullets: [
          "job đếm được: a job, my new job. work không đếm được: a lot of work.",
          "quit my job, nhưng resign FROM my job.",
          "responsible FOR, nhưng in charge OF. Nhìn giới từ phía sau là chọn được.",
          "experience = kinh nghiệm làm việc. qualifications = bằng cấp, chứng chỉ.",
        ],
      },
    ],
    commonMistakes: [
      { wrong: "I have a new work.", right: "I have a new job.", why: "work không đếm được, không đi với a." },
      { wrong: "He is in charge for the kitchen.", right: "He is in charge of the kitchen.", why: "in charge đi với of." },
    ],
    practiceQuestions: [
      qWork(1, "I can't come out tonight. I have too much ___.", ["job", "work", "shift", "earn"], "B", "too much + không đếm được → work. job đếm được."),
      qWork(2, "My grandfather ___ at 65, and now he grows flowers.", ["applied", "was promoted", "earned", "retired"], "D", "65 tuổi, giờ trồng hoa → retired (nghỉ hưu)."),
      qWork(3, "She ___ for a job at the new hospital last week.", ["applied", "retired", "quit", "fired"], "A", "for a job → apply for (nộp đơn xin)."),
      qWork(4, "He has his own small shop, so he is ___.", ["unemployed", "promoted", "self-employed", "part-time"], "C", "own shop (cửa hàng riêng) → self-employed (tự làm chủ)."),
      qWork(5, "Ms Lan is in ___ of the whole team.", ["responsible", "charge", "work", "qualification"], "B", "in ___ of → in charge of (phụ trách). responsible đi với for."),
      qWork(6, "He kept stealing from the shop, so he was ___.", ["promoted", "retired", "applied", "fired"], "D", "Ăn trộm ở cửa hàng → was fired (bị đuổi việc)."),
    ],
  },
]
