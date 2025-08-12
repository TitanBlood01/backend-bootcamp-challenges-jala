function createCatRacer(name) {
    let totalCatDistance = 0;

    return function() {
        const distanceCatRunned = Math.floor(Math.random() * 5) + 1;

        totalCatDistance += distanceCatRunned;

        return `${name} ran ${distanceCatRunned} meters! Total: ${totalCatDistance} meters`;
    };
}

module.exports = { createCatRacer };