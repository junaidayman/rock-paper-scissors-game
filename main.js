// 1. Game data
const HANDS = { rock: "✊", paper: "✋", scissors: "✌️" };
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" }; // key beats value
const scores = { player: 0, computer: 0, draw: 0 };
let timer = null; // set while a round is in progress

// 2. Select DOM elements
const playerHand = document.getElementById("player-hand");
const computerHand = document.getElementById("computer-hand");
const resultText = document.getElementById("result");
const historyList = document.getElementById("history");
const resetButton = document.getElementById("reset");
const choiceButtons = document.querySelectorAll(".choice");

// 3. Game logic
function getComputerChoice() {
  const options = Object.keys(HANDS);
  return options[Math.floor(Math.random() * options.length)];
}

function getWinner(player, computer) {
  if (player === computer) return "draw";
  return BEATS[player] === computer ? "player" : "computer";
}

// 4. Update the page
function setButtonsDisabled(disabled) {
  choiceButtons.forEach((button) => (button.disabled = disabled));
}

function showResult(message, type) {
  resultText.textContent = message;
  resultText.className = type ? `result ${type}` : "result";
}

function updateScores() {
  for (const key in scores) {
    document.getElementById(`${key}-score`).textContent = scores[key];
  }
}

function addHistory(player, computer, winner) {
  const labels = { player: "You won", computer: "You lost", draw: "Draw" };
  const item = document.createElement("li");
  item.textContent = `${HANDS[player]} vs ${HANDS[computer]}: ${labels[winner]}`;
  historyList.prepend(item);
  if (historyList.children.length > 5) historyList.lastElementChild.remove();
}

function clearHands() {
  [playerHand, computerHand].forEach((hand) => hand.classList.remove("winner", "shake"));
}

function playRound(player) {
  if (timer) return;
  setButtonsDisabled(true);
  clearHands();
  playerHand.textContent = computerHand.textContent = HANDS.rock;
  playerHand.classList.add("shake");
  computerHand.classList.add("shake");
  showResult("Rock, paper, scissors...");

  timer = setTimeout(() => {
    const computer = getComputerChoice();
    const winner = getWinner(player, computer);

    clearHands();
    playerHand.textContent = HANDS[player];
    computerHand.textContent = HANDS[computer];
    scores[winner]++;
    updateScores();
    addHistory(player, computer, winner);

    if (winner === "player") {
      playerHand.classList.add("winner");
      showResult(`You win! ${player} beats ${computer}`, "win");
    } else if (winner === "computer") {
      computerHand.classList.add("winner");
      showResult(`You lose! ${computer} beats ${player}`, "lose");
    } else {
      showResult(`It's a draw! Both chose ${player}`, "draw");
    }

    timer = null;
    setButtonsDisabled(false);
  }, 500);
}

function resetGame() {
  clearTimeout(timer);
  timer = null;
  scores.player = scores.computer = scores.draw = 0;
  updateScores();
  clearHands();
  playerHand.textContent = computerHand.textContent = "❔";
  historyList.replaceChildren();
  showResult("Choose your move");
  setButtonsDisabled(false);
}

// 5. Event listeners
choiceButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});

resetButton.addEventListener("click", resetGame);

document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  const keys = { r: "rock", p: "paper", s: "scissors" };
  const choice = keys[event.key.toLowerCase()];
  if (choice) playRound(choice);
});