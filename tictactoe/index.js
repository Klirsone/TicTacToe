const boardElement = document.querySelector('#board');
const messageElement = document.querySelector('#message');
const restartButton = document.querySelector('#restart');

const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

let fields = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;

function showTurn() {
    messageElement.classList.remove('is-over');
    messageElement.innerHTML = `Na tahu je <strong>${currentPlayer}</strong>`;
}

function startNewGame() {
    fields = Array(9).fill('');
    currentPlayer = 'X';
    gameOver = false;
    boardElement.innerHTML = '';

    fields.forEach((_, index) => {
        const cell = document.createElement('button');
        cell.className = 'cell';
        cell.type = 'button';
        cell.dataset.index = index;
        cell.setAttribute('aria-label', `Políčko ${index + 1}, prázdné`);
        boardElement.append(cell);
    });

    showTurn();
}

function getWinningLine() {
    return winningLines.find(([a, b, c]) =>
        fields[a] && fields[a] === fields[b] && fields[a] === fields[c]
    );
}