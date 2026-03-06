const activeUser = localStorage.getItem('neu_active_user');
if (!activeUser) window.location.href = 'login.html';

document.getElementById('student-name').innerText = activeUser;

const startBtn = document.getElementById('start-exam-btn');
if (startBtn) {
    startBtn.addEventListener('click', () => {
        window.location.href = 'exam.html';
    });
}

document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('neu_active_user');
    window.location.href = 'login.html';
});