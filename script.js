
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbypBdcUcnp4cEMUoLLZ5IuJ1TV8UBjUSGX_rCAwJgBsshyufD4xbhestxrHFlnXdynD5g/exec";

const ROUND_SIZE = 10;

const LEVELS = {
  easy: { name: "Oson", time: 20, xp: 10 },
  medium: { name: "O‘rtacha", time: 15, xp: 20 },
  hard: { name: "Qiyin", time: 10, xp: 30 }
};

const $ = (id) => document.getElementById(id);

const STORAGE_KEY = "footballQuizPro_v1";

let state = {
  level: "easy",
  questions: [],
  current: 0,
  correct: 0,
  score: 0,
  timeLeft: 0,
  timer: null,
  locked: false,
  combo: 0,
  maxCombo: 0
};

function loadData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

let data = {
  xp: 0,
  played: 0,
  streak: 0,
  lastPlayed: "",
  missions: {},
  ...loadData()
};

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function getTelegramUser() {
  const user = window.Telegram?.WebApp?.initDataUnsafe?.user;

  if (user) {
    return {
      id: String(user.id),
      name: [user.first_name, user.last_name].filter(Boolean).join(" ") || "Player",
      username: user.username || "yo‘q"
    };
  }

  let guestId = localStorage.getItem("footballQuizGuestId");

  if (!guestId) {
    guestId = "guest_" + Math.random().toString(36).slice(2, 12);
    localStorage.setItem("footballQuizGuestId", guestId);
  }

  return {
    id: guestId,
    name: "Mehmon",
    username: "yo‘q"
  };
}

const player = getTelegramUser();

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = $(screenId);

  if (target) target.classList.add("active");
}

function updateHome() {
  if ($("profile-name")) {
    $("profile-name").textContent = player.name;
  }

  if ($("home-xp")) $("home-xp").textContent = data.xp;
  if ($("home-streak")) $("home-streak").textContent = data.streak;
  if ($("home-played")) $("home-played").textContent = data.played;
}

function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function startGame(level = "easy") {
  if (!Array.isArray(questions) || !questions.length) {
    alert("Savollar topilmadi. questions.js faylini tekshiring.");
    return;
  }

  state.level = level;
  state.current = 0;
  state.correct = 0;
  state.score = 0;
  state.combo = 0;
  state.maxCombo = 0;
  state.locked = false;

  const available = questions.filter(q => q.difficulty === level);

  if (!available.length) {
    alert("Bu darajada savollar topilmadi.");
    return;
  }

  state.questions = shuffle(available).slice(0, ROUND_SIZE);

  showScreen("quiz-screen");
  showQuestion();
}

function showQuestion() {
  clearInterval(state.timer);

  state.locked = false;

  const q = state.questions[state.current];
  const settings = LEVELS[state.level];

  if (!q) {
    finishGame();
    return;
  }

  state.timeLeft = settings.time;

  if ($("question-count")) {
    $("question-count").textContent =
      `${state.current + 1}/${state.questions.length}`;
  }

  if ($("round-score")) {
    $("round-score").textContent = state.score;
  }

  if ($("level-label")) {
    $("level-label").textContent = settings.name;
  }

  if ($("question-category")) {
    $("question-category").textContent = q.category || "Futbol";
  }

  if ($("question-text")) {
    $("question-text").textContent = q.question;
  }

  if ($("combo-count")) {
    $("combo-count").textContent = state.combo;
  }

  const container = $("options-container");

  if (!container) return;

  container.innerHTML = "";

  q.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "option-btn";
    button.textContent = option;

    button.addEventListener("click", () => {
      chooseAnswer(index);
    });

    container.appendChild(button);
  });

  updateTimer();
  state.timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
  if (state.timeLeft <= 0) {
    clearInterval(state.timer);
    state.locked = true;
    showCorrectAnswer();
    return;
  }

  if ($("timer-text")) {
    $("timer-text").textContent = state.timeLeft + "s";
  }

  const percentage =
    (state.timeLeft / LEVELS[state.level].time) * 100;

  if ($("timer-bar")) {
    $("timer-bar").style.width = percentage + "%";
  }

  state.timeLeft--;
}

function showCorrectAnswer() {
  const q = state.questions[state.current];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === q.answer) {
      button.classList.add("correct");
    }
  });

  setTimeout(nextQuestion, 1300);
}

function chooseAnswer(index) {
  if (state.locked) return;

  state.locked = true;
  clearInterval(state.timer);

  const q = state.questions[state.current];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(button => {
    button.disabled = true;
  });

  if (index === q.answer) {
    state.correct++;
    state.combo++;
    state.maxCombo = Math.max(state.maxCombo, state.combo);

    const bonus = Math.min(state.combo - 1, 5) * 2;
    const earned = LEVELS[state.level].xp + bonus;

    state.score += earned;

    buttons[index]?.classList.add("correct");
  } else {
    state.combo = 0;

    buttons[index]?.classList.add("wrong");
    buttons[q.answer]?.classList.add("correct");
  }

  if ($("round-score")) {
    $("round-score").textContent = state.score;
  }

  if ($("combo-count")) {
    $("combo-count").textContent = state.combo;
  }

  setTimeout(nextQuestion, 1300);
}

function nextQuestion() {
  state.current++;

  if (state.current >= state.questions.length) {
    finishGame();
  } else {
    showQuestion();
  }
}

function updateStreak() {
  const today = todayKey();

  if (data.lastPlayed === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const yesterdayKey =
    `${yesterday.getFullYear()}-${yesterday.getMonth() + 1}-${yesterday.getDate()}`;

  if (data.lastPlayed === yesterdayKey) {
    data.streak++;
  } else {
    data.streak = 1;
  }

  data.lastPlayed = today;
}

function updateMissions() {
  const today = todayKey();

  if (data.missionDate !== today) {
    data.missionDate = today;
    data.missions = {
      play: false,
      correct: 0,
      hard: false
    };
  }

  data.missions.play = true;
  data.missions.correct =
    (data.missions.correct || 0) + state.correct;

  if (state.level === "hard") {
    data.missions.hard = true;
  }

  const rewards = [];

  if (data.missions.play && !data.missions.playClaimed) {
    data.missions.playClaimed = true;
    data.xp += 20;
    rewards.push("O‘yin o‘ynash: +20 XP");
  }

  if (data.missions.correct >= 10 && !data.missions.correctClaimed) {
    data.missions.correctClaimed = true;
    data.xp += 50;
    rewards.push("10 ta to‘g‘ri javob: +50 XP");
  }

  if (data.missions.hard && !data.missions.hardClaimed) {
    data.missions.hardClaimed = true;
    data.xp += 30;
    rewards.push("Qiyin daraja: +30 XP");
  }

  return rewards;
}

async function finishGame() {
  clearInterval(state.timer);

  data.played++;
  data.xp += state.score;

  updateStreak();

  const rewards = updateMissions();

  saveData();
  updateHome();

  const total = state.questions.length;
  const accuracy = Math.round((state.correct / total) * 100);

  if ($("final-score")) $("final-score").textContent = state.score;
  if ($("correct-count")) {
    $("correct-count").textContent = `${state.correct}/${total}`;
  }
  if ($("accuracy")) $("accuracy").textContent = accuracy + "%";
  if ($("earned-xp")) {
    $("earned-xp").textContent = "+" + state.score + " XP";
  }

  if ($("result-icon")) {
    $("result-icon").textContent =
      accuracy >= 80 ? "🏆" : accuracy >= 50 ? "⚽" : "💪";
  }

  if ($("result-title")) {
    $("result-title").textContent =
      accuracy >= 80 ? "Ajoyib natija!" :
      accuracy >= 50 ? "Yaxshi harakat!" :
      "Yana urinib ko‘ring!";
  }

  if ($("save-status")) {
    $("save-status").textContent = "Natija saqlanmoqda...";
  }

  showScreen("result-screen");

  if (rewards.length && $("save-status")) {
    $("save-status").textContent =
      "🎁 " + rewards.join(" | ");
  }

  await saveScore();
}

async function saveScore() {
  try {
    const params = new URLSearchParams({
      action: "saveScore",
      id: player.id,
      name: player.name,
      username: player.username,
      score: String(state.score),
      correct: String(state.correct),
      total: String(state.questions.length),
      level: state.level
    });

    const response = await fetch(`${SCRIPT_URL}?${params.toString()}`);
    const result = await response.json();

    if ($("save-status")) {
      $("save-status").textContent = result.success
        ? "✅ Natija global reytingga saqlandi!"
        : "⚠️ Saqlashda muammo: " + (result.message || "Noma’lum xato");
    }
  } catch (error) {
    if ($("save-status")) {
      $("save-status").textContent =
        "⚠️ Internet yoki server bilan aloqa yo‘q.";
    }
  }
}

async function openLeaderboard() {
  showScreen("leaderboard-screen");

  const list = $("leaderboard-list");

  if (!list) return;

  list.innerHTML = "<p>Reyting yuklanmoqda...</p>";

  try {
    const response = await fetch(
      `${SCRIPT_URL}?action=leaderboard`
    );

    const players = await response.json();

    list.innerHTML = "";

    if (!Array.isArray(players) || players.length === 0) {
      list.innerHTML = "<p>Hozircha reyting bo‘sh.</p>";
      return;
    }

    players.forEach((person, index) => {
      const item = document.createElement("div");
      item.className = "leaderboard-item";

      const rank = document.createElement("span");
      rank.textContent = ["🥇", "🥈", "🥉"][index] || `#${index + 1}`;

      const name = document.createElement("span");
      name.textContent = person.name || "Player";

      const score = document.createElement("strong");
      score.textContent = `${person.score || 0} XP`;

      item.append(rank, name, score);
      list.appendChild(item);
    });
  } catch {
    list.innerHTML = "<p>Reytingni yuklab bo‘lmadi.</p>";
  }
}

function openDaily() {
  showScreen("daily-screen");

  const list = $("missions-list");

  if (!list) return;

  const missions = [
    {
      label: "Bugun kamida 1 ta o‘yin o‘yna",
      done: !!data.missions?.playClaimed
    },
    {
      label: "10 ta to‘g‘ri javob ber",
      done: !!data.missions?.correctClaimed
    },
    {
      label: "Qiyin darajada o‘yna",
      done: !!data.missions?.hardClaimed
    }
  ];

  list.innerHTML = "";

  missions.forEach(mission => {
    const item = document.createElement("div");
    item.className = "mission-item";
    item.textContent =
      `${mission.done ? "✅" : "🎯"} ${mission.label} ${mission.done ? "— Bajarildi" : "— + XP"}`;

    list.appendChild(item);
  });
}

function goHome() {
  clearInterval(state.timer);
  showScreen("home-screen");
  updateHome();
}

function setupButtons() {
  document.querySelectorAll("[data-level]").forEach(button => {
    button.addEventListener("click", () => {
      startGame(button.dataset.level);
    });
  });

  $("start-btn")?.addEventListener("click", () => startGame("easy"));

  $("leaderboard-open")?.addEventListener("click", openLeaderboard);
  $("daily-open")?.addEventListener("click", openDaily);

  $("board-close")?.addEventListener("click", goHome);
  $("daily-close")?.addEventListener("click", goHome);
  $("home-btn")?.addEventListener("click", goHome);

  $("again-btn")?.addEventListener("click", () => {
    startGame(state.level);
  });

  $("result-board-btn")?.addEventListener("click", openLeaderboard);

  $("quit-btn")?.addEventListener("click", () => {
    if (confirm("O‘yindan chiqmoqchimisiz?")) {
      goHome();
    }
  });
}

function initApp() {
  if (window.Telegram?.WebApp) {
    window.Telegram.WebApp.ready();
    window.Telegram.WebApp.expand();
  }

  setupButtons();
  updateHome();
}

document.addEventListener("DOMContentLoaded", initApp);
