const startBtn = document.getElementById("startBtn");
const gameForm = document.getElementById("gameForm");
const guessInput = document.getElementById("guessInput");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");
const historyList = document.getElementById("history");

let secretNumber;
let attempts;
let guesses = [];

startBtn.addEventListener("click", () => {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    guesses = [];

    startBtn.classList.add("hidden");
    gameForm.classList.remove("hidden");
    message.textContent = "";
});

gameForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const guess = Number(guessInput.value);
    attempts++;
    guesses.push(guess);

    if (guess < secretNumber) {
        message.textContent = "Moc nízko!";
    } else if (guess > secretNumber) {
        message.textContent = "Moc vysoko!";
    } else {
        message.textContent = "Gratuluji! Uhodl jsi.";
        gameForm.classList.add("hidden");
        restartBtn.classList.remove("hidden");
        saveGame();
        renderHistory();
    }

    guessInput.value = "";
});

restartBtn.addEventListener("click", () => {
    restartBtn.classList.add("hidden");
    startBtn.classList.remove("hidden");
    message.textContent = "";
});

function saveGame() {
    const history = JSON.parse(localStorage.getItem("history")) || [];

    history.push({
        number: secretNumber,
        attempts: attempts,
        guesses: guesses
    });

    localStorage.setItem("history", JSON.stringify(history));
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem("history")) || [];
    historyList.innerHTML = "";

    history.forEach((game, index) => {
        const li = document.createElement("li");
        li.textContent = `Hra ${index + 1}: číslo ${game.number}, pokusy ${game.attempts}, tipy: ${game.guesses.join(", ")}`;
        historyList.appendChild(li);
    });
}

renderHistory();
