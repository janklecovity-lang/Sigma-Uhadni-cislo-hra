const startBtn = document.getElementById("startBtn");
const gameForm = document.getElementById("gameForm");
const guessInput = document.getElementById("guessInput");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");
const historyList = document.getElementById("history");
const difficultySelect = document.getElementById("difficulty");

let secretNumber;
let maxNumber;
let attempts;
let guesses = [];
let lastDifference = null;

startBtn.addEventListener("click", () => {
    maxNumber = Number(difficultySelect.value);
    secretNumber = Math.floor(Math.random() * maxNumber) + 1;

    attempts = 0;
    guesses = [];
    lastDifference = null;

    startBtn.classList.add("hidden");
    gameForm.classList.remove("hidden");
    restartBtn.classList.add("hidden");
    message.textContent = "";

    guessInput.value = "";
});

gameForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const guess = Number(guessInput.value);
    guessInput.classList.remove("error");

    if (!guess || guess < 1 || guess > maxNumber) {
        message.textContent = `Zadej číslo mezi 1 a ${maxNumber}`;
        guessInput.classList.add("error");
        return;
    }

    attempts++;
    guesses.push(guess);

    const difference = Math.abs(secretNumber - guess);

    if (guess === secretNumber) {
        message.textContent = `Gratuluji! Uhodl jsi za ${attempts} pokusů.`;
        gameForm.classList.add("hidden");
        restartBtn.classList.remove("hidden");
        saveGame();
        renderHistory();
        return;
    }

    if (guess < secretNumber) {
        message.textContent = "Moc nízko!";
    } else {
        message.textContent = "Moc vysoko!";
    }

    if (lastDifference !== null) {
        if (difference < lastDifference) {
            message.textContent += "Přihořívá!";
        } else {
            message.textContent += "Ledově!";
        }
    }

    lastDifference = difference;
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
        range: maxNumber,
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
        li.textContent = `Hra ${index + 1}: 1–${game.range}, číslo ${game.number}, pokusy ${game.attempts}, tipy: ${game.guesses.join(", ")}`;
        historyList.appendChild(li);
    });
}

renderHistory();
