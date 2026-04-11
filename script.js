const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetButton = document.getElementById('reset');
const pScoreElem = document.getElementById('player-score');
const aScoreElem = document.getElementById('ai-score');
const dScoreElem = document.getElementById('draw-score');

let board = ["", "", "", "", "", "", "", "", ""];
let scores = { x: 0, o: 0, draw: 0 };
const HUMAN = "X";
const AI = "O";

cells.forEach(cell => cell.addEventListener('click', handleHumanClick));
resetButton.addEventListener('click', resetGame);

function handleHumanClick(e) {
    const index = e.target.getAttribute('data-index');
    if (board[index] === "" && !checkWinner(board)) {
        makeMove(index, HUMAN);
        if (!checkWinner(board) && board.includes("")) {
            statusText.innerText = "Robot thinking...";
            setTimeout(aiMove, 500);
        }
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].innerText = player;
    cells[index].classList.add(player.toLowerCase());
    
    let result = checkWinner(board);
    if (result) {
        handleEndGame(result);
    }
}

function handleEndGame(result) {
    if (result === "tie") {
        statusText.innerText = "It's a Draw!";
        scores.draw++;
        dScoreElem.innerText = scores.draw;
    } else {
        statusText.innerText = result === HUMAN ? "You Won!" : "Robot Won!";
        if (result === HUMAN) {
            scores.x++;
            pScoreElem.innerText = scores.x;
        } else {
            scores.o++;
            aScoreElem.innerText = scores.o;
        }
    }
}

function aiMove() {
    let bestScore = -Infinity;
    let move;
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = AI;
            let score = minimax(board, 0, false);
            board[i] = "";
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }
    makeMove(move, AI);
    if (!checkWinner(board)) statusText.innerText = "Your turn!";
}

function minimax(board, depth, isMaximizing) {
    let result = checkWinner(board);
    if (result === AI) return 10 - depth;
    if (result === HUMAN) return depth - 10;
    if (result === "tie") return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === "") {
                board[i] = AI;
                let score = minimax(board, depth + 1, false);
                board[i] = "";
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === "") {
                board[i] = HUMAN;
                let score = minimax(board, depth + 1, true);
                board[i] = "";
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function checkWinner(b) {
    const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (let combo of wins) {
        if (b[combo[0]] && b[combo[0]] === b[combo[1]] && b[combo[0]] === b[combo[2]]) return b[combo[0]];
    }
    return b.includes("") ? null : "tie";
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('x', 'o');
    });
    statusText.innerText = "Your turn!";
}