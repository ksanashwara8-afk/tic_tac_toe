// const board = require("./board.js");

// const loop = (world) => {
//     while (board.running()) {
//         board.update(world);
//         board.draw(world);
//     }
// };

// const main = () => {
//     const world = board.setup();
//     loop(world);
//     board.teardown();
// };

// main();

const board = require("./board.js");

const main = () => {
    const world = board.create();

    while (world.running()) {
        world.update();
        world.draw();
    }

    world.teardown();
};

main();
