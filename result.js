const activeUser = localStorage.getItem('neu_active_user') || 'Student';
const userAnswersString = localStorage.getItem('neu_user_answers');

if (!userAnswersString) {
    window.location.href = 'dashboard.html';
} else {
    const userAnswers = JSON.parse(userAnswersString);
    document.getElementById('result-name').textContent = activeUser;

    let score = 0;
    const correctionsContainer = document.getElementById('corrections-container');

    userAnswers.forEach((ansObj, index) => {
        const isCorrect = ansObj.selected === ansObj.correct;
        if (isCorrect) score++;

        const div = document.createElement('div');
        div.className = 'correction-item';
        div.style.borderLeftColor = isCorrect ? '#38a169' : '#e53e3e';
        
        const qText = document.createElement('p');
        qText.innerHTML = `<strong>Q${index + 1}:</strong> `;
        qText.appendChild(document.createTextNode(ansObj.q));
        div.appendChild(qText);

        const ansText = document.createElement('p');
        ansText.innerHTML = `Your Answer: `;
        const ansSpan = document.createElement('span');
        ansSpan.className = isCorrect ? 'correct-text' : 'wrong-text';
        ansSpan.appendChild(document.createTextNode(ansObj.selected));
        ansText.appendChild(ansSpan);
        div.appendChild(ansText);

        if (!isCorrect) {
            const corrText = document.createElement('p');
            corrText.innerHTML = `Correct Answer: `;
            const corrSpan = document.createElement('span');
            corrSpan.className = 'correct-text';
            corrSpan.appendChild(document.createTextNode(ansObj.correct));
            corrText.appendChild(corrSpan);
            div.appendChild(corrText);
        }
        
        correctionsContainer.appendChild(div);
    });

    document.getElementById('score-display').textContent = score;
    document.getElementById('total-score-display').textContent = userAnswers.length;
}

document.getElementById('print-btn').addEventListener('click', () => window.print());

document.getElementById('home-btn').addEventListener('click', () => {
    localStorage.removeItem('neu_user_answers'); 
    window.location.href = 'dashboard.html';
});