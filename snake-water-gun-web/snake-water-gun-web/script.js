
// ======================================
// SNAKE WATER GUN GAME
// Complete JavaScript
// ======================================


// GAME VARIABLES

let playerName = "";
let playerScore = 0;
let computerScore = 0;
let totalRounds = 0;

let gameOver = false;
let soundEnabled = true;

let audioContext = null;


// CHOICE DATA

const choices = [
    {
        name: "Snake",
        emoji: "🐍"
    },
    {
        name: "Water",
        emoji: "💧"
    },
    {
        name: "Gun",
        emoji: "🔫"
    }
];


// GET HTML ELEMENTS

const homeScreen = document.getElementById("home-screen");
const gameScreen = document.getElementById("game-screen");

const playerNameInput = document.getElementById("player-name");

const startButton = document.getElementById("start-btn");

const choiceButtons = document.querySelectorAll(".choice-btn");

const soundToggle = document.getElementById("sound-toggle");


// ======================================
// SOUND SYSTEM
// ======================================

function playSound(frequency, duration = 0.15, type = "sine") {

    if (!soundEnabled) return;

    try {

        if (!audioContext) {
            audioContext = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();

        const gain = audioContext.createGain();

        oscillator.type = type;

        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(
            0.12,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + duration
        );

        oscillator.connect(gain);

        gain.connect(audioContext.destination);

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + duration
        );

    } catch (error) {
        console.log("Sound could not play:", error);
    }
}


function playClickSound() {
    playSound(500, 0.1);
}


function playWinSound() {
    playSound(750, 0.2);
}


function playLoseSound() {
    playSound(250, 0.25, "triangle");
}


function playVictorySound() {

    playSound(600, 0.2);

    setTimeout(() => {
        playSound(800, 0.2);
    }, 180);

    setTimeout(() => {
        playSound(1000, 0.3);
    }, 360);
}


function playDrawSound() {
    playSound(400, 0.15, "triangle");
}


// SOUND ON/OFF BUTTON

soundToggle.addEventListener("click", () => {

    soundEnabled = !soundEnabled;

    soundToggle.textContent = soundEnabled
        ? "🔊 Sound ON"
        : "🔇 Sound OFF";

    if (soundEnabled) {
        playClickSound();
    }

});


// ======================================
// START GAME
// ======================================

function startGame() {

    

    const name = playerNameInput.value.trim();

    if (name === "") {

        alert("Please enter your name!");

        playerNameInput.focus();

        return;
    }

    playerName = name;

    resetMatch();

    homeScreen.hidden = true;

    gameScreen.hidden = false;

    document.getElementById("player-label").textContent =
        playerName;

    document.getElementById("welcome-text").textContent =
        "Welcome " + playerName + "! Good luck!";

    playClickSound();

}
startButton.addEventListener("click", startGame);

playerNameInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        startGame();
    }
});


// ======================================
// RESET MATCH
// ======================================

function resetMatch() {

    playerScore = 0;

    computerScore = 0;

    totalRounds = 0;

    gameOver = false;

    updateScoreboard();

    updateStatistics();

    document.getElementById("round-number").textContent = 1;

    document.getElementById("result-text").textContent =
        "Make your first move!";

    document.getElementById("round-message").textContent =
        "Choose Snake, Water or Gun.";

    document.getElementById("player-choice").textContent = "❔";

    document.getElementById("computer-choice").textContent = "❔";

    document.getElementById("history-list").innerHTML =
        '<p class="empty-history">No rounds played yet.</p>';

    document.getElementById("match-over").hidden = true;

    choiceButtons.forEach(button => {
        button.disabled = false;
    });

}


// ======================================
// PLAYER CHOICE
// ======================================

choiceButtons.forEach(button => {

    button.addEventListener("click", () => {

        const playerChoice = Number(button.dataset.choice);

        playRound(playerChoice);

    });

});


// ======================================
// MAIN GAME LOGIC
// ======================================

function playRound(playerChoice) {

    if (gameOver) return;

    playClickSound();

    // Computer chooses randomly

    const computerChoice = Math.floor(Math.random() * 3);

    totalRounds++;

    let result = "";


    // DISPLAY PLAYER AND COMPUTER CHOICES

    document.getElementById("player-choice").textContent =
        choices[playerChoice].emoji;

    document.getElementById("computer-choice").textContent =
        choices[computerChoice].emoji;


    // COMPARE CHOICES

    if (playerChoice === computerChoice) {

        result = "It's a Draw!";

        playDrawSound();

    }

    else if (
        (playerChoice - computerChoice + 3) % 3 === 2
    ) {

        result = "You Won! 🎉";

        playerScore++;

        playWinSound();

    }

    else {

        result = "Computer Won!";

        computerScore++;

        playLoseSound();

    }


    // DISPLAY ROUND RESULT

    document.getElementById("result-text").textContent = result;

    document.getElementById("round-message").textContent =
        choices[playerChoice].name +
        " vs " +
        choices[computerChoice].name;


    // UPDATE SCOREBOARD

    updateScoreboard();

    updateStatistics();


    // UPDATE ROUND NUMBER

    document.getElementById("round-number").textContent =
        totalRounds < 5 ? totalRounds + 1 : 5;


    // ADD ROUND HISTORY

    addHistory(
        totalRounds,
        choices[playerChoice],
        choices[computerChoice],
        result
    );


    // CHECK MATCH END

    if (
        playerScore === 3 ||
        computerScore === 3 ||
        totalRounds === 5
    ) {

        endGame();

    }

}


// ======================================
// UPDATE SCOREBOARD
// ======================================

function updateScoreboard() {

    document.getElementById("player-score").textContent =
        playerScore;

    document.getElementById("computer-score").textContent =
        computerScore;

}


// ======================================
// ROUND HISTORY
// ======================================

function addHistory(round, player, computer, result) {

    const historyList = document.getElementById("history-list");

    if (round === 1) {
        historyList.innerHTML = "";
    }

    const item = document.createElement("div");

    item.className = "history-item";

    const roundText = document.createElement("span");

    roundText.textContent = "Round " + round;

    const choiceText = document.createElement("span");

    choiceText.textContent =
        player.emoji + " vs " + computer.emoji;

    const resultText = document.createElement("strong");

    resultText.textContent = result;

    item.appendChild(roundText);

    item.appendChild(choiceText);

    item.appendChild(resultText);

    historyList.appendChild(item);

}


// ======================================
// MATCH STATISTICS
// ======================================

function updateStatistics() {

    document.getElementById("total-played").textContent =
        totalRounds;

    document.getElementById("total-wins").textContent =
        playerScore;

    document.getElementById("total-losses").textContent =
        computerScore;

    document.getElementById("total-draws").textContent =
        totalRounds - playerScore - computerScore;

}


// ======================================
// END GAME
// ======================================

function endGame() {

    gameOver = true;

    const finalResult = document.getElementById("final-result");

    const finalMessage = document.getElementById("final-message");

    document.getElementById("match-over").hidden = false;


    if (playerScore > computerScore) {

        finalResult.textContent =
            "🏆 " + playerName + " WON THE MATCH!";

        finalMessage.textContent =
            "Amazing performance! You defeated the computer.";

        playVictorySound();

    }

    else if (computerScore > playerScore) {

        finalResult.textContent =
            "🏆 COMPUTER WON THE MATCH!";

        finalMessage.textContent =
            "Better luck next time! Try again.";

        playLoseSound();

    }

    else {

        finalResult.textContent =
            "🤝 MATCH DRAW!";

        finalMessage.textContent =
            "Both players performed equally!";

    }


    // DISABLE CHOICE BUTTONS

    choiceButtons.forEach(button => {
        button.disabled = true;
    });

}


// ======================================
// PLAY AGAIN
// ======================================

document.getElementById("play-again").addEventListener(
    "click",
    () => {

        resetMatch();

        playClickSound();

    }
);


// ======================================
// NEW PLAYER
// ======================================

document.getElementById("new-player").addEventListener(
    "click",
    () => {

        gameScreen.hidden = true;

        homeScreen.hidden = false;

        playerNameInput.value = "";

        playerNameInput.focus();

        playClickSound();

    }
);


// ======================================
// KEYBOARD SHORTCUTS
// ======================================

document.addEventListener("keydown", event => {

    if (gameScreen.hidden || gameOver) return;

    if (event.target.tagName === "INPUT") return;

    const keyMap = {
        "1": 0,
        "2": 1,
        "3": 2
    };

    if (Object.prototype.hasOwnProperty.call(keyMap, event.key)) {

        playRound(keyMap[event.key]);

    }

});


// ======================================
// INITIAL SETTINGS
// ======================================

homeScreen.hidden = false;

gameScreen.hidden = true;

updateScoreboard();

updateStatistics();

