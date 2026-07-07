// Global state
const appState = {
  user: null,
  currentScreen: "home",
  currentCategory: null,
  currentQuizIndex: 0,
  userAnswers: {},
  startTime: null,
  endTime: null,
  timerInterval: null,
  isQuizActive: false,
};

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  loadUser();
  initializeCategories();
  updateStats();
});

// User Management
function loadUser() {
  const saved = localStorage.getItem("martvisUser");
  if (saved) {
    appState.user = JSON.parse(saved);
    updateUserMenu();
  } else {
    showAuthModal();
  }
}

function saveUser() {
  localStorage.setItem("martvisUser", JSON.stringify(appState.user));
  updateUserMenu();
}

function handleRegister(event) {
  event.preventDefault();

  const name = document.getElementById("registerName").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;
  const confirm = document.getElementById("registerPasswordConfirm").value;

  if (password !== confirm) {
    alert("პაროლი არ ემთხვევა");
    return;
  }

  const users = JSON.parse(localStorage.getItem("martvisUsers") || "{}");
  if (users[email]) {
    alert("ამ იმეილით უკვე დარეგისტრირებული ხართ");
    return;
  }

  users[email] = { name, email, password };
  localStorage.setItem("martvisUsers", JSON.stringify(users));

  appState.user = {
    name,
    email,
    createdAt: new Date().toISOString(),
    progress: {},
  };
  saveUser();
  closeAuthModal();
}

function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("martvisUsers") || "{}");

  if (!users[email] || users[email].password !== password) {
    alert("არასწორი იმეილი ან პაროლი");
    return;
  }

  appState.user = {
    name: users[email].name,
    email,
    lastLogin: new Date().toISOString(),
    progress: JSON.parse(localStorage.getItem(`progress_${email}`) || "{}"),
  };
  saveUser();
  closeAuthModal();
}

function handleLogout() {
  if (confirm("გსურთ გამოსვლა?")) {
    appState.user = null;
    localStorage.removeItem("martvisUser");
    appState.currentScreen = "home";
    showAuthModal();
  }
}

function updateUserMenu() {
  const userInfo = document.querySelector(".user-info");
  if (appState.user) {
    userInfo.innerHTML = `
            <p><strong>${appState.user.name}</strong></p>
            <p style="font-size: 0.9rem; opacity: 0.8;">${appState.user.email}</p>
        `;
  }
}

function toggleUserMenu() {
  const menu = document.getElementById("userMenu");
  menu.classList.toggle("active");
}

function showAuthModal() {
  document.getElementById("authModal").classList.add("active");
}

function closeAuthModal() {
  document.getElementById("authModal").classList.remove("active");
}

function switchTab(tab) {
  document
    .querySelectorAll(".tab-content")
    .forEach((el) => el.classList.remove("active"));
  document
    .querySelectorAll(".tab-button")
    .forEach((el) => el.classList.remove("active"));

  document.getElementById(tab + "Tab").classList.add("active");
  event.target.classList.add("active");
}

// Screen Management
function showScreen(screenId) {
  document
    .querySelectorAll(".screen")
    .forEach((el) => el.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
  appState.currentScreen = screenId;
}

function showHome() {
  if (appState.isQuizActive) {
    if (!confirm("ტესტი ჩამატებული კითხვებით დაკარგდება. გსურთ გაგრძელება?")) {
      return;
    }
  }
  appState.isQuizActive = false;
  stopTimer();
  initializeCategories();
  showScreen("homeScreen");
}

function showProgress() {
  loadProgress();
  showScreen("progressScreen");
}

function showStats() {
  loadStats();
  showScreen("statsScreen");
}

// Categories
function initializeCategories() {
  const container = document.getElementById("categoriesGrid");
  container.innerHTML = "";

  CATEGORIES.forEach((category) => {
    const card = document.createElement("div");
    card.className = "category-card";
    card.onclick = () => startQuiz(category.id);

    card.innerHTML = `
            <div class="category-icon">${category.icon}</div>
            <h3>${category.name}</h3>
            <p>${category.description}</p>
            <div class="question-count">${category.questions.length} კითხვა</div>
        `;

    container.appendChild(card);
  });
}

// Quiz Management
function startQuiz(categoryId) {
  const category = CATEGORIES.find((c) => c.id === categoryId);
  if (!category) return;

  appState.currentCategory = category;
  appState.currentQuizIndex = 0;
  appState.userAnswers = {};
  appState.startTime = Date.now();
  appState.isQuizActive = true;

  document.getElementById("categoryTitle").textContent = category.name;
  document.getElementById("totalQuestions2").textContent =
    category.questions.length;

  loadQuestion();
  startTimer();
  showScreen("quizScreen");
}

function loadQuestion() {
  const category = appState.currentCategory;
  const question = category.questions[appState.currentQuizIndex];

  document.getElementById("questionNumber").textContent =
    appState.currentQuizIndex + 1;
  document.getElementById("questionText").textContent = question.text;

  const answersContainer = document.getElementById("answersContainer");
  answersContainer.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const label = document.createElement("label");
    label.className = "answer-option";

    const saved = appState.userAnswers[appState.currentQuizIndex];
    if (saved === index) {
      label.classList.add("selected");
    }

    label.innerHTML = `
            <input type="radio" name="answer" value="${index}" ${saved === index ? "checked" : ""}>
            <span>${answer}</span>
        `;

    label.addEventListener("change", (e) => {
      appState.userAnswers[appState.currentQuizIndex] = parseInt(
        e.target.value,
      );
    });

    answersContainer.appendChild(label);
  });

  updateProgressBar();
}

function updateProgressBar() {
  const category = appState.currentCategory;
  const progress =
    ((appState.currentQuizIndex + 1) / category.questions.length) * 100;
  document.getElementById("progressFill").style.width = progress + "%";
}

function nextQuestion() {
  const category = appState.currentCategory;
  if (appState.currentQuizIndex < category.questions.length - 1) {
    appState.currentQuizIndex++;
    loadQuestion();
  }
}

function previousQuestion() {
  if (appState.currentQuizIndex > 0) {
    appState.currentQuizIndex--;
    loadQuestion();
  }
}

function finishQuiz() {
  if (!confirm("გსურთ ტესტის დასრულება?")) {
    return;
  }

  appState.endTime = Date.now();
  appState.isQuizActive = false;
  stopTimer();

  const results = calculateResults();
  showResults(results);
  saveProgress(results);
}

function calculateResults() {
  const category = appState.currentCategory;
  let correct = 0;

  category.questions.forEach((question, index) => {
    const userAnswer = appState.userAnswers[index];
    if (userAnswer !== undefined && userAnswer === question.correctAnswer) {
      correct++;
    }
  });

  const total = category.questions.length;
  const percentage = Math.round((correct / total) * 100);
  const time = Math.round((appState.endTime - appState.startTime) / 1000);

  return {
    category: category.name,
    categoryId: category.id,
    correct,
    total,
    percentage,
    time,
    date: new Date().toISOString(),
    answers: { ...appState.userAnswers },
  };
}

function showResults(results) {
  const percentage = results.percentage;
  const minPass = 60;

  document.getElementById("finalScore").textContent = percentage + "%";
  document.getElementById("correctCount").textContent = results.correct;
  document.getElementById("incorrectCount").textContent =
    results.total - results.correct;
  document.getElementById("totalTime").textContent = formatTime(results.time);
  document.getElementById("resultCategory").textContent = results.category;

  const messageEl = document.getElementById("resultMessage");
  if (percentage >= minPass) {
    messageEl.className = "result-message";
    messageEl.style.background = "#d4edda";
    messageEl.style.borderLeftColor = "#27AE60";
    messageEl.innerHTML = `
            <strong style="color: #27AE60;">🎉 გილოცავთ!</strong><br>
            თქვენ წარმატებით გაიარეთ ტესტი ${percentage}% შედეგით.
        `;
  } else {
    messageEl.className = "result-message";
    messageEl.style.background = "#f8d7da";
    messageEl.style.borderLeftColor = "#E74C3C";
    messageEl.innerHTML = `
            <strong style="color: #E74C3C;">⚠️ ცდა ვერ გაიარეთ</strong><br>
            თქვენ გიკრიტიკეს ${percentage}%. აუცილებელია მინიმუმ ${minPass}% სწორი პასუხი.
        `;
  }

  showScreen("resultsScreen");
}

function retryQuiz() {
  startQuiz(appState.currentCategory.id);
}

function reviewAnswers() {
  const category = appState.currentCategory;
  const container = document.getElementById("reviewContainer");
  container.innerHTML = "";

  category.questions.forEach((question, index) => {
    const userAnswer = appState.userAnswers[index];
    const isCorrect = userAnswer === question.correctAnswer;

    const item = document.createElement("div");
    item.className = `review-item ${isCorrect ? "correct" : "incorrect"}`;

    const reviewQuestion = document.createElement("div");
    reviewQuestion.className = "review-question";
    reviewQuestion.textContent = `${index + 1}. ${question.text}`;

    item.appendChild(reviewQuestion);

    question.answers.forEach((answer, answerIndex) => {
      const answerDiv = document.createElement("div");
      answerDiv.className = "review-answer";

      if (answerIndex === userAnswer) {
        answerDiv.className += " user-answer";
        answerDiv.innerHTML = `<strong>თქვენი პასუხი:</strong> ${answer}`;
      } else if (answerIndex === question.correctAnswer) {
        answerDiv.className += " correct";
        answerDiv.innerHTML = `<strong>✓ სწორი პასუხი:</strong> ${answer}`;
      } else {
        return;
      }

      item.appendChild(answerDiv);
    });

    container.appendChild(item);
  });

  showScreen("reviewScreen");
}

// Progress Tracking
function saveProgress(results) {
  if (!appState.user) return;

  const email = appState.user.email;
  let progress = JSON.parse(localStorage.getItem(`progress_${email}`) || "{}");

  if (!progress[results.categoryId]) {
    progress[results.categoryId] = [];
  }

  progress[results.categoryId].push(results);
  localStorage.setItem(`progress_${email}`, JSON.stringify(progress));

  appState.user.progress = progress;
}

function loadProgress() {
  const container = document.getElementById("progressContainer");
  container.innerHTML = "";

  if (!appState.user) return;

  const email = appState.user.email;
  const progress = JSON.parse(
    localStorage.getItem(`progress_${email}`) || "{}",
  );

  CATEGORIES.forEach((category) => {
    const results = progress[category.id] || [];

    const card = document.createElement("div");
    card.className = "progress-card";

    let html = `<h3>${category.name}</h3>`;

    if (results.length === 0) {
      html +=
        '<p style="color: #7f8c8d;">ეს კატეგორია ჯერ არ არის გამოცდილი</p>';
    } else {
      const lastResult = results[results.length - 1];
      const avgPercentage = Math.round(
        results.reduce((sum, r) => sum + r.percentage, 0) / results.length,
      );

      html += `
                <div class="progress-item">
                    <span class="progress-label">სულ ცდა:</span>
                    <span class="progress-value">${results.length}</span>
                </div>
                <div class="progress-item">
                    <span class="progress-label">ბოლო შედეგი:</span>
                    <span class="progress-value">${lastResult.percentage}%</span>
                </div>
                <div class="progress-item">
                    <span class="progress-label">საშუალო შედეგი:</span>
                    <span class="progress-value">${avgPercentage}%</span>
                </div>
                <div class="progress-item">
                    <span class="progress-label">ბოლო ცდა:</span>
                    <span class="progress-value">${new Date(lastResult.date).toLocaleDateString("ka-GE")}</span>
                </div>
            `;
    }

    card.innerHTML = html;
    container.appendChild(card);
  });
}

function loadStats() {
  const container = document.getElementById("statsContainer");
  container.innerHTML = "";

  if (!appState.user) return;

  const email = appState.user.email;
  const progress = JSON.parse(
    localStorage.getItem(`progress_${email}`) || "{}",
  );

  let totalTests = 0;
  let totalCorrect = 0;
  let totalQuestions = 0;
  let bestScore = 0;

  Object.values(progress).forEach((categoryResults) => {
    categoryResults.forEach((result) => {
      totalTests++;
      totalCorrect += result.correct;
      totalQuestions += result.total;
      if (result.percentage > bestScore) {
        bestScore = result.percentage;
      }
    });
  });

  const avgScore =
    totalTests > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  const stats = [
    {
      title: "სულ ტესტი",
      value: totalTests,
      icon: "📝",
    },
    {
      title: "საშუალო შედეგი",
      value: avgScore + "%",
      icon: "📊",
    },
    {
      title: "საუკეთესო შედეგი",
      value: bestScore + "%",
      icon: "🏆",
    },
    {
      title: "სწორი პასუხები",
      value: totalCorrect,
      icon: "✓",
    },
  ];

  stats.forEach((stat) => {
    const card = document.createElement("div");
    card.className = "stats-card";
    card.innerHTML = `
            <div class="stats-icon">${stat.icon}</div>
            <h3>${stat.title}</h3>
            <div class="stats-value">${stat.value}</div>
        `;
    container.appendChild(card);
  });
}

function updateStats() {
  if (!appState.user) return;

  const email = appState.user.email;
  const progress = JSON.parse(
    localStorage.getItem(`progress_${email}`) || "{}",
  );

  let answered = 0;
  let total = 0;

  CATEGORIES.forEach((category) => {
    total += category.questions.length;
    const categoryResults = progress[category.id] || [];
    if (categoryResults.length > 0) {
      answered += categoryResults[categoryResults.length - 1].total;
    }
  });

  const rate = total > 0 ? Math.round((answered / total) * 100) : 0;

  document.getElementById("answeredCount").textContent = answered;
  document.getElementById("successRate").textContent = rate + "%";
}

// Timer
function startTimer() {
  let seconds = 0;
  appState.timerInterval = setInterval(() => {
    seconds++;
    document.getElementById("timeDisplay").textContent = formatTime(seconds);
  }, 1000);
}

function stopTimer() {
  if (appState.timerInterval) {
    clearInterval(appState.timerInterval);
    appState.timerInterval = null;
  }
}

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// Category data
const CATEGORIES = [
  {
    id: "a",
    name: "კატეგორია A",
    icon: "🛵",
    description: "მოტოციკლი (ყველაზე 125 სმ³)",
    questions: [],
  },
  {
    id: "b",
    name: "კატეგორია B",
    icon: "🚗",
    description: "პირადი ავტომობილი",
    questions: [],
  },
  {
    id: "c",
    name: "კატეგორია C",
    icon: "🚚",
    description: "სატვირთო ავტომობილი",
    questions: [],
  },
  {
    id: "d",
    name: "კატეგორია D",
    icon: "🚌",
    description: "ავტობუსი",
    questions: [],
  },
];

// Initialize questions from questions.js
document.addEventListener("DOMContentLoaded", () => {
  if (typeof ALL_QUESTIONS !== "undefined") {
    CATEGORIES[0].questions = ALL_QUESTIONS.categoryA;
    CATEGORIES[1].questions = ALL_QUESTIONS.categoryB;
    CATEGORIES[2].questions = ALL_QUESTIONS.categoryC;
    CATEGORIES[3].questions = ALL_QUESTIONS.categoryD;
  }
});
