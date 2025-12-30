const questions = [
  {
    question: "HTML nimani anglatadi?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark Language",
      "Home Tool Markup Language"
    ],
    correct: 0
  },
  {
    question: "CSS nimaga kerak?",
    answers: [
      "Ma'lumot saqlash",
      "Dizayn berish",
      "Server yaratish",
      "Hisoblash"
    ],
    correct: 1
  },
  {
    question: "JavaScript nima?",
    answers: [
      "Dasturlash tili",
      "Brauzer",
      "Database",
      "Framework"
    ],
    correct: 0
  }
];

let index = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answerBtns = document.querySelectorAll(".answer");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  const q = questions[index];
  questionEl.textContent = q.question;
  answerBtns.forEach((btn, i) => {
    btn.textContent = q.answers[i];
    btn.style.background = "";
    btn.disabled = false;
  });
  resultEl.textContent = "";
}

answerBtns.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    answerBtns.forEach(b => b.disabled = true);

    if (i === questions[index].correct) {
      btn.style.background = "lightgreen";
      score++;
    } else {
      btn.style.background = "salmon";
    }
  });
});

nextBtn.addEventListener("click", () => {
  index++;
  if (index < questions.length) {
    loadQuestion();
  } else {
    questionEl.textContent = "Test tugadi!";
    document.querySelector(".answers").style.display = "none";
    nextBtn.style.display = "none";
    resultEl.textContent = `Natija: ${score} / ${questions.length}`;
  }
});

loadQuestion();
