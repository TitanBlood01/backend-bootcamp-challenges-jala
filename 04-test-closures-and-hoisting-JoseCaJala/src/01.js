function createCatCounter() {
    let catCounter = 0;

    return function () {
        catCounter++;
        return catCounter;
    };
}

const catCountered = createCatCounter();

catCountered();

module.exports = { createCatCounter };