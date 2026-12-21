const r = require("raylib");
const board = require("./board");

const create = () => {
    const screen = { width: 650, height: 650, title: "TIC TAC TOE", fps: 60 };

    const world = {
        board: ["", "", "", "", "", "", "", "", ""],
        currentPlayer: "X",
        gameOver: false,
        winner: "",
    };

    const players = { X: "O", O: "X" };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.fps);

    const getCellIndex = (mouse) => {
        const col = Math.floor((mouse.x - 100) / 150);
        const row = Math.floor((mouse.y - 100) / 150);

        const isOutside = row < 0 || row > 2 || col < 0 || col > 2;

        return isOutside ? -1 : row * 3 + col;
    };

    const updateWinner = () => {
        world.winner = board.checkWinner(world.board, world.currentPlayer)
            ? world.currentPlayer
            : board.checkDraw(world.board)
              ? "Draw"
              : "";

        world.gameOver = world.winner !== "";
    };

    const playMove = (index) => {
        if (index === -1 || world.board[index] !== "") return;

        world.board[index] = world.currentPlayer;

        updateWinner();

        if (!world.gameOver) {
            world.currentPlayer = world.currentPlayer === "X" ? "O" : "X";
        }
    };

    const update = () => {
        if (world.gameOver) return;

        if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) return;

        const index = getCellIndex(r.GetMousePosition());

        playMove(index);
    };

    const drawStatus = () => {
        const messages = {
            X: "X Wins!",
            O: "O Wins!",
            Draw: "Game Draw!",
            "": `Turn: ${world.currentPlayer}`,
        };

        const colors = {
            X: r.GREEN,
            O: r.GREEN,
            Draw: r.GRAY,
            "": r.BLACK,
        };

        r.DrawText(messages[world.winner], 220, 40, 40, colors[world.winner]);
    };

    const draw = () => {
        r.BeginDrawing();
        r.ClearBackground(r.RAYWHITE);

        r.DrawLine(250, 120, 250, 570, r.BLACK);
        r.DrawLine(430, 120, 430, 570, r.BLACK);

        r.DrawLine(100, 250, 580, 250, r.BLACK);
        r.DrawLine(100, 400, 580, 400, r.BLACK);

        board.drawSymbols(world.board);
        drawStatus();

        r.EndDrawing();
    };

    const running = () => !r.WindowShouldClose();

    const teardown = () => {
        r.CloseWindow();
    };

    return { running, update, draw, teardown };
};

module.exports = { create };
