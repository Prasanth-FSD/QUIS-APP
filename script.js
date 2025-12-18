// define question and answer as array

var question = [
 {question: " what is your name ?",
 Choices: ["jim,deo,das,jos"],
 Answer:"jim",
 }, 

 {question: " what is css ?",
 Choices: ["jim,deo,das,style"],
 Answer:"style"},

 {question: " what is your color ?",
 Choices: ["jim,deo,das,red"],
 Answer:"red"},
 
 {question: " what is your number ?",
 Choices: ["jim,1234,das,jos"],
 Answer:"1234"},
 
 {question: " what is you like ?",
 Choices: ["fsd,cs,cloud,Backend"],
 Answer:"Backend"},
 

] 
var currentQuestionIndex = 0;
var score = 0;

// Display Questions
function displayQuestion() {
  if (currentQuestionIndex < questions.length) {
    var currentQuestion = questions[currentQuestionIndex];
    document.getElementById("question").innerText = currentQuestion.question;

    for (let i = 0; i < currentQuestion.choices.length; i++) {
      let button = document.getElementById("btn" + i);
      button.innerText = currentQuestion.choices[i];
      button.onclick = function () {
        checkAnswer(currentQuestion.choices[i]);
      };
    }

    document.getElementById("progress").innerText =
      "Question " + (currentQuestionIndex + 1) + " of " + questions.length;
  } else {
    showScores();
  }
} 
function showScores() {
  document.getElementById("quiz").innerHTML =
    "<h2>Quiz Completed!</h2> <h2>Your Score: " +
    score +
    "</h2><a href='index.html'>Take Quiz Again</a>";
}

function checkAnswer(answer) {
  debugger;
  var correctAnswer = questions[currentQuestionIndex].answer;
  if (answer === correctAnswer) {
    score++;
  }
  currentQuestionIndex++;
  displayQuestion();
}

// Start countdown timer
var timeLeft = 60;
var countdownElement = document.getElementById("count-down");

function startCountdown() {
  var timer = setInterval(function () {
    if (timeLeft <= 0) {
      clearInterval(timer);
    } else {
      countdownElement.innerText = "Time Left: " + timeLeft + " seconds";
      timeLeft--;
    }
  }, 1000);
}

displayQuestion();
startCountdown();