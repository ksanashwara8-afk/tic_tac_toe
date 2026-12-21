const board = require("./game.js");

const main = () => {
    const world = board.create();

    while (world.running()) {
        world.update();
        world.draw();
    }

    world.teardown();
};

main();
