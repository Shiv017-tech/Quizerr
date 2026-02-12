const questions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Central Style Sheet", "Cascading Style Sheets", "Computer Style Sheet", "Colorful Style Sheet"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "What does HTML stand for?",
    options: ["Hypertext Markup Language", "Hyperloop Machine Language", "Hyper Tool Markup Language", "Home Tool Markup Language"],
    answer: "Hypertext Markup Language"
  }
];

let current = 0, score = 0, time = 30, timer;

const qEl = document.getElementById("question");
const optEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const timerEl = document.getElementById("timer");
const progressFill = document.getElementById("progressFill");

function startTimer() {
  timer = setInterval(() => {
    time--;
    timerEl.textContent = time + "s";
    if (time <= 0) endQuiz();
  }, 1000);
}

function loadQuestion() {
  const q = questions[current];
  qEl.textContent = q.question;
  optEl.innerHTML = "";

  progressFill.style.width = ((current) / questions.length) * 100 + "%";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(btn, opt);
    optEl.appendChild(btn);
  });
}

function checkAnswer(btn, selected) {
  const correct = questions[current].answer;
  [...optEl.children].forEach(b => b.disabled = true);

  if (selected === correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    [...optEl.children].forEach(b => {
      if (b.textContent === correct) b.classList.add("correct");
    });
  }
}

nextBtn.onclick = () => {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
};

function endQuiz() {
  clearInterval(timer);
  document.querySelector(".card").classList.add("hide");
  document.getElementById("result").classList.remove("hide");
  document.getElementById("score").textContent = `${score} / ${questions.length}`;
}

startTimer();
loadQuestion();
