const ADMIN_ID = 8268887281; 
// Sizning Google Sheets Web App havolangiz ulangan:
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwqnBtrtnkc8nsDb-xns2vUB3m7m7wwKR1vDr5oXcwKihjaToZpSJBhqjzYqYgKdVsZ/exec";

let tg = window.Telegram.WebApp;
tg.expand();

let currentUser = {
    id: tg.initDataUnsafe?.user?.id || 12345, // Test uchun shartli ID
    name: tg.initDataUnsafe?.user?.first_name || "Mehmon",
    username: tg.initDataUnsafe?.user?.username ? "@" + tg.initDataUnsafe.user.username : "yo'q"
};

// Admin ekanligini tekshirish va ma'lumotni Google Sheetsga yuborish
window.onload = function() {
    if (Number(currentUser.id) === Number(ADMIN_ID)) {
        document.getElementById('admin-btn').style.display = 'block';
    }
    
    // Foydalanuvchi kirganini Google Sheetsga yuborish
    fetch(`${SCRIPT_URL}?action=add&id=${currentUser.id}&name=${encodeURIComponent(currentUser.name)}&username=${encodeURIComponent(currentUser.username)}`)
        .catch(err => console.log("Xatolik:", err));
};

let currentQuestionIndex = 0;
let score = 0;

document.getElementById('start-btn').addEventListener('click', () => {
    document.getElementById('start-screen').classList.remove('active');
    document.getElementById('quiz-screen').classList.add('active');
    loadQuestion();
});

function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }
    
    let q = questions[currentQuestionIndex];
    document.getElementById('question-count').innerText = `Savol: ${currentQuestionIndex + 1}/${questions.length}`;
    document.getElementById('question-text').innerText = q.question;
    
    let optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = "";
    
    q.options.forEach((opt, index) => {
        let btn = document.createElement('button');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex) {
    let q = questions[currentQuestionIndex];
    if (selectedIndex === q.answer) {
        score += 10;
        document.getElementById('score').innerText = `Ball: ${score}`;
    }
    currentQuestionIndex++;
    loadQuestion();
}

function showResults() {
    document.getElementById('quiz-screen').classList.remove('active');
    document.getElementById('result-screen').classList.add('active');
    document.getElementById('final-score').innerText = `Sizning natijangiz: ${score} ball`;
}

function restartGame() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById('score').innerText = `Ball: 0`;
    document.getElementById('result-screen').classList.remove('active');
    document.getElementById('start-screen').classList.add('active');
}

// Admin panelni ochish va Google Sheetsdan ma'lumotlarni o'qish
function openAdminPanel() {
    document.getElementById('start-screen').classList.remove('active');
    document.getElementById('admin-screen').classList.add('active');
    
    let tbody = document.getElementById('stats-tbody');
    tbody.innerHTML = `<tr><td colspan="4">Yuklanmoqda...</td></tr>`;
    
    fetch(`${SCRIPT_URL}?action=get`)
        .then(res => res.json())
        .then(data => {
            tbody.innerHTML = "";
            if (data.length === 0) {
                tbody.innerHTML = `<tr><td colspan="4">Hali hech kim kirmadi</td></tr>`;
                return;
            }
            data.forEach(row => {
                let tr = document.createElement('tr');
                tr.innerHTML = `<td>${row.id}</td><td>${row.name}</td><td>${row.username}</td><td>${row.time}</td>`;
                tbody.appendChild(tr);
            });
        })
        .catch(err => {
            tbody.innerHTML = `<tr><td colspan="4">Ma'lumotni o'qishda xatolik!</td></tr>`;
            console.error(err);
        });
}

function closeAdminPanel() {
    document.getElementById('admin-screen').classList.remove('active');
    document.getElementById('start-screen').classList.add('active');
}
