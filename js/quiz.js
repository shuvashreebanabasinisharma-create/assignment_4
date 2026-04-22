

let index = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").innerText = quizData[index].question;

  let optionsHTML = "";

  quizData[index].options.forEach(opt => {
    optionsHTML += `<button onclick="selectAnswer('${opt}')">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = optionsHTML;

  document.getElementById("progress").innerText =
    `Question ${index + 1} of ${quizData.length}`;
}

function selectAnswer(option) {
  if (option === quizData[index].answer) {
    score++;
  }
}

function nextQuestion() {
  index++;

  if (index < quizData.length) {
    loadQuestion();
  } else {
    localStorage.setItem("score", score);
    location.href = "result.html";
  }
}

loadQuestion();