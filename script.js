const SCRIPT_URL = "O'ZINGIZNING_YANGI_GOOGLE_APPS_SCRIPT_SILKANGIZNI_SHU_YERGA_YOZING";
const QUESTIONS_PER_ROUND = 5; // Har bir bosqichda 5 tadan savol

let tg = window.Telegram.WebApp;
tg.expand();

let currentUser = {
    id: tg.initDataUnsafe?.user?.id || 12345,
    name: tg.initDataUnsafe?.user?.first_name || "Mehmon",
    username: tg.initDataUnsafe?.user?.username ? "@" + tg.initDataUnsafe.user.username : "yo'q"
};

let roundQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let isAnswering = false;

function getRandomQuestions(allQuestions, count) {
    let shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

document.getElementById('start-btn').addEventListener('click', startNewRound);

function startNewRound() {
    roundQuestions = getRandomQuestions(questions, QUESTIONS_PER_ROUND);
    currentQuestionIndex = 0;
    score = 0;
    isAnswering = false;
    
    document.getElementById('score').innerText = `Ball: 0`;
    switchScreen('quiz-screen');
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= roundQuestions.length) {
        showResults();
        return;
    }
    
    isAnswering = false;
    let q = roundQuestions[currentQuestionIndex];
    document.getElementById('question-count').innerText = `Savol: ${currentQuestionIndex + 1}/${QUESTIONS_PER_ROUND}`;
    document.getElementById('question-text').innerText = q.question;
    
    let optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = "";
    
    q.options.forEach((opt, index) => {
        let btn = document.createElement('button');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, clickedBtn) {
    if (isAnswering) return;
    isAnswering = true;

    let q = roundQuestions[currentQuestionIndex];
    let buttons = document.getElementById('options-container').getElementsByTagName('button');

    if (selectedIndex === q.answer) {
        score += 10;
        document.getElementById('score').innerText = `Ball: ${score}`;
        clickedBtn.style.backgroundColor = "#28a745";
        clickedBtn.style.color = "white";
    } else {
        clickedBtn.style.backgroundColor = "#dc3545";
        clickedBtn.style.color = "white";
        if (buttons[q.answer]) {
            buttons[q.answer].style.backgroundColor = "#28a745";
            buttons[q.answer].style.color = "white";
        }
    }

    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 800);
}

function showResults() {
    switchScreen('result-screen');
    document.getElementById('final-score').innerText = `Siz bu bosqichda ${score} ball to'pladingiz!`;
    
    let saveStatus = document.getElementById('save-status');
    saveStatus.innerText = "Natija reytingga saqlanmoqda...";

    fetch(`${SCRIPT_URL}?action=saveScore&id=${currentUser.id}&name=${encodeURIComponent(currentUser.name)}&username=${encodeURIComponent(currentUser.username)}&score=${score}`)
        .then(res => res.json())
        .then(data => {
            saveStatus.innerText = "✅ Natija umumiy reytingga qo'shildi!";
        })
        .catch(err => {
            saveStatus.innerText = "⚠️ Internet sekin, natija saqlanmadi.";
            console.error(err);
        });
}

function restartGame() {
    startNewRound();
}

function openLeaderboard() {
    switchScreen('leaderboard-screen');
    
    let tbody = document.getElementById('leaderboard-tbody');
    tbody.innerHTML = `<tr><td colspan="3">Yuklanmoqda...</td></tr>`;
    
    fetch(`${SCRIPT_URL}?action=leaderboard`)
        .then(res => res.json())
        .then(data => {
            tbody.innerHTML = "";
            if (!data || data.length === 0) {
                tbody.innerHTML = `<tr><td colspan="3">Hali hech kim o'ynamadi</td></tr>`;
                return;
            }
            data.forEach((player, index) => {
                let rank = index + 1;
                if (rank === 1) rank = "🥇";
                else if (rank === 2) rank = "🥈";
                else if (rank === 3) rank = "🥉";

                let tr = document.createElement('tr');
                tr.innerHTML = `<td><b>${rank}</b></td><td>${player.name}</td><td><b>${player.score}</b></td>`;
                tbody.appendChild(tr);
            });
        })
        .catch(err => {
            tbody.innerHTML = `<tr><td colspan="3">Reytingni yuklashda xatolik!</td></tr>`;
        });
}

function closeLeaderboard() {
    switchScreen('start-screen');
}

function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}
