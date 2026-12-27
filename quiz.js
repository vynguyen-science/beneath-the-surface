// Skin knowledge quiz for Beneath the Surface
// Every answer comes from the Science page, which lists its sources.
// Works in English and Vietnamese: it redraws itself when the language changes.

const QUESTIONS = [
  {
    link: "science.html#layers",
    en: {
      q: "How many main layers does your skin have?",
      options: ["Two", "Three", "Five"],
      why: "Skin has three main layers: the epidermis, the dermis, and the hypodermis.",
      wrong: {"0": "Two is too few. It's easy to forget the hypodermis, the deepest layer beneath the epidermis and dermis.", "2": "Five is too many. Look at the “Layers” collage on the Science page: each color is one main layer, and there are three."}
    },
    vi: {
      q: "Da của bạn có mấy lớp chính?",
      options: ["Hai", "Ba", "Năm"],
      why: "Da có ba lớp chính: biểu bì, trung bì và hạ bì.",
      wrong: {"0": "Hai lớp là còn thiếu. Rất dễ quên hạ bì, lớp sâu nhất nằm dưới biểu bì và trung bì.", "2": "Năm lớp là quá nhiều. Xem tranh cắt dán “Layers” ở trang Khoa học: mỗi màu là một lớp chính, và chỉ có ba màu."}
    },
    source: "NIAMS (NIH)",
    answer: 1
  },
  {
    link: "science.html#layers",
    en: {
      q: "Which layer is the one you can see and touch?",
      options: ["Epidermis", "Dermis", "Hypodermis"],
      why: "The epidermis is the outermost layer. New skin cells are made at its bottom and slowly move up.",
      wrong: {"1": "The dermis sits just beneath the epidermis, so we can't see or touch it directly.", "2": "The hypodermis is the deepest layer, far below the surface."}
    },
    vi: {
      q: "Lớp da nào là lớp chúng ta nhìn thấy và chạm vào được?",
      options: ["Biểu bì", "Trung bì", "Hạ bì"],
      why: "Biểu bì là lớp ngoài cùng. Tế bào da mới được tạo ra ở đáy lớp này rồi dần đi lên.",
      wrong: {"1": "Trung bì nằm ngay dưới biểu bì, nên chúng ta không nhìn thấy hay chạm trực tiếp vào được.", "2": "Hạ bì là lớp sâu nhất, nằm xa bên dưới bề mặt da."}
    },
    source: "NIAMS (NIH)",
    answer: 0
  },
  {
    link: "science.html#layers",
    en: {
      q: "Where are your oil glands and sweat glands?",
      options: ["Epidermis", "Dermis", "Hypodermis"],
      why: "The dermis holds blood vessels, nerve endings, oil glands, and sweat glands.",
      wrong: {"0": "The epidermis is where new skin cells are made. Oil and sweat reach it from the glands in the dermis below.", "2": "The hypodermis stores energy and connects the skin to muscles and bones. The glands sit above it, in the dermis."}
    },
    vi: {
      q: "Tuyến dầu và tuyến mồ hôi nằm ở lớp nào?",
      options: ["Biểu bì", "Trung bì", "Hạ bì"],
      why: "Trung bì chứa mạch máu, đầu dây thần kinh, tuyến dầu và tuyến mồ hôi.",
      wrong: {"0": "Biểu bì là nơi tạo ra tế bào da mới. Dầu và mồ hôi lên tới đây từ các tuyến nằm ở trung bì bên dưới.", "2": "Hạ bì dự trữ năng lượng và nối da với cơ và xương. Các tuyến nằm phía trên nó, ở trung bì."}
    },
    source: "NIAMS (NIH)",
    answer: 1
  },
  {
    link: "science.html#layers",
    en: {
      q: "Which layer helps store energy and connects your skin to muscles and bones?",
      options: ["Epidermis", "Dermis", "Hypodermis"],
      why: "The hypodermis is the deepest layer. It stores energy and connects the skin to what lies underneath.",
      wrong: {"0": "The epidermis is the outer layer that keeps renewing the surface of the skin. It doesn't store energy.", "1": "The dermis holds blood vessels, nerve endings, and glands. The layer that stores energy is the one beneath it."}
    },
    vi: {
      q: "Lớp nào giúp dự trữ năng lượng và nối da với cơ và xương?",
      options: ["Biểu bì", "Trung bì", "Hạ bì"],
      why: "Hạ bì là lớp sâu nhất. Lớp này dự trữ năng lượng và nối da với phần bên dưới.",
      wrong: {"0": "Biểu bì là lớp ngoài cùng, liên tục làm mới bề mặt da. Lớp này không dự trữ năng lượng.", "1": "Trung bì chứa mạch máu, đầu dây thần kinh và các tuyến. Lớp dự trữ năng lượng là lớp nằm bên dưới nó."}
    },
    source: "NIAMS (NIH)",
    answer: 2
  },
  {
    link: "science.html#functions",
    en: {
      q: "What does melanin do?",
      options: [
        "Gives skin its color and helps shield it from the sun",
        "Keeps water inside the body",
        "Sends signals to the brain"
      ],
      why: "Melanin gives skin its color and helps protect it from the sun, but it cannot block all of the sun's effects on its own.",
      wrong: {"1": "Keeping water inside the body is a job of the skin as a whole, not of melanin.", "2": "Sending signals to the brain is the job of the nerve endings in the skin, not melanin."}
    },
    vi: {
      q: "Melanin có tác dụng gì?",
      options: [
        "Tạo màu da và giúp che chắn da khỏi ánh nắng",
        "Giữ nước bên trong cơ thể",
        "Gửi tín hiệu lên não"
      ],
      why: "Melanin tạo màu da và giúp che chắn da khỏi ánh nắng, nhưng tự nó không thể chặn hết tác động của ánh nắng.",
      wrong: {"1": "Giữ nước bên trong cơ thể là việc của cả làn da, không phải của melanin.", "2": "Gửi tín hiệu lên não là việc của các đầu dây thần kinh trong da, không phải của melanin."}
    },
    source: "NIAMS (NIH)",
    answer: 0
  },
  {
    link: "science.html#labels",
    en: {
      q: "On a skin care label, the ingredients are generally listed…",
      options: [
        "In alphabetical order",
        "From the largest amount to the smallest",
        "From the most expensive to the cheapest"
      ],
      why: "Ingredients are generally listed from most to least. If an advertised ingredient is near the end, there may be very little of it.",
      wrong: {"0": "Ingredients are not listed in alphabetical order. The order shows how much of each ingredient the product has.", "2": "Price has nothing to do with the order. Ingredients are listed by amount."}
    },
    vi: {
      q: "Trên nhãn sản phẩm chăm sóc da, thành phần thường được xếp…",
      options: [
        "Theo thứ tự bảng chữ cái",
        "Từ nhiều đến ít",
        "Từ đắt đến rẻ"
      ],
      why: "Thành phần thường được xếp từ nhiều đến ít. Nếu thành phần được quảng cáo nằm gần cuối danh sách, có thể sản phẩm chỉ chứa rất ít chất đó.",
      wrong: {"0": "Thành phần không xếp theo bảng chữ cái. Thứ tự cho biết sản phẩm chứa nhiều hay ít mỗi chất.", "2": "Giá cả không liên quan đến thứ tự. Thành phần được xếp theo lượng."}
    },
    source: "FDA",
    answer: 1
  },
  {
    link: "science.html#labels",
    en: {
      q: "A product says “hypoallergenic.” According to the FDA, what does that mean?",
      options: [
        "It has been tested and will never cause a reaction",
        "It is approved for sensitive skin",
        "There is no federal standard for it, so each company decides"
      ],
      why: "There is no federal standard or definition for “hypoallergenic” in the U.S. Even products with this label can still cause a reaction.",
      wrong: {"0": "No label can promise that. Even products labeled “hypoallergenic” can still cause a reaction.", "1": "According to the FDA, there is no federal standard or definition for “hypoallergenic” or “for sensitive skin.”"}
    },
    vi: {
      q: "Một sản phẩm ghi “hypoallergenic”. Theo FDA, chữ này có nghĩa là gì?",
      options: [
        "Đã được kiểm nghiệm và sẽ không bao giờ gây phản ứng",
        "Được chứng nhận dành cho da nhạy cảm",
        "Không có tiêu chuẩn chung nào, mỗi công ty tự quyết định"
      ],
      why: "Ở Mỹ không có tiêu chuẩn hay định nghĩa chung nào cho chữ “hypoallergenic”. Sản phẩm ghi chữ này vẫn có thể gây phản ứng.",
      wrong: {"0": "Không nhãn nào hứa được điều đó. Ngay cả sản phẩm ghi “hypoallergenic” vẫn có thể gây phản ứng.", "1": "Theo FDA, ở Mỹ không có tiêu chuẩn hay định nghĩa chung nào cho “hypoallergenic” hay “for sensitive skin”."}
    },
    source: "FDA",
    answer: 2
  },
  {
    link: "science.html#labels",
    en: {
      q: "What does “broad spectrum” mean on a sunscreen?",
      options: [
        "It protects against both UVA and UVB rays",
        "It is completely waterproof",
        "It lasts all day without reapplying"
      ],
      why: "Broad spectrum sunscreen helps protect against both UVA and UVB rays. Not every sunscreen is broad spectrum, so look for these words.",
      wrong: {"1": "No sunscreen is completely waterproof. “Water resistant” is a different label, and it must say whether it lasts 40 or 80 minutes.", "2": "“Broad spectrum” is about which rays a sunscreen helps block (UVA and UVB), not how long it lasts. Every sunscreen eventually washes off."}
    },
    vi: {
      q: "Chữ “broad spectrum” trên kem chống nắng có nghĩa là gì?",
      options: [
        "Bảo vệ khỏi cả tia UVA và UVB",
        "Chống nước hoàn toàn",
        "Hiệu quả cả ngày, không cần thoa lại"
      ],
      why: "Kem chống nắng phổ rộng giúp bảo vệ khỏi cả tia UVA và UVB. Không phải kem nào cũng là phổ rộng, nên hãy tìm chữ này trên nhãn.",
      wrong: {"1": "Không có kem chống nắng nào chống nước hoàn toàn. “Water resistant” là một nhãn khác, và phải ghi rõ hiệu quả 40 hay 80 phút.", "2": "“Broad spectrum” nói về loại tia mà kem giúp chặn (UVA và UVB), không phải kem bền bao lâu. Kem nào rồi cũng sẽ bị trôi."}
    },
    source: "FDA",
    answer: 0
  },
  {
    link: "science.html#labels",
    en: {
      q: "What does SPF 50 mean?",
      options: [
        "You can stay in the sun for 50 hours",
        "It blocks exactly 50% of the sun",
        "It mainly tells the level of protection against UVB rays"
      ],
      why: "SPF mainly tells how well a sunscreen protects against UVB rays. It is not a number of hours, and it is not a percentage.",
      wrong: {"0": "SPF is not a number of hours. SPF 50 does not mean you can stay in the sun for 50 hours.", "1": "SPF is not a percentage. SPF 50 does not mean 50% protection."}
    },
    vi: {
      q: "SPF 50 có nghĩa là gì?",
      options: [
        "Được ở ngoài nắng 50 giờ",
        "Chặn đúng 50% ánh nắng",
        "Chủ yếu cho biết mức bảo vệ khỏi tia UVB"
      ],
      why: "SPF chủ yếu cho biết mức bảo vệ khỏi tia UVB. SPF không phải là số giờ, và cũng không phải là phần trăm.",
      wrong: {"0": "SPF không phải là số giờ. SPF 50 không có nghĩa là được ở ngoài nắng 50 giờ.", "1": "SPF không phải là phần trăm. SPF 50 không có nghĩa là bảo vệ 50%."}
    },
    source: "FDA",
    answer: 2
  },
  {
    link: "science.html#labels",
    en: {
      q: "The American Academy of Dermatology suggests testing a new product by applying it…",
      options: [
        "To your whole face once, to see what happens",
        "Twice a day to a small area, like the inside of your elbow, for 7 to 10 days",
        "Only if the label says “natural”"
      ],
      why: "Test on a small area that won't be rubbed or washed off, twice a day for 7 to 10 days. If your skin reacts, wash it off and stop using it.",
      wrong: {"0": "Trying a new product on your whole face at once means a reaction could show up on your whole face. Test a small area first, for 7 to 10 days.", "2": "Even products labeled “natural” can cause a skin reaction, so it's a good idea to test every new product."}
    },
    vi: {
      q: "Học viện Da liễu Hoa Kỳ khuyên thử sản phẩm mới bằng cách thoa…",
      options: [
        "Lên cả mặt một lần để xem thế nào",
        "Ngày 2 lần lên một vùng da nhỏ, như khuỷu tay trong, trong 7 đến 10 ngày",
        "Chỉ khi nhãn ghi “natural” (tự nhiên)"
      ],
      why: "Thử trên vùng da nhỏ không dễ bị cọ xát hay rửa trôi, ngày 2 lần, trong 7 đến 10 ngày. Nếu da có phản ứng, hãy rửa sạch và ngừng dùng.",
      wrong: {"0": "Thoa sản phẩm mới lên cả mặt ngay thì nếu bị phản ứng, cả mặt sẽ bị. Hãy thử trên vùng da nhỏ trước, trong 7 đến 10 ngày.", "2": "Ngay cả sản phẩm ghi “natural” (tự nhiên) vẫn có thể gây phản ứng trên da, nên sản phẩm mới nào cũng nên thử trước."}
    },
    source: "American Academy of Dermatology (AAD)",
    answer: 1
  },
  {
    link: "science.html#melanin",
    en: {"q": "Which enzyme is the most important one for making melanin?", "options": ["Tyrosinase", "Collagen", "Filaggrin"], "why": "Tyrosinase turns tyrosine into L-DOPA. This is the slowest step, so it controls the speed of melanin production.", "wrong": {"1": "Collagen is a protein in the dermis that UVA can damage. It isn’t the enzyme that makes melanin.", "2": "Filaggrin is a protein that natural moisturizing factors come from. It isn’t the enzyme that makes melanin."}},
    vi: {"q": "Enzyme nào quan trọng nhất trong việc tạo melanin?", "options": ["Tyrosinase", "Collagen", "Filaggrin"], "why": "Tyrosinase biến tyrosine thành L-DOPA. Đây là bước chậm nhất, nên nó quyết định tốc độ tạo melanin.", "wrong": {"1": "Collagen là protein ở trung bì mà tia UVA có thể làm hỏng. Nó không phải enzyme tạo melanin.", "2": "Filaggrin là protein tạo ra các chất giữ ẩm tự nhiên. Nó không phải enzyme tạo melanin."}},
    source: "D\u2019Mello et al. (2016); Maddodi et al. (2012)",
    answer: 0
  },
  {
    link: "science.html#melanin",
    en: {"q": "Why does skin get darker after time in the sun?", "options": ["Melanocytes make more melanin to protect DNA", "Dust from the air builds up on the skin", "The skin cells are dying"], "why": "When skin is exposed to UV, melanocytes make more melanin. Inside skin cells, melanin forms a “cap” over the nucleus to shield DNA.", "wrong": {"1": "A tan comes from inside the skin, not from dust on top: melanocytes make more melanin.", "2": "A tan is the skin protecting itself, not a sign that cells are dying. Melanin forms a cap that shields DNA."}},
    vi: {"q": "Vì sao da sạm đi sau khi ở ngoài nắng?", "options": ["Melanocyte tạo thêm melanin để bảo vệ DNA", "Bụi trong không khí bám lên da", "Tế bào da đang chết đi"], "why": "Khi da tiếp xúc với tia UV, melanocyte tạo thêm melanin. Trong tế bào da, melanin xếp thành một cái “mũ” che phía trên nhân để bảo vệ DNA.", "wrong": {"1": "Da sạm là do thay đổi bên trong da, không phải do bụi bám bên ngoài: melanocyte tạo thêm melanin.", "2": "Da sạm là cách da tự bảo vệ, không phải dấu hiệu tế bào đang chết. Melanin tạo thành cái mũ che chắn DNA."}},
    source: "Maddodi et al. (2012)",
    answer: 0
  },
  {
    link: "science.html#barrier",
    en: {"q": "In the “brick wall” model of the skin barrier, what is the mortar?", "options": ["Fats like ceramides and cholesterol", "Water", "Melanin"], "why": "The mortar is about 40 to 50% ceramides, 25% cholesterol, and 10 to 15% free fatty acids. The bricks are flattened skin cells called corneocytes.", "wrong": {"1": "Water is held inside the bricks by natural moisturizing factors. The mortar is made of fats.", "2": "Melanin gives skin its color. The mortar between the bricks is made of fats like ceramides and cholesterol."}},
    vi: {"q": "Trong mô hình “bức tường gạch” của hàng rào da, “vữa” là gì?", "options": ["Chất béo như ceramide và cholesterol", "Nước", "Melanin"], "why": "Lớp vữa gồm khoảng 40 đến 50% ceramide, 25% cholesterol và 10 đến 15% axit béo tự do. Gạch là các tế bào sừng (corneocyte).", "wrong": {"1": "Nước được giữ bên trong viên gạch nhờ các chất giữ ẩm tự nhiên. Lớp vữa được làm từ chất béo.", "2": "Melanin tạo màu cho da. Lớp vữa giữa các viên gạch được làm từ chất béo như ceramide và cholesterol."}},
    source: "Del Rosso et al. (2016)",
    answer: 0
  },
  {
    link: "science.html#uv",
    en: {"q": "Which UV rays go deeper, down to the dermis?", "options": ["UVA", "UVB", "Neither: all UV stops at the surface"], "why": "UVA passes through the epidermis to the dermis, where it can damage collagen and elastin and make skin age early.", "wrong": {"1": "Most UVB is absorbed by the epidermis. It causes sunburn and damages DNA directly, but UVA goes deeper.", "2": "UV doesn’t stop at the surface. UVB reaches the epidermis, and UVA goes all the way to the dermis."}},
    vi: {"q": "Loại tia UV nào đi sâu hơn, xuống tới trung bì?", "options": ["UVA", "UVB", "Không loại nào: tia UV chỉ dừng ở bề mặt"], "why": "UVA đi qua biểu bì xuống tới trung bì, nơi nó có thể làm hỏng collagen và elastin, khiến da lão hóa sớm.", "wrong": {"1": "UVB phần lớn bị biểu bì hấp thụ. Nó gây cháy nắng và làm hỏng DNA trực tiếp, nhưng UVA mới là tia đi sâu hơn.", "2": "Tia UV không dừng ở bề mặt. UVB vào tới biểu bì, còn UVA đi sâu xuống tận trung bì."}},
    source: "Wang et al. (2014); Ansary et al. (2021)",
    answer: 0
  },
  {
    link: "science.html#lightening",
    en: {"q": "According to the FDA, how many over-the-counter skin lightening products are FDA-approved in the U.S.?", "options": ["None", "Only the ones sold on big websites", "Only the ones labeled “natural”"], "why": "The FDA says there are no FDA-approved or legally marketed OTC skin lightening products. Some contain mercury or hydroquinone.", "wrong": {"1": "Products on the FDA’s warning list were sold on big sites too, like Amazon and Walmart.com.", "2": "“Natural” on a label doesn’t make a product safe or approved. The FDA says no OTC skin lightening product is approved."}},
    vi: {"q": "Theo FDA, ở Mỹ có bao nhiêu sản phẩm làm trắng da không cần toa (OTC) được FDA chấp thuận?", "options": ["Không có sản phẩm nào", "Chỉ những sản phẩm bán trên các trang web lớn", "Chỉ những sản phẩm ghi “natural”"], "why": "FDA nói không có sản phẩm làm trắng da OTC nào được FDA chấp thuận hay được bán hợp pháp. Một số còn chứa thủy ngân hoặc hydroquinone.", "wrong": {"1": "Các sản phẩm trong danh sách cảnh báo của FDA cũng được bán trên trang lớn, như Amazon và Walmart.com.", "2": "Chữ “natural” trên nhãn không có nghĩa là an toàn hay được chấp thuận. FDA nói không có sản phẩm làm trắng da OTC nào được chấp thuận."}},
    source: "FDA",
    answer: 0
  },
  {
    link: "science.html#acne",
    en: {"q": "Which of these is one of the main steps in how acne forms?", "options": ["Skin cells and oil clog the opening of a hair follicle", "Melanin builds up inside the pores", "UVA rays make the oil glands bigger"], "why": "Skin cells build up at the opening of the hair follicle and, together with oil, form a plug called a comedo. The other steps are extra oil, bacteria, and inflammation.", "wrong": {"1": "Melanin gives skin its color. It isn’t what clogs pores: skin cells and oil are.", "2": "Oil glands make more oil when hormones called androgens stimulate them, not because of UVA."}},
    vi: {"q": "Đâu là một trong những bước chính khiến mụn hình thành?", "options": ["Tế bào sừng và dầu làm tắc miệng nang lông", "Melanin tích tụ trong lỗ chân lông", "Tia UVA làm tuyến dầu to ra"], "why": "Tế bào sừng tích tụ ở miệng nang lông, cùng với dầu tạo thành nút gọi là comedo. Các bước còn lại là tiết nhiều dầu, vi khuẩn và viêm.", "wrong": {"1": "Melanin tạo màu cho da. Thứ làm tắc lỗ chân lông là tế bào sừng và dầu.", "2": "Tuyến dầu tiết nhiều dầu hơn khi bị hormone androgen kích thích, không phải do tia UVA."}},
    source: "Kim & Kim (2024); Jin et al. (2023)",
    answer: 0
  }
];

const TEXT = {
  en: {
    progress: (n, total) => `Question ${n} of ${total}`,
    streak: (n) => `🔥 ${n} in a row!`,
    answerIs: "The answer is:",
    noteTitle: "Skin science note",
    sourceLabel: "Source:",
    whyNot: (opt) => `Why not “${opt}”?`,
    learnMore: "Read more on the Science page",
    next: "Next question",
    seeScore: "See my score",
    scoreTitle: (s, total) => `${s} out of ${total}`,
    scoreLabel: "correct answers",
    reminder: "This quiz is for learning, not medical advice. For questions about your own skin, talk with a doctor or a board-certified dermatologist.",
    again: "Play again",
    toScience: "Go to the Science page",
    cheers: [
      "Skin-credible! ✨",
      "Your epidermis is proud of you! 🌸",
      "Dermatologist-level answer! 🩺",
      "Glowing work! ✨",
      "Layer by layer, you're nailing it! 🎉",
      "SPF: Super Perfect Facts! ☀️"
    ],
    encourage: [
      "Oops! Even skin needs time to renew. 🌱",
      "Not this time, but every mistake grows a new brain cell! 💪",
      "So close! Your brain just added a new layer. 🧠",
      "No worries: nobody's skin is perfect, and nobody's quiz is either! 😄"
    ],
    results: [
      { min: 16, medal: "🏆", title: "Skin Science Superstar!", text: "A perfect score! You really know what lies beneath the surface." },
      { min: 13, medal: "🌟", title: "Glowing Expert!", text: "Amazing work! Just a tiny bit more and you'll be perfect." },
      { min: 8, medal: "🌸", title: "Rising Skin Scholar!", text: "Nice job! A quick look at the Science page will fill in the rest." },
      { min: 0, medal: "🌱", title: "Fresh New Layer!", text: "Every expert starts somewhere. Your skin renews itself, and so can your score. Try again!" }
    ]
  },
  vi: {
    progress: (n, total) => `Câu ${n} / ${total}`,
    streak: (n) => `🔥 Đúng ${n} câu liên tiếp!`,
    answerIs: "Đáp án đúng là:",
    noteTitle: "Góc kiến thức da liễu",
    sourceLabel: "Nguồn:",
    whyNot: (opt) => `Vì sao không phải “${opt}”?`,
    learnMore: "Đọc thêm ở trang Khoa học",
    next: "Câu tiếp theo",
    seeScore: "Xem điểm của mình",
    scoreTitle: (s, total) => `${s} / ${total}`,
    scoreLabel: "câu trả lời đúng",
    reminder: "Quiz này để học hỏi, không phải lời khuyên y tế. Nếu có thắc mắc về làn da của chính mình, hãy hỏi bác sĩ hoặc bác sĩ da liễu.",
    again: "Chơi lại",
    toScience: "Đến trang Khoa học",
    cheers: [
      "Đỉnh của chóp! ✨",
      "Lớp biểu bì của bạn đang tự hào lắm đó! 🌸",
      "Trả lời chuẩn như bác sĩ da liễu! 🩺",
      "Xuất sắc, sáng như da sau skincare! ✨",
      "Từng lớp từng lớp, bạn chinh phục hết rồi! 🎉",
      "Quá đỉnh, mười điểm không có nhưng! 🌟"
    ],
    encourage: [
      "Ối, sai mất rồi! Da còn cần thời gian tái tạo mà. 🌱",
      "Chưa đúng, nhưng mỗi lần sai là một tế bào kiến thức mới mọc lên! 💪",
      "Suýt nữa thôi! Não bạn vừa có thêm một lớp mới đó. 🧠",
      "Không sao đâu, da ai cũng có lúc nổi mụn, quiz ai cũng có câu sai! 😄"
    ],
    results: [
      { min: 16, medal: "🏆", title: "Siêu sao khoa học làn da!", text: "Điểm tuyệt đối! Bạn thật sự hiểu những gì nằm bên dưới bề mặt." },
      { min: 13, medal: "🌟", title: "Chuyên gia tỏa sáng!", text: "Quá giỏi! Chỉ thiếu một chút nữa là hoàn hảo." },
      { min: 8, medal: "🌸", title: "Học giả làn da đang lên!", text: "Làm tốt lắm! Đọc nhanh trang Khoa học là bạn sẽ nắm hết phần còn lại." },
      { min: 0, medal: "🌱", title: "Một lớp da mới!", text: "Ai cũng phải bắt đầu từ đâu đó. Da còn tự tái tạo được, điểm của bạn cũng vậy. Thử lại nhé!" }
    ]
  }
};

const LETTERS = ["A", "B", "C", "D"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  index: 0,
  score: 0,
  streak: 0,
  chosen: null,
  messageIndex: 0,
  finished: false,
  justAnswered: false,
  justMoved: true
};

const box = document.getElementById("quiz");

function lang() {
  return document.documentElement.lang === "vi" ? "vi" : "en";
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// A small burst of confetti from a point on the page
function confetti(originEl, amount) {
  if (reduceMotion || !originEl) return;
  const rect = originEl.getBoundingClientRect();
  const colors = ["#722F37", "#C97B84", "#E8C4A8", "#D4A24C", "#8FAF88"];
  for (let i = 0; i < amount; i++) {
    const piece = el("span", "confetti-piece");
    piece.style.left = `${rect.left + rect.width / 2}px`;
    piece.style.top = `${rect.top + 20}px`;
    piece.style.background = colors[i % colors.length];
    const angle = Math.random() * Math.PI * 2;
    const distance = 70 + Math.random() * 110;
    piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * distance - 60}px`);
    piece.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1100);
  }
}

function countUp(node, target) {
  if (reduceMotion) { node.textContent = target; return; }
  let n = 0;
  node.textContent = "0";
  const step = () => {
    n += 1;
    node.textContent = n;
    if (n < target) setTimeout(step, 90);
  };
  if (target > 0) setTimeout(step, 250);
}

function renderResult(t) {
  const total = QUESTIONS.length;
  const result = t.results.find((r) => state.score >= r.min);
  const card = el("div", "quiz-card quiz-result");
  if (state.justMoved) card.classList.add("enter");

  card.appendChild(el("div", "quiz-medal", result.medal));
  card.appendChild(el("p", "quiz-result-title", result.title));

  const ring = el("div", "quiz-ring");
  ring.style.setProperty("--pct", `${(state.score / total) * 100}`);
  const inner = el("div", "quiz-ring-inner");
  const num = el("span", "quiz-ring-number");
  inner.appendChild(num);
  inner.appendChild(el("span", "quiz-ring-total", `/ ${total}`));
  ring.appendChild(inner);
  card.appendChild(ring);
  card.appendChild(el("p", "quiz-ring-label", t.scoreLabel));

  const stars = el("div", "quiz-stars");
  stars.setAttribute("aria-hidden", "true");
  for (let i = 0; i < total; i++) {
    const s = el("span", i < state.score ? "star on" : "star", "★");
    s.style.animationDelay = `${0.3 + i * 0.08}s`;
    stars.appendChild(s);
  }
  card.appendChild(stars);

  card.appendChild(el("p", "quiz-score-text", result.text));
  card.appendChild(el("p", "quiz-reminder", t.reminder));

  const actions = el("div", "quiz-actions");
  const again = el("button", "quiz-button", t.again);
  again.type = "button";
  again.addEventListener("click", () => {
    Object.assign(state, { index: 0, score: 0, streak: 0, chosen: null, finished: false, justAnswered: false, justMoved: true });
    render();
    box.focus();
  });
  const link = el("a", "quiz-link", t.toScience);
  link.href = "science.html";
  actions.append(again, link);
  card.appendChild(actions);
  box.appendChild(card);

  if (state.justMoved) {
    countUp(num, state.score);
    if (state.score >= 8) setTimeout(() => confetti(card.querySelector(".quiz-medal"), 40), 300);
  } else {
    num.textContent = state.score;
  }
}

function render() {
  const L = lang();
  const t = TEXT[L];
  box.innerHTML = "";

  if (state.finished) {
    renderResult(t);
    state.justMoved = false;
    return;
  }

  const item = QUESTIONS[state.index];
  const content = item[L];

  // Progress
  const top = el("div", "quiz-top");
  top.appendChild(el("p", "quiz-progress", t.progress(state.index + 1, QUESTIONS.length)));
  if (state.streak >= 2) top.appendChild(el("p", "quiz-streak", t.streak(state.streak)));
  box.appendChild(top);

  const bar = el("div", "quiz-bar");
  const fill = el("div", "quiz-bar-fill");
  const done = state.index + (state.chosen !== null ? 1 : 0);
  fill.style.width = `${(done / QUESTIONS.length) * 100}%`;
  bar.appendChild(fill);
  box.appendChild(bar);

  // Question card
  const card = el("div", "quiz-card");
  if (state.justMoved) card.classList.add("enter");
  card.appendChild(el("h2", "quiz-question", content.q));

  const list = el("div", "quiz-options");
  content.options.forEach((label, i) => {
    const btn = el("button", "quiz-option");
    btn.type = "button";
    btn.appendChild(el("span", "quiz-letter", LETTERS[i]));
    btn.appendChild(el("span", "quiz-option-text", label));

    if (state.chosen !== null) {
      btn.disabled = true;
      if (i === item.answer) {
        btn.classList.add("is-correct");
        btn.querySelector(".quiz-letter").textContent = "✓";
        if (state.justAnswered && state.chosen === i) btn.classList.add("pop");
      } else if (i === state.chosen) {
        btn.classList.add("is-wrong");
        btn.querySelector(".quiz-letter").textContent = "✗";
        if (state.justAnswered) btn.classList.add("shake");
      }
    }

    btn.addEventListener("click", () => {
      if (state.chosen !== null) return;
      state.chosen = i;
      const right = i === item.answer;
      if (right) { state.score += 1; state.streak += 1; }
      else { state.streak = 0; }
      const pool = right ? TEXT.en.cheers : TEXT.en.encourage;
      state.messageIndex = Math.floor(Math.random() * pool.length);
      state.justAnswered = true;
      render();
      const fb = box.querySelector(".quiz-feedback");
      if (fb) fb.focus({ preventScroll: true });
      if (right) confetti(box.querySelector(".quiz-option.is-correct"), 22);
    });
    list.appendChild(btn);
  });
  card.appendChild(list);

  // Feedback
  if (state.chosen !== null) {
    const right = state.chosen === item.answer;
    const fb = el("div", "quiz-feedback " + (right ? "is-correct" : "is-wrong"));
    if (state.justAnswered) fb.classList.add("enter");
    fb.tabIndex = -1;

    const pool = right ? t.cheers : t.encourage;
    fb.appendChild(el("p", "quiz-verdict", pool[state.messageIndex % pool.length]));
    if (!right) {
      fb.appendChild(el("p", "quiz-answer", `${t.answerIs} ${content.options[item.answer]}`));
    }

    const note = el("div", "quiz-note");
    if (!right && content.wrong && content.wrong[state.chosen]) {
      note.appendChild(el("p", "quiz-note-title", t.whyNot(content.options[state.chosen])));
      note.appendChild(el("p", "quiz-note-text quiz-wrong-why", content.wrong[state.chosen]));
    }
    note.appendChild(el("p", "quiz-note-title", `🩺 ${t.noteTitle}`));
    note.appendChild(el("p", "quiz-note-text", content.why));
    note.appendChild(el("p", "quiz-note-source", `${t.sourceLabel} ${item.source}`));
    const more = el("a", "quiz-more", `${t.learnMore} →`);
    more.href = item.link;
    note.appendChild(more);
    fb.appendChild(note);

    const last = state.index === QUESTIONS.length - 1;
    const next = el("button", "quiz-button", last ? t.seeScore : t.next);
    next.type = "button";
    next.addEventListener("click", () => {
      if (last) state.finished = true;
      else { state.index += 1; state.chosen = null; }
      state.justAnswered = false;
      state.justMoved = true;
      render();
      box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      box.focus({ preventScroll: true });
    });
    fb.appendChild(next);
    card.appendChild(fb);
  }

  box.appendChild(card);
  state.justAnswered = false;
  state.justMoved = false;
}

// Redraw when the visitor switches language
new MutationObserver(render).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"]
});

render();
