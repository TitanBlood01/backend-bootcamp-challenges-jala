const numbers = [1, 2, 3, 4, 5]

const squaredNumbers = numbers.map(n => (n * n));
const squaredNumbers2 = numbers.map(n => Math.pow(n,2));

console.log(squaredNumbers);
console.log(squaredNumbers2);