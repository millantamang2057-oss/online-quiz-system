// A file preview has no Flask server to handle the dashboard route.
if (window.location.protocol === "file:") {
  document.getElementById("adminSignIn").href =
    "https://online-quiz-system-sooty-nine.vercel.app/dashboard";
}

// ========================================
// 1. Quiz Questions Array
// ========================================
// Each answer is the position of the correct option, counting from zero.
const questionBank = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language",
    ],
    answer: 0,
  },

  {
    question: "Which language is used to style a website?",
    options: ["HTML", "Python", "CSS", "SQL"],
    answer: 2,
  },

  {
    question: "Which HTML tag creates a hyperlink?",
    options: ["<p>", "<a>", "<h1>", "<div>"],
    answer: 1,
  },

  {
    question: "Which HTML tag displays an image?",
    options: ["<img>", "<image>", "<src>", "<picture-src>"],
    answer: 0,
  },

  {
    question: "Which CSS property changes text color?",
    options: ["background", "font-size", "text-style", "color"],
    answer: 3,
  },

  {
    question: "Which tag creates an unordered list?",
    options: ["<ol>", "<li>", "<ul>", "<table>"],
    answer: 2,
  },

  {
    question: "Which tag creates a table row?",
    options: ["<td>", "<tr>", "<th>", "<table>"],
    answer: 1,
  },

  {
    question: "Which input type allows one choice in a group?",
    options: ["checkbox", "text", "radio", "password"],
    answer: 2,
  },

  {
    question: "Which language adds interactivity to websites?",
    options: ["CSS", "HTML", "SQL", "JavaScript"],
    answer: 3,
  },

  {
    question: "Which keyword declares a reassignable block-scoped variable?",
    options: ["let", "const", "return", "function"],
    answer: 0,
  },
];

// ========================================
// 2. Quiz Variables
// ========================================
let questions = [];
let currentQuestion = 0;

let studentName = "";

let studentId = "";

let selectedAnswers = [];

const quizDurationMs = 10 * 60 * 1000;
let deadline;

let timerInterval;

let quizFinished = false;

// ========================================
// 3. Access HTML Elements
// ========================================

const registrationSection = document.getElementById("registrationSection");

const quizSection = document.getElementById("quizSection");

const resultSection = document.getElementById("resultSection");

const studentForm = document.getElementById("studentForm");

const questionNumber = document.getElementById("questionNumber");

const questionText = document.getElementById("questionText");

const optionsContainer = document.getElementById("optionsContainer");

const progressBar = document.getElementById("progressBar");

const answeredCount = document.getElementById("answeredCount");

const timer = document.getElementById("timer");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const submitBtn = document.getElementById("submitBtn");

const restartBtn = document.getElementById("restartBtn");

// ========================================
// 4. Start Quiz
// ========================================

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  studentName = document.getElementById("studentName").value.trim();

  studentId = document.getElementById("studentId").value.trim();

  if (studentName === "" || studentId === "") {
    alert("Please enter your name and student ID.");

    return;
  }

  // Make a fresh copy and shuffle it once for this quiz attempt.
  questions = [...questionBank];

  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }

  currentQuestion = 0;
  // Keep one choice per shuffled question so students can go back and change an answer.
  selectedAnswers = new Array(questions.length).fill(null);

  quizFinished = false;

  registrationSection.classList.add("hidden");

  resultSection.classList.add("hidden");

  quizSection.classList.remove("hidden");

  showQuestion();

  startTimer();
});

// ========================================
// 5. Display Current Question
// ========================================

function showQuestion() {
  const question = questions[currentQuestion];

  questionNumber.textContent =
    "Question " + (currentQuestion + 1) + " of " + questions.length;

  questionText.textContent = question.question;

  optionsContainer.innerHTML = "";

  question.options.forEach(function (option, index) {
    const label = document.createElement("label");

    label.className = "option";

    const radio = document.createElement("input");

    radio.type = "radio";

    radio.name = "answer";

    radio.value = index;

    // Restore previously selected answer

    if (selectedAnswers[currentQuestion] === index) {
      radio.checked = true;
    }

    // Save selected answer

    radio.addEventListener("change", function () {
      if (Date.now() >= deadline) {
        updateTimer();
        return;
      }

      selectedAnswers[currentQuestion] = index;

      updateAnsweredCount();
    });

    label.appendChild(radio);

    label.appendChild(document.createTextNode(option));

    optionsContainer.appendChild(label);
  });

  // Disable Previous on first question

  prevBtn.disabled = currentQuestion === 0;

  // Disable Next on last question

  nextBtn.disabled = currentQuestion === questions.length - 1;

  updateProgress();

  updateAnsweredCount();
}

// ========================================
// 6. Next Button
// ========================================

nextBtn.addEventListener("click", function () {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;

    showQuestion();
  }
});

// ========================================
// 7. Previous Button
// ========================================

prevBtn.addEventListener("click", function () {
  if (currentQuestion > 0) {
    currentQuestion--;

    showQuestion();
  }
});

// ========================================
// 8. Progress Bar
// ========================================

function updateProgress() {
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  progressBar.style.width = progress + "%";
}

// ========================================
// 9. Count Answered Questions
// ========================================

function updateAnsweredCount() {
  const answered = selectedAnswers.filter(function (answer) {
    return answer !== null;
  }).length;

  answeredCount.textContent =
    answered + " of " + questions.length + " questions answered";
}

// ========================================
// 10. Countdown Timer
// ========================================

function startTimer() {
  clearInterval(timerInterval);

  // Use a fixed finish time so switching browser tabs does not extend the quiz.
  deadline = Date.now() + quizDurationMs;
  timerInterval = setInterval(updateTimer, 1000);
  updateTimer();
}

document.addEventListener("visibilitychange", function () {
  if (!document.hidden && !quizSection.classList.contains("hidden")) {
    updateTimer();
  }
});

function updateTimer() {
  const timeLeft = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const minutes = Math.floor(timeLeft / 60);

  const seconds = timeLeft % 60;

  timer.textContent =
    "Time Left: " +
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0");

  if (timeLeft === 0) {
    finishQuiz();
  }
}

// ========================================
// 11. Submit Quiz
// ========================================

submitBtn.addEventListener("click", function () {
  const unanswered = selectedAnswers.filter(function (answer) {
    return answer === null;
  }).length;

  let message = "Are you sure you want to submit?";

  if (unanswered > 0) {
    message =
      "You have " + unanswered + " unanswered questions. Submit anyway?";
  }

  if (confirm(message)) {
    finishQuiz();
  }
});

// ========================================
// 12. Calculate Final Result
// ========================================

function finishQuiz() {
  // The timer and Submit button share this function. Only finish the attempt once.
  if (quizFinished) {
    return;
  }

  quizFinished = true;

  clearInterval(timerInterval);

  let score = 0;

  let incorrect = 0;

  let unanswered = 0;

  // Award one point per match and count skipped questions separately for the review.
  for (let i = 0; i < questions.length; i++) {
    if (selectedAnswers[i] === null) {
      unanswered++;
    } else if (selectedAnswers[i] === questions[i].answer) {
      score++;
    } else {
      incorrect++;
    }
  }

  const percentage = (score / questions.length) * 100;

  quizSection.classList.add("hidden");

  resultSection.classList.remove("hidden");

  document.getElementById("resultName").textContent = studentName;

  document.getElementById("resultId").textContent = studentId;

  document.getElementById("correctAnswers").textContent = score;

  document.getElementById("incorrectAnswers").textContent = incorrect;

  document.getElementById("unansweredQuestions").textContent = unanswered;

  document.getElementById("percentage").textContent =
    percentage.toFixed(0) + "%";

  const resultStatus = document.getElementById("resultStatus");

  if (score >= 6) {
    resultStatus.textContent = "PASS";

    resultStatus.className = "pass";
  } else {
    resultStatus.textContent = "FAIL";

    resultStatus.className = "fail";
  }

  const heading = document.getElementById("resultHeading");
  heading.textContent = `Your score: ${score} out of ${questions.length} (${percentage.toFixed(0)}%) — ${resultStatus.textContent}`;
  showAnswerReview();
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: "start" });
  restartBtn.disabled = true;
  saveQuizResult(score).finally(() => {
    restartBtn.disabled = false;
  });
}

// ========================================
// 13. Review Correct Answers
// ========================================

function showAnswerReview() {
  const review = document.getElementById("answerReview");

  review.innerHTML = "";

  questions.forEach(function (question, index) {
    const item = document.createElement("div");

    item.className = "review-item";

    const heading = document.createElement("h4");

    heading.textContent = index + 1 + ". " + question.question;

    const userAnswer = document.createElement("p");

    const correctAnswer = document.createElement("p");

    if (selectedAnswers[index] === null) {
      userAnswer.textContent = "Your Answer: Not Answered";

      item.classList.add("unanswered");
    } else {
      userAnswer.textContent =
        "Your Answer: " + question.options[selectedAnswers[index]];

      if (selectedAnswers[index] === question.answer) {
        item.classList.add("correct");
      } else {
        item.classList.add("incorrect");
      }
    }

    correctAnswer.textContent =
      "Correct Answer: " + question.options[question.answer];

    correctAnswer.className = "pass";

    item.appendChild(heading);

    item.appendChild(userAnswer);

    item.appendChild(correctAnswer);

    review.appendChild(item);
  });
}

// ========================================
// 14. Restart Quiz
// ========================================

restartBtn.addEventListener("click", function () {
  clearInterval(timerInterval);

  studentForm.reset();

  currentQuestion = 0;

  studentName = "";

  studentId = "";

  selectedAnswers = [];

  quizFinished = false;

  resultSection.classList.add("hidden");

  quizSection.classList.add("hidden");

  registrationSection.classList.remove("hidden");
});

// ========================================
// 15. Send the score to Flask. Its database connection determines where the attempt is saved.
// ========================================

async function saveQuizResult(score) {
  const status = document.getElementById("saveStatus");
  status.textContent = "Saving your result…";
  try {
    const response = await fetch("/save_result", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        student_name: studentName,
        student_id: studentId,
        score: score,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      status.textContent = "Your quiz result has been saved.";
    } else {
      status.textContent = "Result could not be saved: " + data.message;
    }
  } catch (error) {
    console.error("Database error:", error);
    status.textContent = "Unable to confirm that your result was saved.";
  }
}
