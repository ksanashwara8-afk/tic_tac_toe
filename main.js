const board = require("./board.js");

const loop = (world) => {
    while (board.running()) {
        board.update(world);
        board.draw(world);
    }
};

const main = () => {
    const world = board.setup();
    loop(world);
    board.teardown();
};

main();
