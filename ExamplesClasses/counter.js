function counter() {
    let count = 0;

    function add(quantity) {
        count += quantity;
        return count
    }

    return add;
}

//console.log(counter()(5));

const count = counter();

console.log(count(1))
console.log(count(1))
console.log(count(1))