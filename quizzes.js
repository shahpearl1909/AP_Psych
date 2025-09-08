const quizzes = {
    gratitude: {
        title: "Gratitude Journaling Reflection",
        questions: [
            { question: "How often do you write about what you're grateful for?", options: ["Daily", "A few times a week", "Rarely", "Never"] },
            { question: "How do you feel after gratitude journaling?", options: ["More positive", "Neutral", "Slightly better", "No change"] },
            { question: "Do you find it easy to identify things you're grateful for?", options: ["Very easy", "Sometimes", "Difficult", "I struggle with this"] },
            { question: "Do you reflect on small everyday moments in your journaling?", options: ["Yes, often", "Sometimes", "Rarely", "Never"] },
            { question: "How has gratitude journaling affected your relationships?", options: ["Improved", "No change", "Not sure", "Negatively"] },
            { question: "Do you feel more content overall since starting a journaling habit?", options: ["Yes", "Somewhat", "Not really", "No"] },
            { question: "Do you think journaling impacts your mental health positively?", options: ["Absolutely", "Maybe", "Not sure", "Not at all"] },
            { question: "Would you recommend gratitude journaling to others?", options: ["Definitely", "Probably", "Maybe", "No"] }
        ]
    },
    manifesting: {
        title: "Manifesting & Mindset Check",
        questions: [
            { question: "How often do you use affirmations or write goals in a journal?", options: ["Daily", "Weekly", "Occasionally", "Never"] },
            { question: "Do you believe your mindset affects your outcomes?", options: ["Yes, strongly", "Somewhat", "Not really", "No"] },
            { question: "When you visualize a goal, how does it make you feel?", options: ["Motivated", "Skeptical", "Neutral", "Anxious"] },
            { question: "Do you believe writing goals helps them come true?", options: ["Yes", "Maybe", "No", "Unsure"] },
            { question: "When you write about your ideal future, how do you feel?", options: ["Excited", "Hopeful", "Indifferent", "Uncomfortable"] },
            { question: "How consistent are you with your manifesting practices?", options: ["Very consistent", "Somewhat", "Rarely", "Never"] },
            { question: "Do you feel more optimistic after manifesting journaling?", options: ["Yes", "Sometimes", "Not really", "No"] },
            { question: "Do you feel in control of your future?", options: ["Absolutely", "Somewhat", "Not really", "No"] }
        ]
    },
    moodawareness: {
        title: "Mood & Emotion Awareness Survey",
        questions: [
            { question: "How often do you track your mood?", options: ["Daily", "Weekly", "Occasionally", "Never"] },
            { question: "How well can you identify your emotions?", options: ["Very well", "Somewhat", "Poorly", "Not at all"] },
            { question: "Do you notice mood patterns throughout the day/week?", options: ["Yes", "Sometimes", "Rarely", "Never"] },
            { question: "Does journaling help you better understand your emotions?", options: ["Yes, definitely", "Somewhat", "Not really", "No"] },
            { question: "How do you usually process your emotions?", options: ["Writing", "Talking", "Avoiding", "Don't know"] },
            { question: "Do your emotions often feel overwhelming?", options: ["Rarely", "Sometimes", "Often", "Always"] },
            { question: "Have you noticed emotional improvement since tracking your mood?", options: ["Yes", "A little", "No change", "It’s worse"] },
            { question: "How confident are you in managing difficult emotions?", options: ["Very confident", "Somewhat", "Not confident", "No idea"] }
        ]
    },
    conditioning: {
        title: "Conditioning & Habit Formation",
        questions: [
            { question: "Do you journal at the same time daily?", options: ["Yes", "Usually", "Sometimes", "Never"] },
            { question: "Do you feel calmer just by opening your journal?", options: ["Yes", "Sometimes", "Not really", "No"] },
            { question: "Has journaling become a habit for you?", options: ["Yes", "Getting there", "Inconsistent", "Not at all"] },
            { question: "Do you feel a positive emotional shift after journaling?", options: ["Every time", "Most times", "Rarely", "Never"] },
            { question: "Do you associate your journaling space with calm?", options: ["Yes", "Sort of", "Not really", "No"] },
            { question: "Is journaling a trigger for self-reflection now?", options: ["Absolutely", "Sometimes", "Not yet", "No"] },
            { question: "Would you miss journaling if you skipped it?", options: ["Yes, definitely", "Maybe", "Not really", "No"] },
            { question: "How automatic does journaling feel?", options: ["Very automatic", "Somewhat", "Needs effort", "Not at all"] }
        ]
    }
};

const modal = document.getElementById('quizModal');
const quizContent = document.getElementById('quizContent');
const timerDisplay = document.getElementById('timer');
const progressBar = document.getElementById('progress');
const currentQuestionDisplay = document.getElementById('current');
const totalQuestionsDisplay = document.getElementById('total');
const percentDisplay = document.getElementById('percent');
const notification = document.getElementById('notification');
let currentQuiz = null;
let currentQuestionIndex = 0;
let answers = [];
let timer = null;
let timeRemaining = 300; // 5 minutes

// Add event listener to all quiz start buttons
document.querySelectorAll('.start-quiz').forEach(button => {
    button.addEventListener('click', () => {
        const quizType = button.closest('.quiz-card').dataset.quiz;
        startQuiz(quizType);
    });
});

// Close modal
document.querySelector('.close-modal').addEventListener('click', () => {
    modal.style.display = 'none';
    clearInterval(timer);
    timeRemaining = 300;
    notification.style.display = 'none';
});

// Update progress bar
function updateProgressBar() {
    const total = quizzes[currentQuiz].questions.length;
    const progress = ((currentQuestionIndex + 1) / total) * 100;
    
    progressBar.style.width = `${progress}%`;
    percentDisplay.textContent = Math.round(progress);
    currentQuestionDisplay.textContent = currentQuestionIndex + 1;
}

// Start Timer
function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();

        if (timeRemaining <= 60) {
            notification.style.display = 'block';
        }

        if (timeRemaining <= 0) {
            clearInterval(timer);
            showResults();
        }
    }, 1000);
}

// Update Timer Display
function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timerDisplay.textContent = `Time Remaining: ${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Extend Timer
document.querySelector('.extend-time').addEventListener('click', () => {
    timeRemaining += 300; // Add 5 minutes
    notification.style.display = 'none';
    updateTimerDisplay();
}); 

function startQuiz(quizType) {
    if (!quizzes[quizType]) {
        alert("Sorry, this quiz doesn't exist.");
        return;
    }

    currentQuiz = quizType;
    currentQuestionIndex = 0;
    answers = [];
    timeRemaining = 300;
    showQuestion();
    modal.style.display = 'block';
    startTimer();
    totalQuestionsDisplay.textContent = quizzes[quizType].questions.length;
    updateProgressBar();
}

function showQuestion() {
    const quiz = quizzes[currentQuiz];
    const question = quiz.questions[currentQuestionIndex];

    quizContent.innerHTML = `
        <h2>${quiz.title}</h2>
        <div class="quiz-question">
            <h3>${question.question}</h3>
            <div class="quiz-options">
                ${question.options.map((option, index) => `
                    <label class="quiz-option">
                        <input type="radio" name="answer" value="${index}">
                        <span class="radio-custom"></span>
                        <span class="option-text">${option}</span>
                    </label>
                `).join('')}
            </div>
        </div>
    `;

    updateProgressBar();
}

function showResults() {
    clearInterval(timer);
    notification.style.display = 'none';

    const resultMessages = {
        gratitude: [
            "You're a daily gratitude pro — journaling is clearly boosting your mindset!",
            "You’re developing a solid habit and see real benefits from gratitude reflection.",
            "You’re still exploring gratitude — keep writing to build that positivity muscle!",
            "You may want to try gratitude journaling more consistently to see its effects."
        ],
        manifesting: [
            "You believe deeply in the power of manifesting and it fuels your optimism!",
            "You’re open to mindset work and affirmations — keep exploring!",
            "You’re skeptical but curious — maybe try visualizing small goals first.",
            "Manifesting might not resonate for you — and that’s okay!"
        ],
        moodawareness: [
            "You’re highly in tune with your emotions and use tools to track and process them well.",
            "You have a good level of awareness and are improving steadily.",
            "You’re still building emotional clarity — journaling can help deepen that.",
            "You may be struggling to understand your emotions — consider more consistent tracking."
        ],
        conditioning: [
            "You’ve built a strong, positive journaling habit — it’s almost automatic now!",
            "You’re reinforcing the habit well — it's becoming part of your daily rhythm.",
            "Your habit is forming, but needs a bit more consistency to become second nature.",
            "You’re still in the early phase — try setting a trigger or routine to build consistency."
        ]
    };

    const answerCounts = {};
    answers.forEach(answer => {
        answerCounts[answer] = (answerCounts[answer] || 0) + 1;
    });

    const mostCommonAnswer = Object.keys(answerCounts).reduce((a, b) =>
        answerCounts[a] > answerCounts[b] ? a : b
    );

    const resultArray = resultMessages[currentQuiz];
    const index = parseInt(mostCommonAnswer);

    if (resultArray && index >= 0 && index < resultArray.length) {
        const resultMessage = resultArray[index];
        quizContent.innerHTML = `
            <h2>Your Results</h2>
            <div class="result-card">
                <p>${resultMessage}</p>
            </div>
            <button class="btn-primary" onclick="closeQuiz()">Done</button>
        `;

        document.querySelector('.next-question').style.display = 'none';
        document.querySelector('.prev-question').style.display = 'none';
    } else {
        quizContent.innerHTML = `<h2>Error: Could not generate result.</h2>`;
        console.error("Invalid result index or quiz key.");
    }
}

function closeQuiz() {
    modal.style.display = 'none';
    answers = [];
    currentQuiz = null;
    currentQuestionIndex = 0;

    document.querySelector('.next-question').style.display = 'inline-block';
    document.querySelector('.prev-question').style.display = 'inline-block';
}

// Handle Next Button
document.querySelector('.next-question').addEventListener('click', () => {
    // <-- FIXED: Scoped query inside quizContent to avoid global search -->
    const selected = quizContent.querySelector('input[name="answer"]:checked');

    if (!selected) {
        alert("Please select an answer before continuing.");
        return;
    }

    // Save selected answer value (e.g., "0", "1", "2", or "3")
    answers.push(selected.value);

    // If last question, show results
    if (currentQuestionIndex === quizzes[currentQuiz].questions.length - 1) {
        showResults();
    } else {
        currentQuestionIndex++;
        showQuestion();
    }
});

// Handle Previous Button
document.querySelector('.prev-question').addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        answers.pop(); // Remove last answer
        showQuestion();
    }
});

