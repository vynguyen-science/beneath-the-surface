// Skin knowledge quiz for Beneath the Surface
// Every answer comes from the Science page, which lists its sources.
// Works in English and Vietnamese: it redraws itself when the language changes.

const QUESTIONS = [
  {
    link: "science.html#layers",
    en: {
      q: "How many main layers does your skin have?",
      options: ["Two", "Three", "Five"],
      why: "Skin has three main layers: the epidermis, the dermis, and the hypodermis."
    },
    vi: {
      q: "Da của bạn có mấy lớp chính?",
      options: ["Hai", "Ba", "Năm"],
      why: "Da có ba lớp chính: biểu bì, trung bì và hạ bì."
    },
    answer: 1
  },
  {
    link: "science.html#layers",
    en: {
      q: "Which layer is the one you can see and touch?",
      options: ["Epidermis", "Dermis", "Hypodermis"],
      why: "The epidermis is the outermost layer. New skin cells are made at its bottom and slowly move up."
    },
    vi: {
      q: "Lớp da nào là lớp chúng ta nhìn thấy và chạm vào được?",
      options: ["Biểu bì", "Trung bì", "Hạ bì"],
      why: "Biểu bì là lớp ngoài cùng. Tế bào da mới được tạo ra ở đáy lớp này rồi dần đi lên."
    },
    answer: 0
  },
  {
    link: "science.html#layers",
    en: {
      q: "Where are your oil glands and sweat glands?",
      options: ["Epidermis", "Dermis", "Hypodermis"],
      why: "The dermis holds blood vessels, nerve endings, oil glands, and sweat glands."
    },
    vi: {
      q: "Tuyến dầu và tuyến mồ hôi nằm ở lớp nào?",
      options: ["Biểu bì", "Trung bì", "Hạ bì"],
      why: "Trung bì chứa mạch máu, đầu dây thần kinh, tuyến dầu và tuyến mồ hôi."
    },
    answer: 1
  },
  {
    link: "science.html#layers",
    en: {
      q: "Which layer helps store energy and connects your skin to muscles and bones?",
      options: ["Epidermis", "Dermis", "Hypodermis"],
      why: "The hypodermis is the deepest layer. It stores energy and connects the skin to what lies underneath."
    },
    vi: {
      q: "Lớp nào giúp dự trữ năng lượng và nối da với cơ và xương?",
      options: ["Biểu bì", "Trung bì", "Hạ bì"],
      why: "Hạ bì là lớp sâu nhất. Lớp này dự trữ năng lượng và nối da với phần bên dưới."
    },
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
      why: "Melanin gives skin its color and helps protect it from the sun, but it cannot block all of the sun's effects on its own."
    },
    vi: {
      q: "Melanin có tác dụng gì?",
      options: [
        "Tạo màu da và giúp che chắn da khỏi ánh nắng",
        "Giữ nước bên trong cơ thể",
        "Gửi tín hiệu lên não"
      ],
      why: "Melanin tạo màu da và giúp che chắn da khỏi ánh nắng, nhưng tự nó không thể chặn hết tác động của ánh nắng."
    },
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
      why: "Ingredients are generally listed from most to least. If an advertised ingredient is near the end, there may be very little of it."
    },
    vi: {
      q: "Trên nhãn sản phẩm chăm sóc da, thành phần thường được xếp…",
      options: [
        "Theo thứ tự bảng chữ cái",
        "Từ nhiều đến ít",
        "Từ đắt đến rẻ"
      ],
      why: "Thành phần thường được xếp từ nhiều đến ít. Nếu thành phần được quảng cáo nằm gần cuối danh sách, có thể sản phẩm chỉ chứa rất ít chất đó."
    },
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
      why: "There is no federal standard or definition for “hypoallergenic” in the U.S. Even products with this label can still cause a reaction."
    },
    vi: {
      q: "Một sản phẩm ghi “hypoallergenic”. Theo FDA, chữ này có nghĩa là gì?",
      options: [
        "Đã được kiểm nghiệm và sẽ không bao giờ gây phản ứng",
        "Được chứng nhận dành cho da nhạy cảm",
        "Không có tiêu chuẩn chung nào, mỗi công ty tự quyết định"
      ],
      why: "Ở Mỹ không có tiêu chuẩn hay định nghĩa chung nào cho chữ “hypoallergenic”. Sản phẩm ghi chữ này vẫn có thể gây phản ứng."
    },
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
      why: "Broad spectrum sunscreen helps protect against both UVA and UVB rays. Not every sunscreen is broad spectrum, so look for these words."
    },
    vi: {
      q: "Chữ “broad spectrum” trên kem chống nắng có nghĩa là gì?",
      options: [
        "Bảo vệ khỏi cả tia UVA và UVB",
        "Chống nước hoàn toàn",
        "Hiệu quả cả ngày, không cần thoa lại"
      ],
      why: "Kem chống nắng phổ rộng giúp bảo vệ khỏi cả tia UVA và UVB. Không phải kem nào cũng là phổ rộng, nên hãy tìm chữ này trên nhãn."
    },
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
      why: "SPF mainly tells how well a sunscreen protects against UVB rays. It is not a number of hours, and it is not a percentage."
    },
    vi: {
      q: "SPF 50 có nghĩa là gì?",
      options: [
        "Được ở ngoài nắng 50 giờ",
        "Chặn đúng 50% ánh nắng",
        "Chủ yếu cho biết mức bảo vệ khỏi tia UVB"
      ],
      why: "SPF chủ yếu cho biết mức bảo vệ khỏi tia UVB. SPF không phải là số giờ, và cũng không phải là phần trăm."
    },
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
      why: "Test on a small area that won't be rubbed or washed off, twice a day for 7 to 10 days. If your skin reacts, wash it off and stop using it."
    },
    vi: {
      q: "Học viện Da liễu Hoa Kỳ khuyên thử sản phẩm mới bằng cách thoa…",
      options: [
        "Lên cả mặt một lần để xem thế nào",
        "Ngày 2 lần lên một vùng da nhỏ, như khuỷu tay trong, trong 7 đến 10 ngày",
        "Chỉ khi nhãn ghi “natural” (tự nhiên)"
      ],
      why: "Thử trên vùng da nhỏ không dễ bị cọ xát hay rửa trôi, ngày 2 lần, trong 7 đến 10 ngày. Nếu da có phản ứng, hãy rửa sạch và ngừng dùng."
    },
    answer: 1
  }
];

const TEXT = {
  en: {
    progress: (n, total) => `Question ${n} of ${total}`,
    correct: "That's right!",
    incorrect: "Not quite.",
    answerIs: "The answer is:",
    learnMore: "Read more on the Science page",
    next: "Next question",
    seeScore: "See my score",
    scoreTitle: (s, total) => `You got ${s} out of ${total}`,
    scoreGreat: "Amazing! You really know what lies beneath the surface.",
    scoreGood: "Nice work! A quick look at the Science page will fill in the rest.",
    scoreStart: "Every expert starts somewhere. The Science page is a great place to begin.",
    reminder: "This quiz is for learning, not medical advice. For questions about your own skin, talk with a doctor or a board-certified dermatologist.",
    again: "Try again",
    toScience: "Go to the Science page"
  },
  vi: {
    progress: (n, total) => `Câu ${n} / ${total}`,
    correct: "Chính xác!",
    incorrect: "Chưa đúng rồi.",
    answerIs: "Đáp án đúng là:",
    learnMore: "Đọc thêm ở trang Khoa học",
    next: "Câu tiếp theo",
    seeScore: "Xem điểm của mình",
    scoreTitle: (s, total) => `Bạn trả lời đúng ${s} / ${total} câu`,
    scoreGreat: "Tuyệt vời! Bạn thật sự hiểu những gì nằm bên dưới bề mặt.",
    scoreGood: "Làm tốt lắm! Đọc nhanh trang Khoa học là bạn sẽ nắm hết phần còn lại.",
    scoreStart: "Ai cũng phải bắt đầu từ đâu đó. Trang Khoa học là nơi tuyệt vời để bắt đầu.",
    reminder: "Quiz này để học hỏi, không phải lời khuyên y tế. Nếu có thắc mắc về làn da của chính mình, hãy hỏi bác sĩ hoặc bác sĩ da liễu.",
    again: "Làm lại",
    toScience: "Đến trang Khoa học"
  }
};

const state = { index: 0, score: 0, chosen: null, finished: false };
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

function render() {
  const L = lang();
  const t = TEXT[L];
  box.innerHTML = "";

  if (state.finished) {
    const total = QUESTIONS.length;
    box.appendChild(el("p", "quiz-progress", t.progress(total, total)));
    box.appendChild(el("h2", "quiz-question", t.scoreTitle(state.score, total)));
    const msg = state.score >= total - 1 ? t.scoreGreat : state.score >= total / 2 ? t.scoreGood : t.scoreStart;
    box.appendChild(el("p", "quiz-score-text", msg));
    box.appendChild(el("p", "quiz-reminder", t.reminder));

    const actions = el("div", "quiz-actions");
    const again = el("button", "quiz-button", t.again);
    again.type = "button";
    again.addEventListener("click", () => {
      state.index = 0; state.score = 0; state.chosen = null; state.finished = false;
      render();
      box.focus();
    });
    const link = el("a", "quiz-link", t.toScience);
    link.href = "science.html";
    actions.append(again, link);
    box.appendChild(actions);
    return;
  }

  const item = QUESTIONS[state.index];
  const content = item[L];

  box.appendChild(el("p", "quiz-progress", t.progress(state.index + 1, QUESTIONS.length)));
  const bar = el("div", "quiz-bar");
  const fill = el("div", "quiz-bar-fill");
  fill.style.width = `${(state.index / QUESTIONS.length) * 100}%`;
  bar.appendChild(fill);
  box.appendChild(bar);

  box.appendChild(el("h2", "quiz-question", content.q));

  const list = el("div", "quiz-options");
  content.options.forEach((label, i) => {
    const btn = el("button", "quiz-option", label);
    btn.type = "button";
    if (state.chosen !== null) {
      btn.disabled = true;
      if (i === item.answer) btn.classList.add("is-correct");
      else if (i === state.chosen) btn.classList.add("is-wrong");
    }
    btn.addEventListener("click", () => {
      if (state.chosen !== null) return;
      state.chosen = i;
      if (i === item.answer) state.score += 1;
      render();
      const fb = box.querySelector(".quiz-feedback");
      if (fb) fb.focus();
    });
    list.appendChild(btn);
  });
  box.appendChild(list);

  if (state.chosen !== null) {
    const right = state.chosen === item.answer;
    const fb = el("div", "quiz-feedback " + (right ? "is-correct" : "is-wrong"));
    fb.tabIndex = -1;
    fb.appendChild(el("p", "quiz-verdict", right ? t.correct : t.incorrect));
    if (!right) {
      fb.appendChild(el("p", "quiz-answer", `${t.answerIs} ${content.options[item.answer]}`));
    }
    fb.appendChild(el("p", null, content.why));
    const more = el("a", "quiz-more", t.learnMore + " →");
    more.href = item.link;
    fb.appendChild(more);
    box.appendChild(fb);

    const last = state.index === QUESTIONS.length - 1;
    const next = el("button", "quiz-button", last ? t.seeScore : t.next);
    next.type = "button";
    next.addEventListener("click", () => {
      if (last) state.finished = true;
      else { state.index += 1; state.chosen = null; }
      render();
      box.focus();
    });
    box.appendChild(next);
  }
}

// Redraw when the visitor switches language
new MutationObserver(render).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"]
});

render();
