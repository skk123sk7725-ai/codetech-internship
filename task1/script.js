// Quiz questions stored as array of objects
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correctAnswer: 0
    },
    {
        question: "Which CSS property is used to change text color?",
        options: [
            "text-color",
            "font-color",
            "color",
            "text-style"
        ],
        correctAnswer: 2
    },
    {
        question: "What is the correct syntax for referring to an external script?",
        options: [
            "<script href='app.js'>",
            "<script src='app.js'>",
            "<script name='app.js'>",
            "<script file='app.js'>"
        ],
        correctAnswer: 1
    },
    {
        question: "Which method is used to add an element to the end of an array?",
        options: [
            "push()",
            "pop()",
            "shift()",
            "unshift()"
        ],
        correctAnswer: 0
    },
    {
        question: "What does DOM stand for in JavaScript?",
        options: [
            "Data Object Model",
            "Document Object Model",
            "Digital Ordinance Model",
            "Document Orientation Model"
        ],
        correctAnswer: 1
    }
];

// State management variables
let currentQuestionIndex = 0;
let userScore = 0;
let timerInterval = null;
let timeLeft = 15;
let isAnswering = false;

// DOM element references
const landingScreen = document.getElementById('landing-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCounter = document.getElementById('question-counter');
const progressFill = document.getElementById('progress-fill');
const timerDisplay = document.getElementById('timer-display');
const feedback = document.getElementById('feedback');
const feedbackText = document.getElementById('feedback-text');
const finalScore = document.getElementById('final-score');
const scoreMessage = document.getElementById('score-message');

// Initialize quiz on start button click
startBtn.addEventListener('click', startQuiz);

// Restart quiz on restart button click
restartBtn.addEventListener('click', restartQuiz);

// Start the quiz
function startQuiz() {
    // Reset state for new quiz
    currentQuestionIndex = 0;
    userScore = 0;

    // Switch to quiz screen
    switchScreen(quizScreen);

    // Load first question
    loadQuestion();
}

// Restart the quiz from results screen
function restartQuiz() {
    // Reset state
    currentQuestionIndex = 0;
    userScore = 0;

    // Switch back to quiz screen
    switchScreen(quizScreen);

    // Load first question
    loadQuestion();
}

// Switch between screens
function switchScreen(targetScreen) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    targetScreen.classList.add('active');
}

// Load current question
function loadQuestion() {
    // Get current question data
    const currentQuestion = quizQuestions[currentQuestionIndex];

    // Update question text
    questionText.textContent = currentQuestion.question;

    // Clear previous options
    optionsContainer.innerHTML = '';

    // Create option buttons
    currentQuestion.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', () => handleAnswerSelection(index));
        optionsContainer.appendChild(optionBtn);
    });

    // Update progress counter
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;

    // Update progress bar
    const progressPercentage = ((currentQuestionIndex) / quizQuestions.length) * 100;
    progressFill.style.width = `${progressPercentage}%`;

    // Reset answering state
    isAnswering = false;

    // Start timer for this question
    startTimer();
}

// Start countdown timer
function startTimer() {
    // Reset timer
    timeLeft = 15;
    timerDisplay.textContent = timeLeft;
    timerDisplay.classList.remove('warning');

    // Clear any existing timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    // Start new timer
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        // Add warning styling when time is low
        if (timeLeft <= 5) {
            timerDisplay.classList.add('warning');
        }

        // Handle timeout
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

// Handle answer selection
function handleAnswerSelection(selectedIndex) {
    // Prevent multiple answers
    if (isAnswering) return;
    isAnswering = true;

    // Stop timer
    clearInterval(timerInterval);

    // Get current question
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');

    // Mark selected answer
    optionButtons[selectedIndex].classList.add(
        selectedIndex === currentQuestion.correctAnswer ? 'correct' : 'incorrect'
    );

    // Show correct answer if wrong selection
    if (selectedIndex !== currentQuestion.correctAnswer) {
        optionButtons[currentQuestion.correctAnswer].classList.add('correct');
    }

    // Update score if correct
    if (selectedIndex === currentQuestion.correctAnswer) {
        userScore++;
        showFeedback(true, 'Correct! Great job!');
    } else {
        showFeedback(false, 'Incorrect. The correct answer is highlighted.');
    }

    // Disable all options
    optionButtons.forEach(btn => {
        btn.disabled = true;
    });

    // Move to next question after delay
    setTimeout(() => {
        nextQuestion();
    }, 2000);
}

// Handle timer timeout
function handleTimeout() {
    // Prevent multiple answers
    if (isAnswering) return;
    isAnswering = true;

    // Get current question
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');

    // Show correct answer
    optionButtons[currentQuestion.correctAnswer].classList.add('correct');

    // Show timeout feedback
    showFeedback(false, 'Time\'s up! The correct answer is highlighted.');

    // Disable all options
    optionButtons.forEach(btn => {
        btn.disabled = true;
    });

    // Move to next question after delay
    setTimeout(() => {
        nextQuestion();
    }, 2000);
}

// Show feedback message
function showFeedback(isCorrect, message) {
    feedbackText.textContent = message;
    feedback.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
}

// Move to next question or show results
function nextQuestion() {
    // Hide feedback
    feedback.classList.add('hidden');

    // Check if there are more questions
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResults();
    }
}

// Show final results
function showResults() {
    // Update final score display
    finalScore.textContent = userScore;

    // Set score message based on performance
    if (userScore === quizQuestions.length) {
        scoreMessage.textContent = 'Perfect score! You\'re a frontend expert!';
    } else if (userScore >= quizQuestions.length * 0.8) {
        scoreMessage.textContent = 'Excellent work! Almost perfect!';
    } else if (userScore >= quizQuestions.length * 0.6) {
        scoreMessage.textContent = 'Good job! Keep practicing!';
    } else {
        scoreMessage.textContent = 'Keep learning! You\'ll get better!';
    }

    // Update progress bar to 100%
    progressFill.style.width = '100%';

    // Switch to results screen
    switchScreen(resultsScreen);
}
