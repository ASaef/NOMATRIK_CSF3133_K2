// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Starts the session after validating the player's name
function startGame() {
  const nameInput = document.getElementById("playerName").value.trim();

  if (nameInput === "") {
    alert("Please enter your name.");
    return;
  }

  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + nameInput + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date();
  document.getElementById("result").style.color = "#1f2937";
  document.getElementById("result").innerHTML = "Game started! Make your choice.";
}

// Randomly selects Rock, Paper, or Scissors
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const index = Math.floor(Math.random() * 3);
  return choices[index];
}

// Plays one round, updates images, scores, colors, and history table
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update both images using src attribute
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  let outcome = "";
  let color = "grey";

  if (playerChoice === computerChoice) {
    outcome = "Draw";
    draws++;
    color = "grey";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    wins++;
    color = "green";
  } else {
    outcome = "Lose";
    losses++;
    color = "red";
  }

  // Store result and refresh scoreboard
  results.push(outcome);
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Announce result with matching color
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = "Round " + roundCount + ": " + outcome + "!";
  resultEl.style.color = color;

  // Append row to history table body
  const historyBody = document.getElementById("historyBody");
  historyBody.innerHTML +=
    "<tr>" +
      "<td>" + roundCount + "</td>" +
      "<td>" + playerChoice + "</td>" +
      "<td>" + computerChoice + "</td>" +
      "<td>" + outcome + "</td>" +
    "</tr>";
}

// Calculates total rounds and rounded win percentage via a for loop
function showSummary() {
  const totalRounds = results.length;
  if (totalRounds === 0) {
    document.getElementById("summary").innerHTML = "No rounds played yet.";
    return;
  }

  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const percentage = Math.round((winCount / totalRounds) * 100);
  document.getElementById("summary").innerHTML =
    "You played " + totalRounds + " rounds and won " + percentage + "%.";
}

// Resets scores, arrays, result text, and history rows
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = "0";
  document.getElementById("losses").innerHTML = "0";
  document.getElementById("draws").innerHTML = "0";
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("summary").innerHTML = "";

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = gameStarted ? "Game reset. Play again!" : "Click Start Game to begin.";
  resultEl.style.color = "#1f2937";
}