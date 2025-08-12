function putKittensToSleep() {
    // Don't change kittens name or test will not work
        var kittens = ['TinyEvil', 'Snowball', 'Patches']; 
            for (let i = 0; i < kittens.length; i++) {
                setTimeout(function () {
                console.log(`${kittens[i]} fell asleep.`);
                }, 1000 * i);
            }
    }

module.exports = { putKittensToSleep };