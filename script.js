const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
const savedTheme = localStorage.getItem("quizTheme");
if (savedTheme) {
    body.className = savedTheme;
    updateThemeButton();
}
themeToggle.addEventListener("click", () => { if (body.classList.contains("light-theme")) { body.classList.replace("light-theme", "dark-theme"); localStorage.setItem("quizTheme", "dark-theme"); } else { body.classList.replace("dark-theme", "light-theme"); localStorage.setItem("quizTheme", "light-theme"); } updateThemeButton(); }); function updateThemeButton() { if (body.classList.contains("dark-theme")) { themeToggle.textContent = "☀️ Light Mode"; } else { themeToggle.textContent = "🌙 Dark Mode"; } }



/* ===================================
   GLOBAL VARIABLES
   =================================== */
let currentCategory = '';
let currentDifficulty = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer = 0;
let timerInterval = null;
let selectedAnswer = null;

/* ===================================
   DOM ELEMENTS
   =================================== */
const pages = {
    homepage: document.getElementById('homepage'),
    quizPage: document.getElementById('quiz-page'),
    resultPage: document.getElementById('result-page')
};

const elements = {
    // Homepage
    categorySelect: document.getElementById('category-select'),
    difficultySelect: document.getElementById('difficulty-select'),
    startQuizBtn: document.getElementById('start-quiz-btn'),
    errorMessage: document.getElementById('error-message'),
    leaderboardList: document.getElementById('leaderboard-list'),

    // Quiz Page
    currentCategory: document.getElementById('current-category'),
    currentDifficulty: document.getElementById('current-difficulty'),
    scoreDisplay: document.getElementById('score-display'),
    questionCounter: document.getElementById('question-counter'),
    timerDisplay: document.getElementById('timer-display'),
    progressFill: document.getElementById('progress-fill'),
    questionText: document.getElementById('question-text'),
    optionsSection: document.getElementById('options-section'),
    feedbackSection: document.getElementById('feedback-section'),
    nextQuestionBtn: document.getElementById('next-question-btn'),

    // Result Page
    finalScore: document.getElementById('final-score'),
    totalQuestions: document.getElementById('total-questions'),
    percentageDisplay: document.getElementById('percentage-display'),
    performanceMessage: document.getElementById('performance-message'),
    timeTaken: document.getElementById('time-taken'),
    restartQuizBtn: document.getElementById('restart-quiz-btn'),
    homeBtn: document.getElementById('home-btn')
};

/* ===================================
   EVENT LISTENERS - HOMEPAGE
   =================================== */
// Enable start button only when both selections are made
elements.categorySelect.addEventListener('change', validateSelection);
elements.difficultySelect.addEventListener('change', validateSelection);

function validateSelection() {
    const category = elements.categorySelect.value;
    const difficulty = elements.difficultySelect.value;

    if (category && difficulty) {
        elements.startQuizBtn.disabled = false;
        elements.errorMessage.textContent = '';
    } else {
        elements.startQuizBtn.disabled = true;
    }
}

// Start quiz button
elements.startQuizBtn.addEventListener('click', startQuiz);

// Result page buttons
elements.restartQuizBtn.addEventListener('click', restartQuiz);
elements.homeBtn.addEventListener('click', goToHome);

// Next question button
elements.nextQuestionBtn.addEventListener('click', loadNextQuestion);

/* ===================================
   QUIZ FUNCTIONS
   =================================== */

/**
 * Start the quiz with selected category and difficulty
 */
function startQuiz() {
    currentCategory = elements.categorySelect.value;
    currentDifficulty = elements.difficultySelect.value;

    // Get questions for selected category and difficulty
    const questions = quizData[currentCategory][currentDifficulty];

    if (!questions || questions.length === 0) {
        elements.errorMessage.textContent = 'No questions available for this selection!';
        return;
    }

    // Randomize questions and take 10
    currentQuestions = shuffleArray([...questions]).slice(0, 10);

    // Reset quiz state
    currentQuestionIndex = 0;
    score = 0;
    timer = 0;
    selectedAnswer = null;

    // Update UI
    elements.currentCategory.textContent = currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1);
    elements.currentDifficulty.textContent = currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);
    elements.scoreDisplay.textContent = score;
    elements.totalQuestions.textContent = currentQuestions.length;

    // Start timer
    startTimer();

    // Show quiz page
    showPage('quizPage');

    // Load first question
    loadQuestion();
}

/**
 * Load current question and options
 */
function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];

    // Update question counter
    elements.questionCounter.textContent = `${currentQuestionIndex + 1}/${currentQuestions.length}`;

    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    elements.progressFill.style.width = `${progress}%`;

    // Display question
    elements.questionText.textContent = question.question;

    // Randomize options
    const optionsWithIndex = question.options.map((option, index) => ({
        text: option,
        originalIndex: index
    }));
    const shuffledOptions = shuffleArray(optionsWithIndex);

    // Clear previous options
    elements.optionsSection.innerHTML = '';

    // Create option buttons
    shuffledOptions.forEach((option) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option.text;
        button.dataset.index = option.originalIndex;
        button.addEventListener('click', () => selectAnswer(button, option.originalIndex, question.answer));
        elements.optionsSection.appendChild(button);
    });

    // Hide feedback and next button
    elements.feedbackSection.classList.remove('show');
    elements.nextQuestionBtn.style.display = 'none';
    selectedAnswer = null;
}

/**
 * Handle answer selection
 */
function selectAnswer(button, selectedIndex, correctIndex) {
    // Prevent multiple selections
    if (selectedAnswer !== null) return;

    selectedAnswer = selectedIndex;

    // Disable all option buttons
    const allButtons = elements.optionsSection.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.disabled = true);

    // Check if answer is correct
    const isCorrect = selectedIndex === correctIndex;

    // Update button styles
    if (isCorrect) {
        button.classList.add('correct');
        score++;
        elements.scoreDisplay.textContent = score;
        showFeedback(true);
    } else {
        button.classList.add('wrong');
        // Show correct answer
        allButtons.forEach(btn => {
            if (parseInt(btn.dataset.index) === correctIndex) {
                btn.classList.add('correct');
            }
        });
        showFeedback(false);
    }

    // Show next button
    elements.nextQuestionBtn.style.display = 'block';
}

/**
 * Show feedback message
 */
function showFeedback(isCorrect) {
    elements.feedbackSection.classList.remove('correct', 'wrong');

    if (isCorrect) {
        elements.feedbackSection.classList.add('correct');
        elements.feedbackSection.textContent = '✓ Correct! Well done!';
    } else {
        elements.feedbackSection.classList.add('wrong');
        elements.feedbackSection.textContent = '✗ Incorrect! Better luck next time.';
    }

    elements.feedbackSection.classList.add('show');
}

/**
 * Load next question or show results
 */
function loadNextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

/**
 * Show results page
 */
function showResults() {
    // Stop timer
    stopTimer();

    // Calculate percentage
    const percentage = Math.round((score / currentQuestions.length) * 100);

    // Update result elements
    elements.finalScore.textContent = score;
    elements.totalQuestions.textContent = currentQuestions.length;
    elements.percentageDisplay.textContent = `${percentage}%`;
    elements.timeTaken.textContent = formatTime(timer);

    // Performance message
    let message = '';
    if (percentage >= 90) {
        message = '🌟 Outstanding! You\'re a true master!';
    } else if (percentage >= 70) {
        message = '🎉 Great job! Keep up the good work!';
    } else if (percentage >= 50) {
        message = '👍 Good effort! Practice makes perfect!';
    } else {
        message = '💪 Don\'t give up! Try again!';
    }
    elements.performanceMessage.textContent = message;

    // Save to leaderboard
    saveToLeaderboard(score, currentQuestions.length, percentage, timer);

    // Show result page
    showPage('resultPage');
}

/**
 * Restart quiz with same settings
 */
function restartQuiz() {
    startQuiz();
}

/**
 * Go back to homepage
 */
function goToHome() {
    stopTimer();
    showPage('homepage');

    // Reset selections
    elements.categorySelect.value = '';
    elements.difficultySelect.value = '';
    elements.startQuizBtn.disabled = true;

    // Reload leaderboard
    displayLeaderboard();
}

/* ===================================
   TIMER FUNCTIONS
   =================================== */

/**
 * Start the quiz timer
 */
function startTimer() {
    timer = 0;
    timerInterval = setInterval(() => {
        timer++;
        elements.timerDisplay.textContent = formatTime(timer);
    }, 1000);
}

/**
 * Stop the quiz timer
 */
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

/**
 * Format time in MM:SS format
 */
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/* ===================================
   LEADERBOARD FUNCTIONS
   =================================== */

/**
 * Save score to leaderboard (localStorage)
 */
function saveToLeaderboard(score, total, percentage, time) {
    // Get existing leaderboard from localStorage
    let leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];

    // Create new entry
    const entry = {
        category: currentCategory,
        difficulty: currentDifficulty,
        score: score,
        total: total,
        percentage: percentage,
        time: time,
        date: new Date().toISOString()
    };

    // Add to leaderboard
    leaderboard.push(entry);

    // Sort by percentage (descending), then by time (ascending)
    leaderboard.sort((a, b) => {
        if (b.percentage !== a.percentage) {
            return b.percentage - a.percentage;
        }
        return a.time - b.time;
    });

    // Keep only top 10
    leaderboard = leaderboard.slice(0, 10);

    // Save back to localStorage
    localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboard));

    // Update display
    displayLeaderboard();
}

/**
 * Display leaderboard on homepage
 */
function displayLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];

    if (leaderboard.length === 0) {
        elements.leaderboardList.innerHTML = '<p class="leaderboard-empty">No scores yet. Be the first to play!</p>';
        return;
    }

    elements.leaderboardList.innerHTML = '';

    leaderboard.forEach((entry, index) => {
        const item = document.createElement('div');
        item.className = 'leaderboard-item';

        item.innerHTML = `
            <span class="leaderboard-rank">#${index + 1}</span>
            <div class="leaderboard-info">
                <strong>${entry.category.charAt(0).toUpperCase() + entry.category.slice(1)}</strong> - 
                ${entry.difficulty.charAt(0).toUpperCase() + entry.difficulty.slice(1)}
                <br>
                <small>${formatTime(entry.time)} - ${new Date(entry.date).toLocaleDateString()}</small>
            </div>
            <span class="leaderboard-score">${entry.score}/${entry.total} (${entry.percentage}%)</span>
        `;

        elements.leaderboardList.appendChild(item);
    });
}

/* ===================================
   UTILITY FUNCTIONS
   =================================== */

/**
 * Shuffle array using Fisher-Yates algorithm
 */
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

/**
 * Show specific page and hide others
 */
function showPage(pageName) {
    // Hide all pages
    Object.values(pages).forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    pages[pageName].classList.add('active');
}

/* ===================================
   INITIALIZATION
   =================================== */

/**
 * Initialize the application
 */
function init() {
    // Display leaderboard on load
    displayLeaderboard();

    // Show homepage
    showPage('homepage');
}

// Run initialization when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}