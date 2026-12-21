const r = require("raylib");
const game = require("./board");

const create = () => {
    const screen = {
        width: 650,
        height: 650,
        title: "TIC TAC TOE",
        fps: 60,
    };

    const world = {
        board: ["", "", "", "", "", "", "", "", ""],
        currentPlayer: "X",
        gameOver: false,
        winner: "",
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.fps);

    const update = () => {
        if (world.gameOver) return;

        if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
            const mouse = r.GetMousePosition();

            const col = Math.floor((mouse.x - 100) / 150);
            const row = Math.floor((mouse.y - 100) / 150);

            if (row < 0 || row > 2 || col < 0 || col > 2) {
                return;
            }

            const index = row * 3 + col;

            if (world.board[index] !== "") return;

            world.board[index] = world.currentPlayer;

            if (game.checkWinner(world.board, world.currentPlayer)) {
                world.gameOver = true;
                world.winner = world.currentPlayer;
            } else if (game.checkDraw(world.board)) {
                world.gameOver = true;
                world.winner = "Draw";
            } else {
                world.currentPlayer = world.currentPlayer === "X" ? "O" : "X";
            }
        }
    };

    const draw = () => {
        r.BeginDrawing();
        r.ClearBackground(r.RAYWHITE);

        r.DrawLine(250, 120, 250, 570, r.BLACK);
        r.DrawLine(430, 120, 430, 570, r.BLACK);

        r.DrawLine(100, 250, 580, 250, r.BLACK);
        r.DrawLine(100, 400, 580, 400, r.BLACK);

        game.drawSymbols(world.board);

        if (world.gameOver) {
            if (world.winner === "Draw") {
                r.DrawText("Game Draw!", 200, 40, 40, r.GRAY);
            } else {
                r.DrawText(world.winner + " Wins!", 220, 40, 40, r.GREEN);
            }
        } else {
            r.DrawText("Turn: " + world.currentPlayer, 220, 40, 40, r.BLACK);
        }

        r.EndDrawing();
    };

    const running = () => !r.WindowShouldClose();

    const teardown = () => {
        r.CloseWindow();
    };

    return { running, update, draw, teardown };
};

module.exports = {
    create,
};
