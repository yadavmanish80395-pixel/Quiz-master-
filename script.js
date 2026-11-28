
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionElement = document.getElementById("question");
const options = document.querySelectorAll(".option");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const questionCount = document.getElementById("questionCount");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

const timerElement = document.getElementById("timer");

const scoreElement = document.getElementById("score");
const correctCountElement = document.getElementById("correctCount");
const wrongCountElement = document.getElementById("wrongCount");
const percentageElement = document.getElementById("percentage");
const resultMessage = document.getElementById("resultMessage");

// QUIZ QUESTIONS

const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used to style a webpage?",
        options: [
            "HTML",
            "CSS",
            "Java",
            "Python"
        ],
        answer: 1
    },

    {
        question: "Which language makes a webpage interactive?",
        options: [
            "CSS",
            "HTML",
            "JavaScript",
            "SQL"
        ],
        answer: 2
    },

    {
        question: "Which tag is used to create a paragraph?",
        options: [
            "<h1>",
            "<p>",
            "<div>",
            "<img>"
        ],
        answer: 1
    },

    {
        question: "Which symbol is used for comments in JavaScript?",
        options: [
            "//",
            "##",
            "<!-- -->",
            "**"
        ],
        answer: 0
    },

    {
        question: "Which company developed Java?",
        options: [
            "Microsoft",
            "Google",
            "Sun Microsystems",
            "Apple"
        ],
        answer: 2
    },

    {
        question: "Which data type stores true or false?",
        options: [
            "String",
            "Boolean",
            "Number",
            "Array"
        ],
        answer: 1
    },

    {
        question: "Which HTML tag creates a link?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: 1
    },

    {
        question: "Which method displays a message in the console?",
        options: [
            "console.log()",
            "print()",
            "show()",
            "display()"
        ],
        answer: 0
    },

    {
        question: "Which keyword declares a constant in JavaScript?",
        options: [
            "var",
            "let",
            "const",
            "constant"
        ],
        answer: 2
    }
];

// QUIZ VARIABLES

let currentQuestion = 0;
let selectedAnswers = [];

let timeLeft = 15 * 60;
let timerInterval = null;

// START QUIZ

startBtn.addEventListener("click", function () {
    startQuiz();
});

function startQuiz() {

    currentQuestion = 0;
    selectedAnswers = [];

    timeLeft = 15 * 60;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();

    startTimer();
}

// SHOW QUESTION

function showQuestion() {

    const question = questions[currentQuestion];

    questionElement.textContent = question.question;

    options.forEach(function (option, index) {

        option.textContent =
            String.fromCharCode(65 + index) + ". " +
            question.options[index];

        option.classList.remove("selected");

        if (selectedAnswers[currentQuestion] === index) {
            option.classList.add("selected");
        }

    });

    // Progress

    questionCount.textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    const percentage =
        ((currentQuestion + 1) / questions.length) * 100;

    progressPercent.textContent =
        Math.round(percentage) + "%";

    progressFill.style.width = percentage + "%";

    // Previous Button

    prevBtn.disabled = currentQuestion === 0;

    // Next Button

    nextBtn.disabled =
        selectedAnswers[currentQuestion] === undefined;

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = "Submit Quiz";
    } else {
        nextBtn.textContent = "Next →";
    }

}

// SELECT OPTION

options.forEach(function (option, index) {

    option.addEventListener("click", function () {

        selectedAnswers[currentQuestion] = index;

        options.forEach(function (item) {
            item.classList.remove("selected");
        });

        option.classList.add("selected");

        nextBtn.disabled = false;

    });

});

// NEXT BUTTON

nextBtn.addEventListener("click", function () {

    if (selectedAnswers[currentQuestion] === undefined) {
        alert("Please select an answer first!");
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        finishQuiz();

    }

});

// PREVIOUS BUTTON

prevBtn.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }

});

// TIMER

function startTimer() {

    clearInterval(timerInterval);

    updateTimer();

    timerInterval = setInterval(function () {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            finishQuiz();

        }

    }, 1000);

}

function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerElement.textContent =
        "⏱ " +
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

    if (timeLeft <= 60) {
        timerElement.classList.add("warning");
    } else {
        timerElement.classList.remove("warning");
    }

}

// FINISH QUIZ

function finishQuiz() {

    clearInterval(timerInterval);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    let correct = 0;

    questions.forEach(function (question, index) {

        if (selectedAnswers[index] === question.answer) {
            correct++;
        }

    });

    const wrong = questions.length - correct;

    const percentage =
        Math.round((correct / questions.length) * 100);

    scoreElement.textContent =
        correct + "/" + questions.length;

    correctCountElement.textContent = correct;
    wrongCountElement.textContent = wrong;

    percentageElement.textContent =
        percentage + "%";

    if (percentage >= 80) {

        resultMessage.textContent =
            "Excellent! Amazing performance!";

    } else if (percentage >= 50) {

        resultMessage.textContent =
            "Good job! Keep practicing!";

    } else {

        resultMessage.textContent =
            "Keep learning! You can do better!";

    }

}

// RESTART QUIZ

restartBtn.addEventListener("click", function () {

    clearInterval(timerInterval);

    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");

    timerElement.classList.remove("warning");

    timerElement.textContent = "⏱ 15:00";

});
