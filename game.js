const r = require("raylib");

const checkWinner = (board, player) => {
    const winPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    for (const pattern of winPatterns) {
        const [a, b, c] = pattern;

        if (board[a] === player && board[b] === player && board[c] === player) {
            return true;
        }
    }
    return false;
};

const checkDraw = (board) => board.every((cell) => cell !== "");

const drawSymbols = (board) => {
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") continue;

        const row = Math.floor(i / 3);
        const col = i % 3;

        const x = 170 + col * 150;
        const y = 140 + row * 150;

        const color = board[i] === "X" ? r.RED : r.BLUE;

        r.DrawText(board[i], x, y, 80, color);
    }
};

module.exports = {
    checkWinner,
    checkDraw,
    drawSymbols,
};
