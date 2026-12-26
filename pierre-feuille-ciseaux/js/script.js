
/* =================================
   DUEL ARENA - GAME LOGIC
================================= */

// Récupération des éléments HTML
const choiceButtons = document.querySelectorAll(".choice-card");

const playerScoreElement = document.getElementById("player-score");
const computerScoreElement = document.getElementById("computer-score");

const playerChoiceElement = document.getElementById("player-choice");
const computerChoiceElement = document.getElementById("computer-choice");

const resultMessage = document.getElementById("result-message");
const resultDescription = document.getElementById("result-description");

const roundCounter = document.getElementById("round-counter");
const progressFill = document.getElementById("progress-fill");

const resetButton = document.getElementById("reset-btn");

const historyList = document.getElementById("history-list");
const historyCount = document.getElementById("history-count");


// Variables du jeu
let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;

const MAX_SCORE = 3;

let gameFinished = false;

let history = [];


// Les choix possibles
const choices = {
    rock: {
        name: "ROCK",
        icon: "✊"
    },

    paper: {
        name: "PAPER",
        icon: "✋"
    },

    scissors: {
        name: "SCISSORS",
        icon: "✌️"
    }
};


// Choix aléatoire de l'ordinateur
function getComputerChoice() {

    const availableChoices = ["rock", "paper", "scissors"];

    const randomIndex = Math.floor(
        Math.random() * availableChoices.length
    );

    return availableChoices[randomIndex];
}


// Déterminer le résultat du duel
function determineWinner(player, computer) {

    if (player === computer) {
        return "draw";
    }

    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "win";
    }

    return "lose";
}


// Afficher les choix des deux joueurs
function displayChoices(player, computer) {

    playerChoiceElement.textContent = choices[player].icon;
    computerChoiceElement.textContent = choices[computer].icon;

    // Restart animation
    playerChoiceElement.style.animation = "none";
    computerChoiceElement.style.animation = "none";

    void playerChoiceElement.offsetWidth;
    void computerChoiceElement.offsetWidth;

    playerChoiceElement.style.animation = "choiceAppear 0.45s ease";
    computerChoiceElement.style.animation = "choiceAppear 0.45s ease";
}

// Mettre à jour le tableau des scores
function updateScoreboard() {

    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;

    // Count decisive rounds only
    const decisiveRounds = playerScore + computerScore;

    roundCounter.textContent =
        `WINS ${decisiveRounds} / ${MAX_SCORE * 2}`;

    // Update progress bar
    const progress =
        (decisiveRounds / (MAX_SCORE * 2)) * 100;

    progressFill.style.width = `${progress}%`;
}

// Afficher le résultat
function displayResult(result) {

    // Reset previous effects
    resultMessage.classList.remove("winner-effect", "loser-effect");

    void resultMessage.offsetWidth;

    if (result === "win") {

        resultMessage.textContent = "VICTORY!";
        resultMessage.style.color = "#52f2bd";

        resultDescription.textContent =
            "Amazing move! You won this round.";

        resultMessage.classList.add("winner-effect");

    } else if (result === "lose") {

        resultMessage.textContent = "DEFEAT!";
        resultMessage.style.color = "#ff5db1";

        resultDescription.textContent =
            "The AI won this round. Try again!";

        resultMessage.classList.add("loser-effect");

    } else {

        resultMessage.textContent = "DRAW!";
        resultMessage.style.color = "#35d9ff";

        resultDescription.textContent =
            "Both players chose the same weapon.";

    }
}


// Enregistrer une manche dans l'historique
function addToHistory(player, computer, result) {

    const historyItem = document.createElement("div");

    historyItem.style.display = "flex";
    historyItem.style.justifyContent = "space-between";
    historyItem.style.alignItems = "center";
    historyItem.style.padding = "13px 5px";
    historyItem.style.borderBottom =
        "1px solid rgba(255,255,255,0.07)";

    const roundLabel = document.createElement("span");

    roundLabel.textContent = `ROUND ${roundNumber}`;

    roundLabel.style.color = "#9699b8";
    roundLabel.style.fontSize = "11px";

    const choicesLabel = document.createElement("span");

    choicesLabel.textContent =
        `${choices[player].icon} VS ${choices[computer].icon}`;

    choicesLabel.style.fontSize = "16px";

    const resultLabel = document.createElement("strong");

    if (result === "win") {

        resultLabel.textContent = "WIN";
        resultLabel.style.color = "#52f2bd";

    } else if (result === "lose") {

        resultLabel.textContent = "LOSE";
        resultLabel.style.color = "#ff5db1";

    } else {

        resultLabel.textContent = "DRAW";
        resultLabel.style.color = "#35d9ff";

    }

    resultLabel.style.fontSize = "10px";

    historyItem.appendChild(roundLabel);
    historyItem.appendChild(choicesLabel);
    historyItem.appendChild(resultLabel);

    historyList.prepend(historyItem);

    history.push({
        round: roundNumber,
        player: player,
        computer: computer,
        result: result
    });

    historyCount.textContent =
        `${history.length} ROUNDS`;
}


// Vérifier si la partie est terminée
function checkGameOver() {

    if (playerScore >= MAX_SCORE) {

        gameFinished = true;

        resultMessage.textContent = "CHAMPION! 🏆";
        resultMessage.style.color = "#52f2bd";

        resultDescription.textContent =
            "Congratulations! You won the match!";

    } else if (computerScore >= MAX_SCORE) {

        gameFinished = true;

        resultMessage.textContent = "GAME OVER!";
        resultMessage.style.color = "#ff5db1";

        resultDescription.textContent =
            "The AI won the match. Better luck next time!";

    }

}


// Lancer une manche
function playRound(playerChoice) {

    // Vérifier si la partie est terminée
    if (gameFinished) {
        return;
    }

    // Choix de l'ordinateur
    const computerChoice = getComputerChoice();

    // Afficher les deux choix
    displayChoices(playerChoice, computerChoice);

    // Déterminer le gagnant
    const result = determineWinner(
        playerChoice,
        computerChoice
    );

    // Mise à jour des scores
    if (result === "win") {

        playerScore++;

    } else if (result === "lose") {

        computerScore++;

    }

    // Incrémenter le nombre de manches
    if (result !== "draw") {
    roundNumber++;
    }

    // Afficher les résultats
    displayResult(result);

    // Actualiser les scores
    updateScoreboard();

    // Ajouter à l'historique
    addToHistory(playerChoice, computerChoice, result);

    // Vérifier la fin du match
    checkGameOver();

}


// Événements des boutons de choix
choiceButtons.forEach(button => {

    button.addEventListener("click", function() {

        const playerChoice = this.dataset.choice;

        playRound(playerChoice);

    });

});


// Réinitialiser la partie
function resetGame() {

    playerScore = 0;

    computerScore = 0;

    roundNumber = 0;

    gameFinished = false;

    history = [];

    playerChoiceElement.textContent = "?";

    computerChoiceElement.textContent = "?";

    resultMessage.textContent = "READY TO FIGHT?";

    resultMessage.style.color = "#f4f3ff";

    resultDescription.textContent =
        "Select your weapon to start the battle.";

    historyList.innerHTML = `
        <p class="empty-history">
            No battles yet. Your story starts here.
        </p>
    `;

    historyCount.textContent = "0 ROUNDS";

    updateScoreboard();

}


// Événement du bouton New Game
resetButton.addEventListener("click", resetGame);


// Initialisation du jeu
updateScoreboard();
