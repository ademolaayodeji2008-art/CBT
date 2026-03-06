// The 20 Question English Database
const englishQuestions = [
    { q: "Which of the following is a synonym for 'Abundant'?", options: ["Scarce", "Plentiful", "Rare", "Empty"], ans: "Plentiful" },
    { q: "Identify the correct past tense of the verb 'Go'.", options: ["Goed", "Going", "Went", "Gone"], ans: "Went" },
    { q: "What is the antonym of the word 'Brave'?", options: ["Courageous", "Fearless", "Cowardly", "Bold"], ans: "Cowardly" },
    { q: "Choose the correct spelling:", options: ["Recieve", "Receive", "Receeve", "Receve"], ans: "Receive" },
    { q: "Which of the following is a noun?", options: ["Quickly", "Beautiful", "Happiness", "Run"], ans: "Happiness" },
    { q: "Complete the sentence: 'She ___ to the store yesterday.'", options: ["goes", "going", "went", "gone"], ans: "went" },
    { q: "What is the plural form of 'Mouse'?", options: ["Mouses", "Mice", "Meese", "Mices"], ans: "Mice" },
    { q: "Identify the adjective in this sentence: 'The red car sped away.'", options: ["The", "red", "car", "sped"], ans: "red" },
    { q: "Complete the sentence: 'I have ___ waiting for an hour.'", options: ["be", "being", "been", "was"], ans: "been" },
    { q: "Which is the antonym of 'Expand'?", options: ["Grow", "Increase", "Shrink", "Swell"], ans: "Shrink" },
    { q: "Identify the adverb in this sentence: 'He ran quickly.'", options: ["He", "ran", "quickly", "None"], ans: "quickly" },
    { q: "Complete the sentence: 'They ___ playing football now.'", options: ["is", "are", "was", "were"], ans: "are" },
    { q: "What is a synonym for 'Ancient'?", options: ["Modern", "New", "Old", "Recent"], ans: "Old" },
    { q: "A person who writes books is an ___.", options: ["Author", "Actor", "Artist", "Athlete"], ans: "Author" },
    { q: "Complete the sentence: 'The cat jumped ___ the wall.'", options: ["under", "over", "through", "in"], ans: "over" },
    { q: "She is taller ___ her brother.", options: ["then", "than", "that", "this"], ans: "than" },
    { q: "Complete the sentence: 'I will meet you ___ Monday.'", options: ["in", "on", "at", "by"], ans: "on" },
    { q: "Which punctuation mark ends a question?", options: ["Period", "Comma", "Exclamation Mark", "Question Mark"], ans: "Question Mark" },
    { q: "This is the ___ day of my life.", options: ["good", "better", "best", "great"], ans: "best" },
    { q: "What is the past participle of 'Eat'?", options: ["Ate", "Eats", "Eating", "Eaten"], ans: "Eaten" }
];

const activeUser = localStorage.getItem('neu_active_user');
if (!activeUser) window.location.href = 'login.html';

let currentQuestionIndex = 0;
let userAnswers = [];
let timeLeft = 30;
let timerInterval;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const timerDisplay = document.getElementById('timer');

document.getElementById('total-qs').innerText = englishQuestions.length;

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    timerDisplay.innerText = timeLeft;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            userAnswers.push({ 
                q: englishQuestions[currentQuestionIndex].q, 
                selected: "No Answer (Time Up)", 
                correct: englishQuestions[currentQuestionIndex].ans 
            });
            moveToNextQuestion();
        }
    }, 1000);
}

function loadQuestion() {
    document.getElementById('current-q-index').innerText = currentQuestionIndex + 1;
    const currentQ = englishQuestions[currentQuestionIndex];
    
    questionText.textContent = currentQ.q;
    optionsContainer.innerHTML = '';
    nextBtn.disabled = true;

    currentQ.options.forEach((option, index) => {
        const label = document.createElement('label');
        label.className = 'option-label';
        
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'option';
        radio.value = index; 
        
        label.appendChild(radio);
        label.appendChild(document.createTextNode(" " + option)); 
        
        label.addEventListener('click', () => nextBtn.disabled = false);
        optionsContainer.appendChild(label);
    });

    startTimer();
}

function moveToNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < englishQuestions.length) {
        loadQuestion();
    } else {
        localStorage.setItem('neu_user_answers', JSON.stringify(userAnswers));
        window.location.href = 'result.html';
    }
}

nextBtn.addEventListener('click', () => {
    const selectedRadio = document.querySelector('input[name="option"]:checked');
    if (selectedRadio) {
        clearInterval(timerInterval);
        const selectedText = englishQuestions[currentQuestionIndex].options[selectedRadio.value];
        userAnswers.push({ 
            q: englishQuestions[currentQuestionIndex].q, 
            selected: selectedText, 
            correct: englishQuestions[currentQuestionIndex].ans 
        });
        moveToNextQuestion();
    }
});

loadQuestion();