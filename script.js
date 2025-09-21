// Quiz App
const quiz = [
  {
    q: "What is the unit of force?",
    choices: ["Watt", "Newton", "Joule", "Pascal"],
    answer: 1,
  },
  {
    q: "Speed of light in vacuum is approximately:",
    choices: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10⁵ km/s", "Both a and c"],
    answer: 3,
  },
  {
    q: "Which law explains relationship between current, voltage, and resistance?",
    choices: ["Newton’s Law", "Ohm’s Law", "Coulomb’s Law", "Faraday’s Law"],
    answer: 1,
  },
  {
    q: "Derivative of sin(x) is:",
    choices: ["cos(x)", "-cos(x)", "-sin(x)", "tan(x)"],
    answer: 0,
  },
  {
    q: "The value of π is approximately:",
    choices: ["2.14", "3.14", "3.41", "4.13"],
    answer: 1,
  },
  {
    q: "If x² = 49, then x = ?",
    choices: ["±7", "7 only", "-7 only", "0"],
    answer: 0,
  },
  {
    q: "H₂O is the chemical formula for:",
    choices: ["Oxygen", "Water", "Hydrogen Peroxide", "Hydroxide"],
    answer: 1,
  },
  {
    q: "Which gas is known as 'Laughing Gas'?",
    choices: ["N₂", "CO₂", "N₂O", "O₂"],
    answer: 2,
  },
  {
    q: "pH value of a neutral solution at 25°C is:",
    choices: ["0", "7", "14", "1"],
    answer: 1,
  },
  {
    q: "The powerhouse of the cell is:",
    choices: ["Nucleus", "Ribosome", "Mitochondria", "Cytoplasm"],
    answer: 2,
  },
  {
    q: "Which planet is known as the Red Planet?",
    choices: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: 1,
  },
  {
    q: "Which language runs in a web browser?",
    choices: ["Java", "C", "Python", "JavaScript"],
    answer: 3,
  },
  {
    q: "What does CSS stand for?",
    choices: [
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets",
    ],
    answer: 0,
  },
  {
    q: "Which HTML tag is used for images?",
    choices: ["<link>", "<img>", "<picture>", "<script>"],
    answer: 1,
  },
  {
    q: "Which company developed the React library?",
    choices: ["Google", "Facebook", "Microsoft", "Apple"],
    answer: 1,
  },
  {
    q: "Which is the largest planet in our solar system?",
    choices: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: 2,
  },
  {
    q: "Who is known as the 'Father of Computer'?",
    choices: [
      "Albert Einstein",
      "Charles Babbage",
      "Isaac Newton",
      "Galileo Galilei",
    ],
    answer: 1,
  },
  {
    q: "The Great Wall of China is approximately how long?",
    choices: ["5,000 km", "13,000 km", "20,000 km", "25,000 km"],
    answer: 1,
  },
  {
    q: "The currency of Japan is:",
    choices: ["Yen", "Won", "Dollar", "Yuan"],
    answer: 0,
  },
  {
    q: "Who was the first person to step on the Moon?",
    choices: [
      "Yuri Gagarin",
      "Neil Armstrong",
      "Buzz Aldrin",
      "Michael Collins",
    ],
    answer: 1,
  },
];

// State
let currentIndex = 0;
let score = 0;
let userName = "";
const wrongAnswers = [];

// DOM
const welcome = document.getElementById("welcome");
const startBtn = document.getElementById("startBtn");
const usernameInput = document.getElementById("username");

const quizPanel = document.getElementById("quizPanel");
const questionBox = document.getElementById("questionBox");
const optionsWrap = document.getElementById("options");
const currentEl = document.getElementById("current");
const totalEl = document.getElementById("total");
const greetEl = document.getElementById("greet");
const nextBtn = document.getElementById("nextBtn");

const resultPanel = document.getElementById("resultPanel");
const scoreText = document.getElementById("scoreText");
const commentText = document.getElementById("commentText");
const wrongList = document.getElementById("wrongList");
const restartBtn = document.getElementById("restartBtn");

totalEl.innerText = quiz.length;

// Start quiz
startBtn.addEventListener("click", startQuiz);
usernameInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") startQuiz();
});

function startQuiz() {
  const val = usernameInput.value.trim();
  if (!val) {
    usernameInput.focus();
    return alert("Please enter your name");
  }
  userName = val;
  welcome.classList.add("hidden");
  quizPanel.classList.remove("hidden");
  greetEl.textContent = `Hi, ${userName}!`;
  renderQuestion();
}

// Render
function renderQuestion() {
  // reset next
  nextBtn.disabled = true;
  currentEl.innerText = currentIndex + 1;
  const item = quiz[currentIndex];
  questionBox.textContent = item.q;

  optionsWrap.innerHTML = "";
  item.choices.forEach((choice, idx) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.type = "button";
    btn.innerText = choice;
    btn.dataset.index = idx;
    btn.onclick = () => selectOption(btn, idx);
    // keyboard focus
    btn.addEventListener("keyup", (e) => {
      if (e.key === "Enter") btn.click();
    });
    optionsWrap.appendChild(btn);
  });
}

// When user selects
function selectOption(btn, idx) {
  const all = optionsWrap.querySelectorAll(".option");
  all.forEach((b) => {
    b.disabled = true;
    b.classList.add("dim");
  });

  const correctIdx = quiz[currentIndex].answer;
  if (idx === correctIdx) {
    btn.classList.remove("dim");
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.remove("dim");
    btn.classList.add("wrong");
    const correctBtn = [...all].find(
      (b) => Number(b.dataset.index) === correctIdx
    );
    if (correctBtn) {
      correctBtn.classList.remove("dim");
      correctBtn.classList.add("correct");
    }
    wrongAnswers.push({ index: currentIndex, selected: idx });
  }
  nextBtn.disabled = false;
}

// Next button
nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= quiz.length) showResults();
  else renderQuestion();
});

// Show results
function showResults() {
  quizPanel.classList.add("hidden");
  resultPanel.classList.remove("hidden");

  scoreText.innerText = `${userName}, you scored ${score} out of ${quiz.length}`;
  const pct = (score / quiz.length) * 100;
  let comment = "";
  if (pct === 100) comment = "Perfect! You nailed it 🎉";
  else if (pct >= 80) comment = "Excellent work!";
  else if (pct >= 50) comment = "Good attempt — keep practicing!";
  else comment = "Keep learning — you can do it!";

  commentText.innerText = comment;

  // list wrong answers
  wrongList.innerHTML = "";
  if (wrongAnswers.length === 0) {
    wrongList.innerHTML = "<li>All correct — great job!</li>";
  } else {
    wrongAnswers.forEach((w) => {
      const q = quiz[w.index];
      const li = document.createElement("li");
      li.innerHTML = `<strong>Q:</strong> ${q.q}<br>
                      <strong>Your:</strong> ${q.choices[w.selected] || "—"}<br>
                      <strong>Correct:</strong> ${q.choices[q.answer]}`;
      wrongList.appendChild(li);
    });
  }
}

// Restart
restartBtn.addEventListener("click", () => {
  // reset state
  currentIndex = 0;
  score = 0;
  wrongAnswers.length = 0;
  userName = "";
  usernameInput.value = "";
  resultPanel.classList.add("hidden");
  welcome.classList.remove("hidden");
  quizPanel.classList.add("hidden");
  totalEl.innerText = quiz.length;
});
