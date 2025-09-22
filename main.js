// Select Elements
let countSpan = document.querySelector(".quiz-info .count span");
let bulletsEle = document.querySelector(".bullets");
let bulletsSpanContainer = document.querySelector(".bullets .spans");
let quizArea = document.querySelector(".quiz-area");
let ansArea = document.querySelector(".ans-area");
let submitbtn = document.querySelector(".submit-btn");
let resultsContainer = document.querySelector(".results");
let countDownEle = document.querySelector(".countdown");
// Set Options
let CurrntIndex = 0;
let rightAnswer = 0;
let countDownInterval = "";

function getQuestions() {
  let myRequest = new XMLHttpRequest();
  myRequest.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
      let questionObject = JSON.parse(this.responseText);
      let questionCount = questionObject.length;
      // Create Bullets + Set Question Count
      createBullets(questionCount);
      // Add Question Data
      addQuestionData(questionObject[CurrntIndex], questionCount);
      // Count Down Start
      countDown(5, questionCount);
      // Click On Submit
      submitbtn.onclick = () => {
        // get right answer
        let theRightAnswer = questionObject[CurrntIndex].right_answer;
        // increase Index
        CurrntIndex++;
        // Check The Answer
        checkAnswer(theRightAnswer, questionCount);
        // Remove Previous Question
        quizArea.innerHTML = "";
        ansArea.innerHTML = "";
        // Add next Question
        addQuestionData(questionObject[CurrntIndex], questionCount);
        // Handle Bullets Data
        handleBullets();
        // restart count down
        clearInterval(countDownInterval);
        countDown(5, questionCount);
        // Show Results
        showRresults(questionCount);
      };
    }
  };
  myRequest.open("GET", "JSON Objects/html.question.JSON", true);
  myRequest.send();
}
getQuestions();

function createBullets(num) {
  countSpan.innerHTML = num;
  // Cerate Bullet
  for (let i = 0; i < num; i++) {
    // Create Span
    let theBullet = document.createElement("span");
    // Check If Its The First Span
    if (i === 0) {
      theBullet.classList = "on";
    }
    // Append Bullet To Main Bullet Container
    bulletsSpanContainer.appendChild(theBullet);
  }
}
function addQuestionData(obj, count) {
  if (CurrntIndex < count) {
    // Create Question Title
    let questionTitle = document.createElement("h2");
    // Create Question Text
    let questionText = document.createTextNode(obj["title"] + " ?");
    questionTitle.appendChild(questionText);
    quizArea.appendChild(questionTitle);
    // Create The Answers
    for (let i = 1; i <= 4; i++) {
      // Create Main Div Answer
      let mainDiv = document.createElement("div");
      mainDiv.className = "answer";
      // Create Radio Input
      let radioInput = document.createElement("input");
      radioInput.name = "question";
      radioInput.type = "radio";
      radioInput.id = `answer_${i}`;
      radioInput.dataset.answer = obj[`answer_${i}`];
      // Make First Option Checked
      if (i === 1) {
        radioInput.checked = true;
      }
      // Create Label
      let theLabel = document.createElement("label");
      // Add For Attribute
      theLabel.htmlFor = `answer_${i}`;
      // Create label Text
      let labelText = document.createTextNode(obj[`answer_${i}`]);
      // Add The Text To Label
      theLabel.appendChild(labelText);
      // Add Input + Label To Main Div
      mainDiv.appendChild(radioInput);
      mainDiv.appendChild(theLabel);
      // Append All Divs To Answer Area
      ansArea.appendChild(mainDiv);
    }
  }
}
function checkAnswer(rAns, count) {
  let answers = document.getElementsByName("question");
  let theChoosenAns = "";
  for (let i = 0; i < answers.length; i++) {
    if (answers[i].checked) {
      theChoosenAns = answers[i].dataset.answer;
    }
  }
  if (rAns === theChoosenAns) {
    rightAnswer++;
  }
}
function handleBullets() {
  let bulletsSpans = document.querySelectorAll(".bullets .spans span");
  let arrayOfSpans = Array.from(bulletsSpans);
  arrayOfSpans.forEach((span, index) => {
    if (CurrntIndex === index) {
      span.className = "on";
    }
  });
}
function showRresults(count) {
  let theResults = "";
  if (CurrntIndex === count) {
    quizArea.remove();
    ansArea.remove();
    submitbtn.remove();
    bulletsEle.remove();
    if (rightAnswer > count / 2 && rightAnswer < count) {
      theResults = `<span class="good">Good</span> ${rightAnswer} From ${count}`;
    } else if (rightAnswer === count) {
      theResults = `<span class="Perfect">Good</span>, All Answers Is Good`;
    } else {
      theResults = `<span class="bad">Bad</span>, ${rightAnswer} From ${count} `;
    }
    resultsContainer.innerHTML = theResults;
    resultsContainer.style.padding = "10px";
    resultsContainer.style.backgroundColor = "white";
    resultsContainer.style.marginTop = "10px";
  }
}
function countDown(duration, count) {
  if (CurrntIndex < count) {
    let minutes, seconds;
    countDownInterval = setInterval(() => {
      minutes = parseInt(duration / 60);
      seconds = parseInt(duration % 60);
      minutes = minutes < 10 ? `0${minutes}` : minutes;
      seconds = seconds < 10 ? `0${seconds}` : seconds;
      countDownEle.innerHTML = `${minutes}:${seconds}`;
      if (--duration < 0) {
        clearInterval(countDownInterval);
        submitbtn.click();
      }
    }, 1000);
  }
}
