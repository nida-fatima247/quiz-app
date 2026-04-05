
const configContainer = document.querySelector(".config-container");
const quizContainer = document.querySelector(".quiz-container");
const answerOptions = document.querySelector(".answer-options");
const nextQuestionBtn = document.querySelector(".next-question-btn");
const questionStatus = document.querySelector(".question-status");
const timerDisplay = document.querySelector(".time-duration");
const resultContainer = document.querySelector(".result-container")



const resetTimer = () =>{
    clearInterval(timer);
    currentTime = QUIZ_TIME_LIMIT;
    timerDisplay.textContent =`${currentTime}s`;
}

const QUIZ_TIME_LIMIT = 10;
let currentTime = QUIZ_TIME_LIMIT;
let timer = null;


let quizCategory = "programming";
let numberofQuestions = 10;
let currentQuestion = null;
const questionIndexHistory = [];
let correctAnswersCount = 0;


const showQuizResult = ()=> {
    quizContainer.style.display = "none";
    resultContainer.style.display = "block";

    const resultText = `You answered <b>${correctAnswersCount}</b> out of <b>${numberofQuestions}</b> questions correct.`;
    document.querySelector(".result-message").innerHTML = resultText;
}


const startTimer = () =>{
    timer = setInterval(() =>{
        currentTime--;
        timerDisplay.textContent =`${currentTime}s`;

        if(currentTime <= 0){
            clearInterval(timer);
            highlightCorrectAnswer();
            nextQuestionBtn.style.visibility = "visible";

            answerOptions.querySelectorAll(".answer-option").forEach(option => option.style.pointerEvents = "none");
        }

    }, 1000);

}

const getRandomQuestion = () =>{
    const categoryQuestions = questions.find(
        cat => cat.category.toLowerCase() === quizCategory.toLowerCase()
).questions || [];


if(questionIndexHistory.length >= Math.min(categoryQuestions.length, numberofQuestions)) {
    return showQuizResult();
}

const availableQuestion = categoryQuestions.filter((_, index) => !questionIndexHistory.includes(index));

const randonIndex = Math.floor(Math.random() * availableQuestion.length);
const randomQuestion = availableQuestion[randonIndex];

//const randomQuestion = categoryQuestions[Math.floor(Math.random() * categoryQuestions.length)];//


questionIndexHistory.push(categoryQuestions.indexOf(randomQuestion));
    return randomQuestion;

};

const highlightCorrectAnswer = () =>{
    const correctOption = answerOptions.querySelectorAll(".answer-option")[currentQuestion.correctAnswer];
    correctOption.classList.add("correct");
    const iconHTML = `<span class="material-symbols-outlined">check_circle</span>`;
    correctOption.insertAdjacentHTML("beforeend", iconHTML);
    correctAnswersCount.insertAdjacent("before")


}
const handleAnswer = (option, answerIndex) => {
    clearInterval(timer);

    const isCorrect = currentQuestion.correctAnswer === answerIndex;
    option.classList.add(isCorrect ? 'correct' : 'incorrect');
    !isCorrect ? highlightCorrectAnswer() : correctAnswersCount++;

    const iconHTML = `<span class="material-symbols-outlined">${isCorrect ? 'check_circle' :'cancel' } </span>`;
    option.insertAdjacentHTML("beforeend", iconHTML);


    answerOptions.querySelectorAll(".answer-option").forEach( option => option.style.pointerEvents ="none");
}

const renderQuestion = () => {
    currentQuestion = getRandomQuestion();
     if(!currentQuestion) return; 

     resetTimer();
     startTimer();


     answerOptions.innerHTML = "" ;
     document.querySelector(".quiz-question") .textContent = currentQuestion.question;
     questionStatus.innerHTML = `<b>${questionIndexHistory.length}</b> of <b>${numberofQuestions}</b> Questions `;


     currentQuestion.options.forEach((option, index) => {
        const li = document.createElement("li");
        li.classList.add("answer-option");
        li.textContent = option;
        answerOptions.appendChild(li);
        li.addEventListener("click", () => handleAnswer(li, index));
     })
}


const startQuiz = () =>{
     configContainer.style.display = "none";
     quizContainer.style.display = "block";


     quizCategory = configContainer.querySelector(".category-option.active").textContent;
     numberofQuestions = parseInt(configContainer.querySelector(".question-option.active").textContent);
     renderQuestion();
}



document.querySelectorAll(".category-option, .question-option").forEach(option => {
    option.addEventListener("click", () => {
        option.parentNode.querySelector(".active").classList.remove("active");
        option.classList.add("active");
    });
});

const resetQuiz = () => {
    resetTimer();
    correctAnswersCount = 0;
    questionIndexHistory.length = 0;
    configContainer.style.display = "block";
    resultContainer.style.display = "none";
}


nextQuestionBtn.addEventListener("click" , renderQuestion);
document.querySelector(".try-again-btn").addEventListener("click" , resetQuiz);
document.querySelector(".start-quiz-btn").addEventListener("click" , startQuiz);


