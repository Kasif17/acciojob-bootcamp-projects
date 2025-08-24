let player1 = "";
let player2 = "";
let currentPlayer = "";
let currentSymbol = "X";
let gameActive = true;
const cells = document.querySelectorAll(".cell");
const messageDiv = document.querySelector(".message");

document.getElementById("submit").addEventListener("click", () => {
    const p1 = document.getElementById("player-1").value.trim();
    const p2 = document.getElementById("player-2").value.trim();

    if (p1 && p2) {
        player1 = p1;
        player2 = p2;
        currentPlayer = player1;
        document.getElementById("player-form").style.display = "none";
        document.getElementById("game-board").style.display = "block";
        updateMessage(`${currentPlayer}, you're up`);
    } else {
        alert("Please enter names for both players!");
    }
});

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        if (!gameActive || cell.textContent !== "") return;

        cell.textContent = currentSymbol;
        cell.classList.add("taken");

        if (checkWinner()) {
            updateMessage(`${currentPlayer}, congratulations you won!`);
            gameActive = false;
            return;
        }

        switchPlayer();
    });
});

function switchPlayer() {
    currentSymbol = currentSymbol === "X" ? "O" : "X";
    currentPlayer = currentPlayer === player1 ? player2 : player1;
    updateMessage(`${currentPlayer}, you're up`);
}

function updateMessage(msg) {
    messageDiv.textContent = msg;
}

function checkWinner() {
    const winPatterns = [
        [1, 2, 3], [4, 5, 6], [7, 8, 9],
        [1, 4, 7], [2, 5, 8], [3, 6, 9],
        [1, 5, 9], [3, 5, 7]
    ];

    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return (
            document.getElementById(a).textContent === currentSymbol &&
            document.getElementById(b).textContent === currentSymbol &&
            document.getElementById(c).textContent === currentSymbol
        );
    });
}
