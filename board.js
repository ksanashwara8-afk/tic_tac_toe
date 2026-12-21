const r = require("raylib");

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

const checkWinner = (board, player) =>
    winPatterns.some(
        ([a, b, c]) =>
            board[a] === player && board[b] === player && board[c] === player,
    );

const checkDraw = (board) => board.every((cell) => cell !== "");

const drawSymbols = (board) => {
    board.forEach((player, index) => {
        if (player === "") return;

        const row = Math.floor(index / 3);
        const col = index % 3;

        const x = 170 + col * 150;
        const y = 140 + row * 150;

        const colors = { X: r.RED, O: r.BLUE };

        r.DrawText(player, x, y, 80, colors[player]);
    });
};

module.exports = {
    checkWinner,
    checkDraw,
    drawSymbols,
};
